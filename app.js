// Portfolio Interactive Features and Animations

class Portfolio {
    constructor() {
        this.init();
    }

    init() {
        this.setupLoadingScreen();
        this.setupParticleSystem();
        this.setupTypingAnimation();
        this.setupNavigation();
        this.setupScrollAnimations();
        this.setupThemeToggle();
        this.setupContactForm();
        this.setupMobileMenu();
        this.setupSmoothScroll();
        this.setupDownloadButtons();
        this.setupImageLoading();
    }

    // Loading Screen
    setupLoadingScreen() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                const loadingScreen = document.getElementById('loadingScreen');
                if (loadingScreen) {
                    loadingScreen.classList.add('fade-out');
                    
                    setTimeout(() => {
                        loadingScreen.style.display = 'none';
                    }, 500);
                }
            }, 3000);
        });
    }

    // Image Loading
    setupImageLoading() {
        const profileImage = document.querySelector('.profile-image');
        if (profileImage) {
            profileImage.addEventListener('load', () => {
                profileImage.style.opacity = '1';
            });
            
            profileImage.addEventListener('error', (e) => {
                console.log('Profile image failed to load, using fallback');
                // Keep the existing gradient background as fallback
            });
        }
    }

    // Particle System
    setupParticleSystem() {
        const particlesContainer = document.getElementById('particles');
        if (!particlesContainer) return;
        
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            this.createParticle(particlesContainer);
        }

        // Create new particles periodically
        setInterval(() => {
            if (particlesContainer.children.length < particleCount) {
                this.createParticle(particlesContainer);
            }
        }, 200);
    }

    createParticle(container) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 2;
        const startX = Math.random() * window.innerWidth;
        const duration = Math.random() * 10 + 5;
        
        particle.style.left = `${startX}px`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.animationDuration = `${duration}s`;
        
        container.appendChild(particle);
        
        // Remove particle after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, duration * 1000);
    }

    // Typing Animation
    setupTypingAnimation() {
        const typingText = document.getElementById('typingText');
        if (!typingText) return;
        
        const texts = [
            'Mohamed Jiyath R',
            'AI Expert',
            'Web Developer',
            'Python Programmer',
            'Data Specialist',
            'System Administrator'
        ];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 150;

        const typeText = () => {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typingText.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typingText.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 150;
            }

            if (!isDeleting && charIndex === currentText.length) {
                setTimeout(() => {
                    isDeleting = true;
                }, 2000);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
            }

            setTimeout(typeText, typingSpeed);
        };

        typeText();
    }

    // Navigation
    setupNavigation() {
        const navbar = document.getElementById('navbar');
        const navLinks = document.querySelectorAll('.nav-link');

        if (navbar) {
            // Navbar scroll effect
            window.addEventListener('scroll', () => {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            });
        }

        // Active link highlighting
        const updateActiveLink = () => {
            const sections = document.querySelectorAll('section[id]');
            const scrollPos = window.scrollY + 100;

            sections.forEach(section => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                const id = section.getAttribute('id');

                if (scrollPos >= top && scrollPos < top + height) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            });
        };

        window.addEventListener('scroll', updateActiveLink);
        updateActiveLink();
    }

    // Scroll Animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Animate skill bars
                    if (entry.target.classList.contains('skills')) {
                        this.animateSkillBars();
                    }
                    
                    // Animate timeline items
                    if (entry.target.classList.contains('timeline-item')) {
                        setTimeout(() => {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                        }, 200);
                    }

                    // Animate certification cards
                    if (entry.target.classList.contains('certification-card')) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                }
            });
        }, observerOptions);

        // Observe elements
        document.querySelectorAll('.timeline-item').forEach((item, index) => {
            item.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(item);
        });

        document.querySelectorAll('.skill-item').forEach(item => {
            observer.observe(item);
        });

        document.querySelectorAll('.certification-card').forEach((item, index) => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'all 0.6s ease-out';
            item.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(item);
        });

        const skillsSection = document.querySelector('.skills');
        const projectsSection = document.querySelector('.projects');
        const certificationsSection = document.querySelector('.certifications');
        
        if (skillsSection) observer.observe(skillsSection);
        if (projectsSection) observer.observe(projectsSection);
        if (certificationsSection) observer.observe(certificationsSection);
    }

    animateSkillBars() {
        const skillItems = document.querySelectorAll('.skill-item');
        
        skillItems.forEach((item, index) => {
            setTimeout(() => {
                const skillLevel = item.getAttribute('data-skill');
                const progressBar = item.querySelector('.skill-progress');
                
                if (progressBar) {
                    progressBar.style.width = `${skillLevel}%`;
                }
            }, index * 100);
        });
    }

    // Theme Toggle
    setupThemeToggle() {
        const themeToggle = document.getElementById('themeToggle');
        if (!themeToggle) return;
        
        const themeIcon = themeToggle.querySelector('.theme-icon');
        
        // Check for saved theme preference or default to 'light'
        const currentTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-color-scheme', currentTheme);
        if (themeIcon) {
            themeIcon.textContent = currentTheme === 'dark' ? '☀️' : '🌙';
        }

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-color-scheme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-color-scheme', newTheme);
            localStorage.setItem('theme', newTheme);
            if (themeIcon) {
                themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
            }
        });
    }

    // Contact Form
    setupContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (!contactForm) return;

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const formObject = {};
            
            for (let [key, value] of formData.entries()) {
                formObject[key] = value;
            }

            // Create mailto link with form data
            const subject = encodeURIComponent(formObject.subject || 'Contact from Portfolio');
            const body = encodeURIComponent(
                `Name: ${formObject.name}\nEmail: ${formObject.email}\n\nMessage:\n${formObject.message}`
            );
            const mailtoLink = `mailto:jiyathart@gmail.com?subject=${subject}&body=${body}`;
            
            window.open(mailtoLink);
            this.showNotification('Email client opened! Thank you for your message.', 'success');
            contactForm.reset();

            console.log('Contact form submitted:', formObject);
        });
    }

    // Download Buttons
    setupDownloadButtons() {
        // Resume download buttons
        const downloadButtons = document.querySelectorAll('.download-resume, a[href*="CURRICULUM"]');
        
        downloadButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Ensure the link opens in new tab and downloads
                if (!btn.hasAttribute('target')) {
                    btn.setAttribute('target', '_blank');
                }
                
                this.showNotification('Resume download started!', 'success');
                
                // Add download animation
                btn.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    btn.style.transform = '';
                }, 150);
            });
        });

        // View all certificates button
        const viewCertificatesBtn = document.querySelector('.view-all-btn, a[href*="CERTIFICATE"]');
        
        if (viewCertificatesBtn) {
            viewCertificatesBtn.addEventListener('click', (e) => {
                // Ensure the link opens in new tab
                if (!viewCertificatesBtn.hasAttribute('target')) {
                    viewCertificatesBtn.setAttribute('target', '_blank');
                }
                
                this.showNotification('Opening certificates document...', 'info');
                
                // Add click animation
                viewCertificatesBtn.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    viewCertificatesBtn.style.transform = '';
                }, 150);
            });
        }

        // Fix all external links
        document.querySelectorAll('a[href^="http"], a[href^="https://"]').forEach(link => {
            if (!link.hasAttribute('target')) {
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            }
        });
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-icon">${this.getNotificationIcon(type)}</span>
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;

        // Add notification styles if not exists
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    padding: var(--space-16) var(--space-20);
                    border-radius: var(--radius-base);
                    background: var(--color-surface);
                    border: 1px solid var(--color-border);
                    box-shadow: var(--shadow-lg);
                    z-index: 10000;
                    transform: translateX(400px);
                    transition: transform var(--duration-normal) var(--ease-standard);
                    max-width: 350px;
                    backdrop-filter: blur(10px);
                }
                .notification--success {
                    border-color: var(--color-success);
                    background: rgba(var(--color-success-rgb), 0.1);
                }
                .notification--info {
                    border-color: var(--color-info);
                    background: rgba(var(--color-info-rgb), 0.1);
                }
                .notification--error {
                    border-color: var(--color-error);
                    background: rgba(var(--color-error-rgb), 0.1);
                }
                .notification.show {
                    transform: translateX(0);
                }
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: var(--space-12);
                }
                .notification-icon {
                    flex-shrink: 0;
                    font-size: var(--font-size-lg);
                }
                .notification-message {
                    flex: 1;
                    font-size: var(--font-size-sm);
                    color: var(--color-text);
                }
                .notification-close {
                    background: none;
                    border: none;
                    font-size: var(--font-size-lg);
                    cursor: pointer;
                    color: var(--color-text-secondary);
                    padding: 0;
                    width: 20px;
                    height: 20px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    transition: background-color var(--duration-fast) var(--ease-standard);
                    flex-shrink: 0;
                }
                .notification-close:hover {
                    background: var(--color-secondary);
                }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        const closeBtn = notification.querySelector('.notification-close');
        const closeNotification = () => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        };

        closeBtn.addEventListener('click', closeNotification);
        setTimeout(closeNotification, 5000);
    }

    getNotificationIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            info: 'ℹ️',
            warning: '⚠️'
        };
        return icons[type] || icons.info;
    }

    // Mobile Menu
    setupMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!hamburger || !navMenu) return;

        hamburger.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu on window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Smooth Scroll
    setupSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]:not([href="#"])');
        
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    e.stopPropagation();
                    
                    const navbar = document.getElementById('navbar');
                    const navbarHeight = navbar ? navbar.offsetHeight : 70;
                    const targetPosition = targetElement.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Scroll indicator
        const scrollIndicator = document.getElementById('scrollIndicator');
        if (scrollIndicator) {
            scrollIndicator.addEventListener('click', (e) => {
                e.preventDefault();
                const aboutSection = document.getElementById('about');
                if (aboutSection) {
                    const navbar = document.getElementById('navbar');
                    const navbarHeight = navbar ? navbar.offsetHeight : 70;
                    const targetPosition = aboutSection.offsetTop - navbarHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        }
    }
}

// Additional Interactive Effects
class InteractiveEffects {
    constructor() {
        this.setupProjectCardEffects();
        this.setupCertificationCardEffects();
        this.setupParallaxEffects();
    }

    setupProjectCardEffects() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                card.style.transformOrigin = `${x}px ${y}px`;
            });

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.transformOrigin = '';
            });
        });
    }

    setupCertificationCardEffects() {
        const certCards = document.querySelectorAll('.certification-card');
        
        certCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                const icon = card.querySelector('.cert-icon');
                if (icon) {
                    icon.style.transform = 'scale(1.2) rotate(10deg)';
                    icon.style.transition = 'transform 0.3s ease';
                }
            });

            card.addEventListener('mouseleave', () => {
                const icon = card.querySelector('.cert-icon');
                if (icon) {
                    icon.style.transform = '';
                }
            });
        });
    }

    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.hero-background');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            
            parallaxElements.forEach(element => {
                element.style.transform = `translateY(${rate}px)`;
            });
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    const portfolio = new Portfolio();
    
    // Only add interactive effects on non-touch devices
    if (!('ontouchstart' in window) && window.innerWidth > 768) {
        new InteractiveEffects();
    }
});

// Performance optimizations
window.addEventListener('load', () => {
    // Fix any remaining link issues
    document.querySelectorAll('a[href^="http"], a[href^="https://"]').forEach(link => {
        if (!link.hasAttribute('target')) {
            link.setAttribute('target', '_blank');
            link.setAttribute('rel', 'noopener noreferrer');
        }
    });
    
    // Ensure navigation links work
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        const href = link.getAttribute('href');
        if (href && href !== '#' && document.querySelector(href)) {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const navbar = document.getElementById('navbar');
                    const offset = navbar ? navbar.offsetHeight : 70;
                    const targetPosition = target.offsetTop - offset;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        }
    });

    console.log('Portfolio fully loaded and navigation fixed');
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('Portfolio error:', e.error);
});

// Export for potential external use
window.PortfolioApp = { Portfolio, InteractiveEffects };