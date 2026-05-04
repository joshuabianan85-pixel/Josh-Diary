// contact.js – form validation & animation

document.addEventListener('DOMContentLoaded', () => {
    // Staggered reveal
    const revealElements = document.querySelectorAll('.reveal-text');
    setTimeout(() => {
        revealElements.forEach(el => {
            el.classList.add('show');
        });
    }, 120);

    // Form handling with validation
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Reset validation states
        const inputs = form.querySelectorAll('.form-control');
        let isValid = true;

        inputs.forEach(input => {
            input.classList.remove('is-invalid');
            if (!input.value.trim()) {
                input.classList.add('is-invalid');
                isValid = false;
            } else if (input.type === 'email' && !validateEmail(input.value)) {
                input.classList.add('is-invalid');
                isValid = false;
            }
        });

        if (isValid) {
            // Simulate sending (replace with actual backend call if needed)
            const submitBtn = document.getElementById('submitBtn');
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';

            setTimeout(() => {
                form.reset();
                successMessage.style.display = 'flex';
                submitBtn.disabled = false;
                submitBtn.innerHTML = 'Send Message <span class="arrow">→</span>';

                // Auto-hide success message after 5 seconds
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            }, 1200);
        } else {
            // Shake the first invalid field for attention
            const firstInvalid = form.querySelector('.is-invalid');
            if (firstInvalid) {
                firstInvalid.focus();
                firstInvalid.style.animation = 'shake 0.4s ease';
                firstInvalid.addEventListener('animationend', () => {
                    firstInvalid.style.animation = '';
                });
            }
        }
    });

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
});

// Add shake keyframe dynamically
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(styleSheet);