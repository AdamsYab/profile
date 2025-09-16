// Simplified JavaScript - All functionality in one compact script
document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    hamburger.addEventListener('click', () => {
        const isOpen = !mobileMenu.classList.contains('-translate-y-full');
        
        if (isOpen) {
            // Close menu
            mobileMenu.classList.add('-translate-y-full');
            hamburger.classList.remove('active');
            document.body.style.overflow = 'hidden';
        } else {
            // Open menu
            mobileMenu.classList.remove('-translate-y-full');
            hamburger.classList.add('active');
            document.body.style.overflow = 'hidden';
            
            // Animate menu items
            setTimeout(() => {
                mobileMenu.querySelectorAll('.animate-on-scroll').forEach((item, index) => {
                    setTimeout(() => item.classList.add('animated'), index * 100);
                });
            }, 100);
        }
    });

    // Close menu when clicking on links
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('-translate-y-full');
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Tab functionality
    document.querySelectorAll('.tab-links').forEach(tab => {
        tab.addEventListener('click', (e) => {
            const tabName = e.target.dataset.tab;
            
            // Remove active classes
            document.querySelectorAll('.tab-links').forEach(t => {
                t.classList.remove('active-link');
                t.querySelector('span').classList.remove('w-1/2');
                t.querySelector('span').classList.add('w-0');
            });
            
            document.querySelectorAll('.tab-contents').forEach(content => {
                content.classList.add('hidden');
                content.classList.remove('active-tab');
            });
            
            // Add active classes
            e.target.classList.add('active-link');
            e.target.querySelector('span').classList.add('w-1/2');
            e.target.querySelector('span').classList.remove('w-0');
            
            document.getElementById(tabName).classList.remove('hidden');
            document.getElementById(tabName).classList.add('active-tab');
        });
    });

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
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

    // Form submission
    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simple success message
        const button = e.target.querySelector('button');
        const originalText = button.textContent;
        button.textContent = 'Message Sent!';
        button.classList.add('bg-green-500');
        
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('bg-green-500');
            e.target.reset();
        }, 2000);
    });
});
