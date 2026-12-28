const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = '☀️ Light Mode';
    } else {
        themeToggleBtn.textContent = '🌙 Dark Mode';
    }
});

function toggleDetail(elementId) {
    const detailElement = document.getElementById(elementId);

    if (detailElement.style.display === 'block') {
        detailElement.style.display = 'none';
    } else {
        detailElement.style.display = 'block';
    }
}

const contactForm = document.getElementById('contact-form');
const feedbackText = document.getElementById('form-feedback');

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = document.getElementById('username').value;
    feedbackText.textContent = 'ขอบคุณคุณ ' + name + ' ที่มาร่วมแชร์เรื่องน้องคอร์กี้ครับ! 🐶';
    contactForm.reset();
});
