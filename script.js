// script.js – elegant entrance and subtle parallax

document.addEventListener('DOMContentLoaded', () => {
    const revealTextElements = document.querySelectorAll('.reveal-text');
    const revealImage = document.querySelector('.reveal-image');

    setTimeout(() => {
        revealTextElements.forEach(el => {
            el.classList.add('show');
        });
        if (revealImage) {
            revealImage.classList.add('show');
        }
    }, 120);

    const imageWrapper = document.querySelector('.image-wrapper');
    if (imageWrapper && window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;
            const moveX = (clientX / innerWidth - 0.5) * 20;
            const moveY = (clientY / innerHeight - 0.5) * 20;
            imageWrapper.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    }
});