// diary.js – reveal animations & modal logic

document.addEventListener('DOMContentLoaded', () => {
    // Staggered entrance animation
    const revealElements = document.querySelectorAll('.reveal-text, .reveal-entry');
    setTimeout(() => {
        revealElements.forEach(el => {
            el.classList.add('show');
        });
    }, 120);

    // Modal functionality
    const modal = document.getElementById('diaryModal');
    const modalImage = document.getElementById('modalImage');
    const modalDate = document.getElementById('modalDate');
    const modalTitle = document.getElementById('modalTitle');
    const modalText = document.getElementById('modalText');
    const closeModal = document.getElementById('closeModal');

    // Open modal when a "Read Entry" button is clicked
    document.querySelectorAll('.read-entry-btn').forEach(button => {
        button.addEventListener('click', function() {
            // Find the closest parent diary-card
            const card = this.closest('.diary-card');
            if (!card) return;

            // Extract data
            const date = card.querySelector('.diary-date').textContent.trim();
            const title = card.querySelector('.diary-title').textContent.trim();
            const fullContentDiv = card.querySelector('.entry-full-content');
            const fullText = fullContentDiv ? fullContentDiv.innerHTML : '<p>No additional content.</p>';
            const imgSrc = card.querySelector('.diary-img').getAttribute('src');

            // Populate modal
            if (imgSrc) {
                modalImage.src = imgSrc;
                modalImage.style.display = 'block';
            } else {
                modalImage.style.display = 'none';
            }
            modalDate.textContent = date;
            modalTitle.textContent = title;
            modalText.innerHTML = fullText;

            // Show modal
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal
    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    });

    // Close modal when clicking outside the dialog
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Optional: close with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});