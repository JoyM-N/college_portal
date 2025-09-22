// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.getElementById('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(15, 32, 39, 0.98)';
            header.style.padding = '15px 50px';
        } else {
            header.style.background = 'rgba(15, 32, 39, 0.95)';
            header.style.padding = '20px 50px';
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.8s ease forwards';
                entry.target.style.opacity = '1';
            }
        });
    }, observerOptions);

    // Observe feature cards for scroll animations
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        // Add initial state
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        
        // Add staggered delay
        card.style.animationDelay = `${index * 0.2}s`;
        
        observer.observe(card);
    });

    // Enhanced hover effects for floating cards
    document.querySelectorAll('.card').forEach(card => {
        let isHovered = false;
        
        card.addEventListener('mouseenter', function() {
            isHovered = true;
            this.style.transform = 'translateY(-15px) scale(1.05)';
            this.style.boxShadow = '0 25px 50px rgba(104, 160, 133, 0.4)';
            
            // Add subtle rotation on hover
            setTimeout(() => {
                if (isHovered) {
                    this.style.transform = 'translateY(-15px) scale(1.05) rotate(2deg)';
                }
            }, 100);
        });
        
        card.addEventListener('mouseleave', function() {
            isHovered = false;
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
            this.style.boxShadow = 'none';
        });

        // Add click animation
        card.addEventListener('click', function() {
            this.style.animation = 'none';
            this.style.transform = 'translateY(-15px) scale(0.95)';
            
            setTimeout(() => {
                this.style.transform = 'translateY(-10px) scale(1.05)';
                // Resume original animation
                this.style.animation = '';
            }, 150);
        });
    });

    // Enhanced button click effects with ripple animation
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            // Prevent multiple ripples
            const existingRipple = this.querySelector('.ripple');
            if (existingRipple) {
                existingRipple.remove();
            }

            // Create ripple effect
            let ripple = document.createElement('span');
            ripple.classList.add('ripple');
            let rect = this.getBoundingClientRect();
            let size = Math.max(rect.width, rect.height);
            let x = e.clientX - rect.left - size / 2;
            let y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
                z-index: 1;
            `;
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => {
                ripple.remove();
            }, 600);

            // Add button press effect
            this.style.transform = 'translateY(-2px) scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-5px) scale(1)';
            }, 150);
        });

        // Enhanced hover effects for buttons
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Parallax effect for background shapes
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const shapes = document.querySelectorAll('.shape');
        
        shapes.forEach((shape, index) => {
            const speed = 0.2 + (index * 0.1);
            const yPos = -(scrolled * speed);
            shape.style.transform = `translateY(${yPos}px)`;
        });
    });

    // Dynamic text color change based on scroll
    window.addEventListener('scroll', function() {
        const scrollPercent = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        const logo = document.querySelector('.logo');
        
        if (scrollPercent > 0.1) {
            logo.style.color = '#68a085';
        } else {
            logo.style.color = '#68a085';
        }
    });

    // Add loading animation
    function addLoadingAnimations() {
        const heroContent = document.querySelector('.hero-content');
        const cards = document.querySelectorAll('.card');
        
        // Stagger hero content animation
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 300);

        // Stagger card animations
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 800 + (index * 200));
        });
    }

    // Initialize loading animations
    addLoadingAnimations();

    // Add mouse follow effect for enhanced interactivity
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Subtle mouse follow effect for floating cards
    function animateCards() {
        document.querySelectorAll('.card').forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            const cardX = rect.left + rect.width / 2;
            const cardY = rect.top + rect.height / 2;
            
            const deltaX = (mouseX - cardX) * 0.02;
            const deltaY = (mouseY - cardY) * 0.02;
            
            if (!card.matches(':hover')) {
                card.style.transform += ` translate(${deltaX}px, ${deltaY}px)`;
            }
        });
        
        requestAnimationFrame(animateCards);
    }

    // Start mouse follow animation
    animateCards();

    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // ESC key to scroll to top
        if (e.key === 'Escape') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
        
        // Space bar to scroll down
        if (e.key === ' ' && !e.target.matches('input, textarea')) {
            e.preventDefault();
            window.scrollBy({
                top: window.innerHeight * 0.8,
                behavior: 'smooth'
            });
        }
    });

    // Add resize handler for responsive adjustments
    window.addEventListener('resize', function() {
        // Recalculate card positions on resize
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.style.transition = 'none';
            setTimeout(() => {
                card.style.transition = 'all 0.3s ease';
            }, 100);
        });
    });

    // Performance optimization: Throttle scroll events
    let scrollTimer = null;
    const originalScrollHandler = window.onscroll;
    
    window.addEventListener('scroll', function() {
        if (scrollTimer) {
            clearTimeout(scrollTimer);
        }
        
        scrollTimer = setTimeout(function() {
            // Trigger any scroll-based animations here
        }, 10);
    });

    console.log('🎓 ETTI Landing Page Loaded Successfully!');
    console.log('✨ All interactive features are ready to use.');
});