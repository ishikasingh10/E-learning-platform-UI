// Review sorting
document.getElementById('reviewSort').addEventListener('change', (e) => {
    const sortMethod = e.target.value;
    // Implement sorting logic
});

// Review helpfulness
document.querySelectorAll('.helpful-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const count = btn.querySelector('.count');
        count.textContent = parseInt(count.textContent) + 1;
        btn.disabled = true;
    });
});

// Media preview
const mediaInput = document.getElementById('reviewMedia');
mediaInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = document.createElement('img');
            img.src = e.target.result;
            img.classList.add('review-media-preview');
            document.querySelector('.review-form').prepend(img);
        };
        reader.readAsDataURL(file);
    });
});