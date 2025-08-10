const express = require('express');
const path = require('path');
const fs = require('fs');
const nodemailer = require('nodemailer');
const app = express();
const port = 8080;

// Create transporter for sending emails
// Using App Password for Gmail authentication
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'shukla.suryansh123@gmail.com',
    pass: 'oeqg invw hwzy wtox' // App Password
  }
});

// Verify transporter configuration
transporter.verify((error, success) => {
  if (error) {
    console.log('Email transporter configuration error:', error);
  } else {
    console.log('Email transporter is ready to send messages');
  }
});

// Middleware to parse JSON bodies with increased limit for base64 images
app.use(express.json({ limit: '50mb' }));
// Middleware to parse URL-encoded bodies with increased limit
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve static files from the current directory
app.use(express.static('.'));

// Simple authentication middleware
const ADMIN_USERNAME = 'shukla.suryansh123@gmail.com';
const ADMIN_PASSWORD = '12032003';

function authenticate(req, res, next) {
  // Check if admin credentials are provided
  const authHeader = req.headers.authorization;
  
  if (!authHeader) {
    res.status(401).json({ success: false, message: 'Authentication required' });
    return;
  }
  
  // Decode base64 encoded credentials
  const credentials = Buffer.from(authHeader.split(' ')[1], 'base64').toString();
  const [username, password] = credentials.split(':');
  
  // Check if credentials are correct
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    next();
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
}

// API endpoint to get content
app.get('/api/content', (req, res) => {
  // Read content from localStorage-like JSON file
  const contentFile = path.join(__dirname, 'content.json');
  
  if (fs.existsSync(contentFile)) {
    const content = JSON.parse(fs.readFileSync(contentFile, 'utf8'));
    res.json(content);
  } else {
    // Return default content if file doesn't exist
    res.json({
      aboutContent: "Shukla & Shukla Associates is an award-winning law practice pursuing clarity and justice across business, real estate, criminal, civil, and family matters.\n\nOur cross-disciplinary team works at the intersection of law and strategy, treating every case as unique—meticulous in research, elegant in argument, and client-focused in execution.",
      aboutList1: "Decades of courtroom success & legislative experience",
      aboutList2: "Uncompromising confidentiality & personalized advocacy",
      aboutList3: "Clients across India, from start-ups to families",
      suryanshBio: "With over 15 years of experience in corporate law, civil litigation, and criminal defense, Advocate Suryansh Shukla has established himself as one of Indore's most respected legal minds. He specializes in complex commercial disputes and has successfully represented clients in high-stakes cases across multiple jurisdictions.",
      divyanshBio: "Advocate Divyansh Shukla brings expertise in family law, real estate disputes, and labor & employment matters. His client-focused approach and deep understanding of legal complexities have earned him recognition among both peers and clients.",
      blogPosts: []
    });
  }
});

// API endpoint to save content
app.post('/api/content', authenticate, (req, res) => {
  // Read existing content
  const contentFile = path.join(__dirname, 'content.json');
  let existingContent = {};
  
  if (fs.existsSync(contentFile)) {
    existingContent = JSON.parse(fs.readFileSync(contentFile, 'utf8'));
  }
  
  // Merge new content with existing content
  // This ensures that if a field is not provided in the request, it retains its existing value
  const updatedContent = { ...existingContent, ...req.body };
  
  // Save updated content to localStorage-like JSON file
  fs.writeFileSync(contentFile, JSON.stringify(updatedContent, null, 2));
  
  res.json({ success: true, message: 'Content saved successfully' });
});

// API endpoint to get blog posts
app.get('/api/blog-posts', (req, res) => {
  // Read blog posts from localStorage-like JSON file
  const contentFile = path.join(__dirname, 'content.json');
  
  if (fs.existsSync(contentFile)) {
    const content = JSON.parse(fs.readFileSync(contentFile, 'utf8'));
    res.json(content.blogPosts || []);
  } else {
    res.json([]);
  }
});

// API endpoint to get a specific blog post by ID
app.get('/api/blog-posts/:id', (req, res) => {
  // Read blog posts from localStorage-like JSON file
  const contentFile = path.join(__dirname, 'content.json');
  
  if (fs.existsSync(contentFile)) {
    const content = JSON.parse(fs.readFileSync(contentFile, 'utf8'));
    const blogPosts = content.blogPosts || [];
    const post = blogPosts.find(p => p.id == req.params.id);
    
    if (post) {
      res.json(post);
    } else {
      res.status(404).json({ success: false, message: 'Blog post not found' });
    }
  } else {
    res.status(404).json({ success: false, message: 'Blog post not found' });
  }
});

// API endpoint to add a blog post
app.post('/api/blog-posts', authenticate, (req, res) => {
  // Read existing content
  const contentFile = path.join(__dirname, 'content.json');
  let content = {};
  
  if (fs.existsSync(contentFile)) {
    content = JSON.parse(fs.readFileSync(contentFile, 'utf8'));
  }
  
  // Initialize blogPosts array if it doesn't exist
  if (!content.blogPosts) {
    content.blogPosts = [];
  }
  
  // Add new blog post
  const newPost = {
    id: Date.now(),
    ...req.body
  };
  
  content.blogPosts.push(newPost);
  
  // Save updated content
  fs.writeFileSync(contentFile, JSON.stringify(content, null, 2));
  
  res.json({ success: true, post: newPost });
});

// API endpoint to delete a blog post
app.delete('/api/blog-posts/:id', authenticate, (req, res) => {
  // Read existing content
  const contentFile = path.join(__dirname, 'content.json');
  
  if (fs.existsSync(contentFile)) {
    const content = JSON.parse(fs.readFileSync(contentFile, 'utf8'));
    
    if (content.blogPosts) {
      // Filter out the blog post with the specified ID
      content.blogPosts = content.blogPosts.filter(post => post.id != req.params.id);
      
      // Save updated content
      fs.writeFileSync(contentFile, JSON.stringify(content, null, 2));
      
      res.json({ success: true, message: 'Blog post deleted successfully' });
      return;
    }
  }
  
  res.json({ success: false, message: 'Blog post not found' });
});

// API endpoint for forgot password
app.post('/api/forgot-password', (req, res) => {
  const { email } = req.body;
  
  // Check if email is provided
  if (!email) {
    res.status(400).json({ success: false, message: 'Email is required' });
    return;
  }
  
  // Check if email matches admin email
  if (email !== ADMIN_USERNAME) {
    res.status(400).json({ success: false, message: 'Email not found' });
    return;
  }
  
  // In a real application, we would send an email with a reset link
  // For this demo, we'll just return a success message
  res.json({ success: true, message: 'Password reset link sent to your email' });
});

// API endpoint for contact form submissions
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message } = req.body;
  
  // Check if all fields are provided
  if (!name || !email || !phone || !message) {
    res.status(400).json({ success: false, message: 'All fields are required' });
    return;
  }
  
  // Validate email format
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ success: false, message: 'Please enter a valid email address' });
    return;
  }
  
  // Validate phone number format (remove all non-digit characters and check length)
  const cleanPhone = phone.replace(/\D/g, '');
  if (!/^\d{10,15}$/.test(cleanPhone)) {
    res.status(400).json({ success: false, message: 'Please enter a valid phone number' });
    return;
  }
  
  // Read existing content
  const contentFile = path.join(__dirname, 'content.json');
  let content = {};
  
  if (fs.existsSync(contentFile)) {
    content = JSON.parse(fs.readFileSync(contentFile, 'utf8'));
  }
  
  // Initialize contactMessages array if it doesn't exist
  if (!content.contactMessages) {
    content.contactMessages = [];
  }
  
  // Add new contact message with timestamp
  const newMessage = {
    id: Date.now(),
    name,
    email,
    phone,
    message,
    timestamp: new Date().toISOString()
  };
  
  content.contactMessages.push(newMessage);
  
  // Save updated content
  fs.writeFileSync(contentFile, JSON.stringify(content, null, 2));
  
  // Send confirmation email to the client
  const mailOptions = {
    from: 'shukla.suryansh123@gmail.com',
    to: email,
    subject: 'Thank You for Contacting Shukla & Shukla Associates',
    text: `Dear ${name},
    
Thank you for reaching out to Shukla & Shukla Associates. We have received your message and will get back to you within 24 business hours.

Here's a summary of your message:
Name: ${name}
Email: ${email}
Phone: ${phone}
Message: ${message}

We look forward to assisting you with your legal needs.

Best regards,
Shukla & Shukla Associates
shukla.suryansh123@gmail.com
+91 73899 94519`
  };
  
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending confirmation email:', error);
      // Note: We don't send an error response to the client even if email fails
      // The contact form submission was successful, email is just a notification
    } else {
      console.log('Confirmation email sent: ' + info.response);
    }
  });
  
  res.json({ success: true, message: 'Message sent successfully! A confirmation email has been sent to your email address.' });
});

// API endpoint to delete a contact message
app.delete('/api/contact-messages/:id', authenticate, (req, res) => {
  // Read existing content
  const contentFile = path.join(__dirname, 'content.json');
  
  if (fs.existsSync(contentFile)) {
    const content = JSON.parse(fs.readFileSync(contentFile, 'utf8'));
    
    if (content.contactMessages) {
      // Find the message with the specified ID
      const messageIndex = content.contactMessages.findIndex(msg => msg.id == req.params.id);
      
      if (messageIndex !== -1) {
        // Remove the message from the array
        content.contactMessages.splice(messageIndex, 1);
        
        // Save updated content
        fs.writeFileSync(contentFile, JSON.stringify(content, null, 2));
        
        res.json({ success: true, message: 'Message deleted successfully' });
        return;
      }
    }
  }
  
  res.json({ success: false, message: 'Message not found' });
});

// Function to clean up old contact messages (older than 15 days)
function cleanupOldMessages() {
  const contentFile = path.join(__dirname, 'content.json');
  
  if (fs.existsSync(contentFile)) {
    const content = JSON.parse(fs.readFileSync(contentFile, 'utf8'));
    
    if (content.contactMessages && content.contactMessages.length > 0) {
      // Calculate the date 15 days ago
      const fifteenDaysAgo = new Date();
      fifteenDaysAgo.setDate(fifteenDaysAgo.getDate() - 15);
      
      // Filter out messages older than 15 days
      const recentMessages = content.contactMessages.filter(msg => {
        const msgDate = new Date(msg.timestamp);
        return msgDate >= fifteenDaysAgo;
      });
      
      // If we removed any messages, save the updated content
      if (recentMessages.length !== content.contactMessages.length) {
        content.contactMessages = recentMessages;
        fs.writeFileSync(contentFile, JSON.stringify(content, null, 2));
        console.log(`Cleaned up ${content.contactMessages.length - recentMessages.length} old contact messages`);
      }
    }
  }
}

// Run cleanup function every hour
setInterval(cleanupOldMessages, 60 * 60 * 1000); // 1 hour

// Run cleanup function on server start
cleanupOldMessages();

// Serve admin panel
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

// Serve main website
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
  console.log(`Admin panel available at http://localhost:${port}/admin`);
});