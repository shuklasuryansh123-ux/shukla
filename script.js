// Load content from server
function loadContentFromServer() {
  // Fetch content from server
  fetch('/api/content')
    .then(response => response.json())
    .then(data => {
      // Load About section content
      const aboutContent = data.aboutContent;
      if (aboutContent) {
        const aboutParagraphs = aboutContent.split('\n\n');
        const aboutSection = document.querySelector('#about .about-bloc');
        if (aboutSection) {
          // Clear existing content
          aboutSection.innerHTML = '<h2>About the Firm</h2>';
          
          // Add paragraphs
          aboutParagraphs.forEach(paragraph => {
            if (paragraph.trim() !== '') {
              const p = document.createElement('p');
              p.textContent = paragraph;
              aboutSection.appendChild(p);
            }
          });
          
          // Add list items
          const listItems = [
            data.aboutList1 || 'Decades of courtroom success & legislative experience',
            data.aboutList2 || 'Uncompromising confidentiality & personalized advocacy',
            data.aboutList3 || 'Clients across India, from start-ups to families'
          ];
          
          const ul = document.createElement('ul');
          ul.className = 'about-list';
          listItems.forEach(item => {
            const li = document.createElement('li');
            li.textContent = item;
            ul.appendChild(li);
          });
          aboutSection.appendChild(ul);
        }
      }
      
      // Load Founders section content
      const suryanshBio = data.suryanshBio;
      const divyanshBio = data.divyanshBio;
      
      if (suryanshBio || divyanshBio) {
        const foundersSection = document.querySelector('.founders-section');
        if (foundersSection) {
          // Clear existing content
          foundersSection.innerHTML = '<div class="container"><h2>Founders</h2></div>';
          
          const container = foundersSection.querySelector('.container');
          
          // Add Suryansh Shukla
          if (suryanshBio) {
            const founderDiv = document.createElement('div');
            founderDiv.className = 'founder';
            founderDiv.innerHTML = `
              <div class="founder-photo">
                <img src="${data.suryanshPhoto || 'suryansh-shukla.jpg'}" alt="Advocate Suryansh Shukla" />
              </div>
              <div class="founder-info">
                <h3>Advocate Suryansh Shukla</h3>
                <p class="founder-bio">${suryanshBio}</p>
              </div>
            `;
            container.appendChild(founderDiv);
          }
          
          // Add Divyansh Shukla
          if (divyanshBio) {
            const founderDiv = document.createElement('div');
            founderDiv.className = 'founder';
            founderDiv.innerHTML = `
              <div class="founder-photo">
                <img src="${data.divyanshPhoto || 'divyansh-shukla.jpg'}" alt="Advocate Divyansh Shukla" />
              </div>
              <div class="founder-info">
                <h3>Advocate Divyansh Shukla</h3>
                <p class="founder-bio">${divyanshBio}</p>
              </div>
            `;
            container.appendChild(founderDiv);
          }
        }
      }
      
      // Load logo image
      const logoImage = data.aboutLogo;
      if (logoImage) {
        const logoElement = document.querySelector('#about .about-visual img');
        if (logoElement) {
          logoElement.src = logoImage;
        }
      }
      
      // Load blog posts
      loadBlogPosts();
    })
    .catch(err => {
      console.error('Error loading content from server:', err);
      // Fallback to localStorage if server request fails
      loadContentFromStorage();
    });
}

function loadBlogPosts() {
  // Fetch blog posts from server
  fetch('/api/blog-posts')
    .then(response => response.json())
    .then(blogPosts => {
      const blogContainer = document.querySelector('.blog-slider');
      if (blogContainer) {
        // Clear existing posts
        blogContainer.innerHTML = '';
        
        if (blogPosts.length > 0) {
          // Create a grid container for blog posts
          blogContainer.style.display = 'grid';
          blogContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
          blogContainer.style.gap = '2rem';
          
          // Add blog posts to container
          blogPosts.forEach((post, index) => {
            const blogCard = document.createElement('div');
            blogCard.className = 'blog-card';
            blogCard.innerHTML = `
              <div class="blog-card">
                ${post.photo ? `<div class="blog-image"><img src="${post.photo}" alt="${post.title}"></div>` : ''}
                <div class="blog-content">
                  <h3>${post.title}</h3>
                  <p class="blog-excerpt">${post.content.substring(0, 150)}...</p>
                  <a href="#" class="blog-link" data-post-id="${post.id}">Read More</a>
                </div>
              </div>
            `;
            blogContainer.appendChild(blogCard);
          });
        } else {
          // Show a message if no blog posts exist
          blogContainer.innerHTML = '<p style="text-align: center; width: 100%;">No blog posts available yet.</p>';
        }
      }
    })
    .catch(err => {
      console.error('Error loading blog posts from server:', err);
      // Fallback to localStorage if server request fails
      const blogPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]');
      const blogContainer = document.querySelector('.blog-slider');
      if (blogContainer) {
        // Clear existing posts
        blogContainer.innerHTML = '';
        
        if (blogPosts.length > 0) {
          // Create a grid container for blog posts
          blogContainer.style.display = 'grid';
          blogContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
          blogContainer.style.gap = '2rem';
          
          // Add blog posts to container
          blogPosts.forEach((post, index) => {
            const blogCard = document.createElement('div');
            blogCard.className = 'blog-card';
            blogCard.innerHTML = `
              <div class="blog-card">
                ${post.photo ? `<div class="blog-image"><img src="${post.photo}" alt="${post.title}"></div>` : ''}
                <div class="blog-content">
                  <h3>${post.title}</h3>
                  <p class="blog-excerpt">${post.content.substring(0, 150)}...</p>
                  <a href="#" class="blog-link" data-post-id="${post.id}">Read More</a>
                </div>
              </div>
            `;
            blogContainer.appendChild(blogCard);
          });
        } else {
          // Show a message if no blog posts exist
          blogContainer.innerHTML = '<p style="text-align: center; width: 100%;">No blog posts available yet.</p>';
        }
      }
    });
}

window.addEventListener('DOMContentLoaded', () => {
  // Load content from server
  loadContentFromServer();
  
  // Loader
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.style.opacity = '0';
    // Ensure this timeout matches or is slightly longer than the CSS opacity transition (1s)
    setTimeout(() => loader.style.display = 'none', 1000);
  }, 1200);

  // GSAP hero blob morphing with more complex animations
  const morphPath = document.getElementById('morphPath');
  const heroBlobMorphs = [
    "M370,370Q370,540,185,540Q0,540,0,370Q0,200,185,200Q370,200,370,370Z", // initial
    "M320,380Q370,540,75,515Q15,395,60,320Q80,185,185,180Q340,100,372,220Q448,328,320,380Z",  // slightly stretched
    "M370,370Q444,510,210,520Q10,415,110,330Q140,170,260,180Q480,70,544,225Q572,344,370,370Z",
    "M300,300Q400,600,100,500Q0,400,50,300Q100,200,200,200Q300,200,300,300Z",
    "M400,400Q500,700,150,600Q50,500,100,400Q150,300,250,300Q350,300,400,400Z"
  ];
  let morphIndex = 0;
  setInterval(() => {
    // Corrected logic to cycle through the array
    morphIndex = (morphIndex + 1) % heroBlobMorphs.length;
    gsap.to(morphPath, { duration: 2, attr: {d: heroBlobMorphs[morphIndex]}, ease: "power1.inOut" });
  }, 3400);
  
  // Add floating animation to the blob
  gsap.to(".hero-blob", {
    y: 20,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
  });

  // GSAP hero staggered fade in
  gsap.set(".hero-title .fadeup, .hero-subtext, .btn-primary", { opacity:0, y:60 });
  gsap.timeline()
    .to(".hero-title .fadeup", {y:0, opacity:1, stagger:.08, duration:.7, ease:"power3.out"}, 0.3)
    .to(".hero-subtext", {y:0, opacity:1, duration:1, ease:"power2.out"}, "-=.2")
    .to(".btn-primary", {y:0, opacity:1, duration:.9, ease:"power3.out"}, "-=.55");

  // Section reveals (GSAP/ScrollTrigger) - This will apply to sections with class 'reveal'
  gsap.utils.toArray(".reveal").forEach(el => {
    gsap.fromTo(el, { opacity:0, y:40 }, {
      opacity:1, y:0, duration:1,
      scrollTrigger: { trigger: el, start: "top 85%", toggleActions:"play none none none"}
    });
  });

  // Stagger in service and review cards
  gsap.utils.toArray(".service-card").forEach(card => {
    gsap.fromTo(card, { opacity:0, y:55 }, {
      opacity:1, y:0, duration:0.8,
      scrollTrigger: { trigger: card, start:"top 90%", toggleActions:"play none none none" }
    });
  });
  gsap.utils.toArray(".review-card").forEach(card => {
    gsap.fromTo(card, { opacity:0, y:50 }, {
      opacity:1, y:0, duration:0.9,
      scrollTrigger: { trigger: card, start:"top 90%", toggleActions:"play none none none" }
    });
  });

  // NEW: Enhanced About Section Animation
  const aboutSection = document.getElementById('about');
  if (aboutSection) {
    // Set initial state for elements within the about section
    gsap.set(aboutSection.querySelectorAll('h2, p, .about-list li, .about-visual img'), { opacity: 0, y: 30 });
    // For the image, also set initial scale
    gsap.set(aboutSection.querySelector('.about-visual img'), { scale: 0.95 });

    gsap.timeline({
      scrollTrigger: {
        trigger: aboutSection,
        start: "top 75%", // When the top of the section is 75% down the viewport
        toggleActions: "play none none none", // Play animation once
      }
    })
    .to(aboutSection.querySelector('h2'), { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" })
    .to(aboutSection.querySelector('p'), { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, "-=0.5") // Start 0.5s before previous ends
    .to(aboutSection.querySelectorAll('.about-list li'), { opacity: 1, y: 0, duration: 0.6, ease: "power2.out", stagger: 0.15 }, "-=0.4") // Stagger list items
    .to(aboutSection.querySelector('.about-visual img'), { opacity: 1, scale: 1, y: 0, duration: 1, ease: "power2.out" }, "-=0.8"); // Image scales to 1 (original size)
  }

  // FAQ toggles
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      // The visibility of faq-answer is now controlled by CSS based on aria-expanded
    });
  });
  
  // Testimonials Slider
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');
  let currentSlide = 0;

  // Hide all slides except the first one
  for (let i = 1; i < slides.length; i++) {
    slides[i].style.display = 'none';
  }

  // Next button click event
  if (nextBtn) {
    nextBtn.addEventListener('click', function() {
      slides[currentSlide].style.display = 'none';
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].style.display = 'flex';
    });
  }

  // Previous button click event
  if (prevBtn) {
    prevBtn.addEventListener('click', function() {
      slides[currentSlide].style.display = 'none';
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      slides[currentSlide].style.display = 'flex';
    });
  }

  // Auto slide every 5 seconds
  setInterval(function() {
    if (slides.length > 0) {
      slides[currentSlide].style.display = 'none';
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].style.display = 'flex';
    }
  }, 5000);

  // Statistics Counter Animation
  const statItems = document.querySelectorAll('.stat-item');
  
  // Function to animate the counters
  function animateCounter(statElement) {
    const countElement = statElement.querySelector('.stat-number');
    const countTo = parseInt(countElement.getAttribute('data-count'));
    let count = 0;
    const duration = 2000; // ms
    const increment = countTo / (duration / 16); // 16ms per frame
    
    const timer = setInterval(function() {
      count += increment;
      if (count >= countTo) {
        count = countTo;
        clearInterval(timer);
      }
      countElement.textContent = Math.floor(count);
    }, 16); // ~60fps
  }
  
  // Check if stats section is in viewport
  function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  }
  
  // Start animation when stats section is in viewport
  function checkStatsSection() {
    const statsSection = document.querySelector('.stats-section');
    if (statsSection && isElementInViewport(statsSection)) {
      statItems.forEach(function(item) {
        animateCounter(item);
      });
      window.removeEventListener('scroll', checkStatsSection);
    }
  }
  
  // Check on scroll
  window.addEventListener('scroll', checkStatsSection);
  
  // Check on load
  checkStatsSection();

  // Gallery Slider
  const gallerySlider = document.querySelector('.gallery-slider');
  const gallerySlides = document.querySelectorAll('.gallery-slide');
  let currentIndex = 0;
  
  // Function to move to the next slide
  function nextSlide() {
    if (gallerySlides.length > 0) {
      currentIndex = (currentIndex + 1) % gallerySlides.length;
      if (gallerySlider) {
        gallerySlider.style.transform = `translateX(-${currentIndex * 100}%)`;
      }
    }
  }
  
  // Auto slide every 4 seconds
  setInterval(nextSlide, 4000);

  // Blog Slider
  loadBlogPosts(); // Load blog posts when page loads
  
  // Reset interval when user interacts with slider
  const blogSlider = document.querySelector('.blog-slider');
  if (blogSlider) {
    blogSlider.addEventListener('mouseenter', () => {
      clearInterval(window.blogSlideInterval);
    });
    
    blogSlider.addEventListener('mouseleave', () => {
      window.blogSlideInterval = setInterval(nextBlogSlide, 6000);
    });
  }

  // Contact form validation and submission
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  if(contactForm && formStatus){
    contactForm.onsubmit = e => {
      e.preventDefault();
      
      // Get form elements
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const phone = document.getElementById('phone');
      const message = document.getElementById('message');
      const nameError = document.getElementById('name-error');
      const emailError = document.getElementById('email-error');
      const phoneError = document.getElementById('phone-error');
      const messageError = document.getElementById('message-error');
      
      // Reset previous error messages
      formStatus.textContent = '';
      name.classList.remove('error');
      email.classList.remove('error');
      phone.classList.remove('error');
      message.classList.remove('error');
      nameError.textContent = '';
      emailError.textContent = '';
      phoneError.textContent = '';
      messageError.textContent = '';
      
      // Validate form fields
      let isValid = true;
      
      if (!name.value.trim()) {
        name.classList.add('error');
        nameError.textContent = 'Name is required';
        isValid = false;
      }
      
      if (!email.value.trim()) {
        email.classList.add('error');
        emailError.textContent = 'Email is required';
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.classList.add('error');
        emailError.textContent = 'Please enter a valid email address';
        isValid = false;
      }
      
      if (!phone.value.trim()) {
        phone.classList.add('error');
        phoneError.textContent = 'Phone number is required';
        isValid = false;
      } else if (!/^\d{10,15}$/.test(phone.value.replace(/\D/g, ''))) {
        phone.classList.add('error');
        phoneError.textContent = 'Please enter a valid phone number';
        isValid = false;
      }
      
      if (!message.value.trim()) {
        message.classList.add('error');
        messageError.textContent = 'Message is required';
        isValid = false;
      }
      
      if (!isValid) {
        formStatus.textContent = "Please fill in all required fields correctly.";
        formStatus.className = "error";
        return;
      }
      
      // If validation passes, submit the form
      formStatus.textContent = "Sending...";
      formStatus.className = "sending";
      
      // Send form data to server
      fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: name.value,
          email: email.value,
          phone: phone.value,
          message: message.value
        })
      })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          formStatus.textContent = "Thank you! We will get back to you soon. A confirmation email has been sent to your email address.";
          formStatus.className = "success";
          contactForm.reset();
        } else {
          formStatus.textContent = "Error: " + data.message;
          formStatus.className = "error";
        }
      })
      .catch(err => {
        console.error('Error submitting form:', err);
        formStatus.textContent = "Error sending message. Please try again.";
        formStatus.className = "error";
      });
    }
  }

  // Mobile + dropdown menu logic
  const menuToggle = document.querySelector('.menu-toggle');
  const navList = document.querySelector('.nav-list');
  menuToggle.addEventListener('click', () => {
    navList.classList.toggle('show');
    menuToggle.setAttribute('aria-expanded', navList.classList.contains('show'));
  });
  // Submenu triggers for accessibility/mobile
  document.querySelectorAll('.dropdown .nav-trigger').forEach(trigger => {
    trigger.addEventListener('click', e => {
      e.preventDefault();
      const parent = trigger.parentElement;
      parent.classList.toggle('open');
    });
    trigger.addEventListener('keydown', e => {
      if(e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const parent = trigger.parentElement;
        parent.classList.toggle('open');
      }
    });
  });

  // Hide mobile menu on nav click
  document.querySelectorAll('.nav-list .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('show');
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if(href.length > 1 && document.querySelector(href)) {
        e.preventDefault();
        gsap.to(window, {duration:.8, scrollTo:href, ease:"power2.inOut"});
      }
    });
  });
  
  // Blog "Read More" buttons
  document.addEventListener('click', function(e) {
    if (e.target && e.target.classList.contains('blog-link')) {
      e.preventDefault();
      const postId = e.target.getAttribute('data-post-id');
      if (postId) {
        showFullBlogPost(postId);
      }
    }
  });
});

function showFullBlogPost(postId) {
  // Fetch the specific blog post from server
  fetch(`/api/blog-posts/${postId}`)
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .then(post => {
      
      if (post) {
        // Create a modal or overlay to display the full blog post
        const overlay = document.createElement('div');
        overlay.className = 'blog-modal-overlay';
        overlay.innerHTML = `
          <div class="blog-modal">
            <div class="blog-modal-content">
              <h2>${post.title}</h2>
              ${post.photo ? `<div class="blog-modal-image"><img src="${post.photo}" alt="${post.title}"></div>` : ''}
              <div class="blog-modal-text">${post.content}</div>
              <button class="blog-modal-close">Close</button>
            </div>
          </div>
        `;
        
        document.body.appendChild(overlay);
        
        // Add close functionality
        overlay.querySelector('.blog-modal-close').addEventListener('click', function() {
          document.body.removeChild(overlay);
        });
        
        // Close when clicking outside the modal
        overlay.addEventListener('click', function(e) {
          if (e.target === overlay) {
            document.body.removeChild(overlay);
          }
        });
      }
    })
    .catch(err => {
      console.error('Error loading blog posts from server:', err);
      // Fallback to localStorage if server request fails
      const blogPosts = JSON.parse(localStorage.getItem('blogPosts') || '[]');
      const post = blogPosts.find(p => p.id == postId);
      
      if (post) {
        // Create a modal or overlay to display the full blog post
        const overlay = document.createElement('div');
        overlay.className = 'blog-modal-overlay';
        overlay.innerHTML = `
          <div class="blog-modal">
            <div class="blog-modal-content">
              <h2>${post.title}</h2>
              ${post.photo ? `<div class="blog-modal-image"><img src="${post.photo}" alt="${post.title}"></div>` : ''}
              <div class="blog-modal-text">${post.content}</div>
              <button class="blog-modal-close">Close</button>
            </div>
          </div>
        `;
        
        document.body.appendChild(overlay);
        
        // Add close functionality
        overlay.querySelector('.blog-modal-close').addEventListener('click', function() {
          document.body.removeChild(overlay);
        });
        
        // Close when clicking outside the modal
        overlay.addEventListener('click', function(e) {
          if (e.target === overlay) {
            document.body.removeChild(overlay);
          }
        });
      }
    });
}
