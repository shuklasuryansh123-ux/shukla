# Shukla & Shukla Associates Website

## Description
This is the official website for Shukla & Shukla Associates, a law firm based in Indore, India. The website showcases the firm's services, founders, and blog posts.

## Features
- Responsive design that works on desktop and mobile devices
- Content management system with admin panel
- Blog section for publishing articles
- Contact form for client inquiries
- Animations and interactive elements

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- GSAP (GreenSock Animation Platform)

## Setup Instructions

### Prerequisites
- Node.js (version 12 or higher)
- npm (comes with Node.js)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd shukla-shukla-associates
   ```

3. Install dependencies:
   ```
   npm install
   ```

### Running the Website Locally
1. Start the server:
   ```
   npm start
   ```

2. Open your browser and navigate to:
   ```
   http://localhost:8080
   ```

### Admin Panel
The admin panel is available at:
```
http://localhost:8080/admin
```

Use the admin panel to:
- Update the "About the Firm" section
- Update founder biographies and photos
- Add, edit, or delete blog posts

### Hosting Options

#### Local Network Hosting
1. Make sure your device is connected to your home WiFi
2. Start the server:
   ```
   npm start
   ```
3. Find your local IP address:
   - On Windows: Open Command Prompt and run `ipconfig`
   - On macOS/Linux: Open Terminal and run `ifconfig`
4. Other devices on the same network can access your website at:
   ```
   http://[YOUR_IP]:8080
   ```

#### Public Internet Hosting
To host the website publicly, you can use a cloud hosting service such as:

1. **Heroku**
   - Sign up for a free account at https://www.heroku.com/
   - Install the Heroku CLI
   - Deploy the app using the Heroku CLI

2. **Vercel**
   - Sign up for a free account at https://vercel.com/
   - Connect your GitHub repository
   - Deploy the app with one click
   - The `vercel.json` file in the repository contains the necessary configuration

3. **Netlify**
   - Sign up for a free account at https://www.netlify.com/
   - Connect your GitHub repository
   - Deploy the app with one click

Note: For Node.js applications, you may need to make some modifications for static hosting services.

## File Structure
- `index.html` - Main website
- `admin.html` - Admin panel
- `styles.css` - Stylesheet
- `script.js` - Client-side JavaScript
- `server.js` - Server-side JavaScript
- `content.json` - Content storage (created automatically)
- `package.json` - Node.js dependencies and scripts

## Content Management
All content is stored in `content.json` and can be managed through the admin panel. The file includes:
- About section content
- Founder biographies
- Blog posts

## Customization
You can customize the website by modifying:
- `styles.css` - Colors, fonts, and layout
- `index.html` - Page structure and content
- `script.js` - Animations and interactive elements

## Support
For support, please contact the website administrator.