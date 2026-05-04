// about.js – About page entrance animation
document.addEventListener('DOMContentLoaded', () => {
    const aboutCard = document.querySelector('.reveal-card');
    if (aboutCard) {
        setTimeout(() => {
            aboutCard.classList.add('show');
        }, 100);
    }
});