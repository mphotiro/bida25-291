/* 
   M's Glowbar - Main Scripts
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // 0. Dark Mode Logic
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const theme = document.documentElement.getAttribute('data-theme');
            if (theme === 'dark') {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // 1. Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // 2. Active nav link
    const currentLocation = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        // Handle root index.html vs / case
        const href = link.getAttribute('href');
        if (currentLocation.endsWith(href) || (currentLocation === '/' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // 3. Smooth scroll for internal links
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Contact form validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const fields = [
                { id: 'fullName', errorId: 'nameError', msg: 'Please enter your full name.' },
                { id: 'email', errorId: 'emailError', msg: 'Please enter a valid email address.', isEmail: true },
                { id: 'phone', errorId: 'phoneError', msg: 'Please enter your phone number.' },
                { id: 'service', errorId: 'serviceError', msg: 'Please select a service.' },
                { id: 'message', errorId: 'messageError', msg: 'Please tell us what you need.' }
            ];

            // Reset errors
            fields.forEach(field => {
                document.getElementById(field.errorId).textContent = '';
            });

            // Validate fields
            fields.forEach(field => {
                const input = document.getElementById(field.id);
                const errorSpan = document.getElementById(field.errorId);
                
                if (!input.value.trim()) {
                    errorSpan.textContent = field.msg;
                    isValid = false;
                } else if (field.isEmail && !input.value.includes('@')) {
                    errorSpan.textContent = 'Email must contain @ character.';
                    isValid = false;
                }
            });

            if (isValid) {
                // Hide errors (redundant but safe)
                fields.forEach(field => {
                    document.getElementById(field.errorId).textContent = '';
                });

                // Show success
                const successDiv = document.getElementById('formSuccess');
                successDiv.style.display = 'block';
                
                // Clear form
                contactForm.reset();

                // Hide success after 3 seconds
                setTimeout(() => {
                    successDiv.style.display = 'none';
                }, 3000);
            }
        });
    }

    // 5. Instagram Feed Integration
    const instaFeed = document.getElementById('instagram-feed');
    if (instaFeed) {
        const fetchInsta = async () => {
            try {
                const response = await fetch('/api/instagram');
                const result = await response.json();
                
                if (result.data) {
                    instaFeed.innerHTML = '';
                    result.data.forEach((post, index) => {
                        const item = document.createElement('div');
                        item.className = 'gallery-item';
                        item.style.backgroundColor = index % 2 === 0 ? '#f7f0e6' : '#f2c4ce';
                        item.style.opacity = '0';
                        item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                        item.style.transform = 'translateY(10px)';
                        
                        item.innerHTML = `
                            <a href="${post.permalink}" target="_blank" style="width:100%; height:100%; display:block; position: relative;">
                                <img src="${post.media_url}" alt="${post.caption || 'Instagram Post'}" 
                                     width="600" height="600" referrerPolicy="no-referrer" 
                                     style="width: 100%; height: 100%; object-fit: cover; opacity: 0.9; transition: opacity 0.3s;">
                                <div class="insta-overlay" style="position: absolute; bottom: 0; left: 0; right: 0; background: rgba(255,255,255,0.9); padding: 12px; transform: translateY(100%); transition: transform 0.3s ease;">
                                    <p style="font-size: 11px; margin: 0; line-height: 1.4; color: var(--dark);">
                                        ${post.caption ? (post.caption.length > 50 ? post.caption.substring(0, 47) + '...' : post.caption) : 'View on Instagram'}
                                    </p>
                                </div>
                            </a>
                        `;
                        
                        instaFeed.appendChild(item);
                        
                        // Staggered entrance
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, index * 100);

                        // Hover effect for overlay
                        item.addEventListener('mouseenter', () => {
                            item.querySelector('img').style.opacity = '1';
                            item.querySelector('.insta-overlay').style.transform = 'translateY(0)';
                        });
                        item.addEventListener('mouseleave', () => {
                            item.querySelector('img').style.opacity = '0.9';
                            item.querySelector('.insta-overlay').style.transform = 'translateY(100%)';
                        });
                    });
                }
            } catch (error) {
                console.error('Error loading Instagram feed:', error);
                instaFeed.innerHTML = '<div class="text-center" style="grid-column: 1/-1; padding: 40px; color: #7a7a7a;">Unable to load feed. Please visit us directly on Instagram.</div>';
            }
        };
        fetchInsta();
    }
});
