// novo-script.js
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    const form = document.getElementById('course-signup-form');
    const successDiv = document.getElementById('form-success');

    if (form && successDiv) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            form.style.display = 'none';
            // Show success message immediately
            successDiv.innerHTML = "Thank you for signing up. The Invitation to the Appropriate Discord Server Will be Shown Soon.";
            successDiv.style.display = 'block';

            // After 2 seconds, show the Discord invite link
            setTimeout(function() {
                successDiv.innerHTML = `
                    <strong>Thank You for Accepting the Invitation</strong><br>
                    Here is your Discord Link:<br>
                    <a href="https://discord.gg/abc123" target="_blank" style="color:#8fff96; font-weight:bold;">https://discord.gg/abc123</a>
                `;
            }, 2000);
        });
    }

    // Animate feature cards on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.feature-card');
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial setup for animation
    const animatedElements = document.querySelectorAll('.feature-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s ease';
    });

    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
});

// Efeito hover nos cards de preço
const pricingCards = document.querySelectorAll('.pricing-card');
pricingCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        if (!this.classList.contains('featured')) {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.1)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        if (!this.classList.contains('featured')) {
            this.style.transform = '';
            this.style.boxShadow = '';
        } else {
            this.style.transform = 'translateY(-20px)';
        }
    });
});
