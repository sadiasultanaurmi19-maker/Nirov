const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');
const socialLinks = document.querySelectorAll('.social-icons a');

socialLinks.forEach(link => {
    link.style.cursor = 'pointer'; // Makes it appear clickable
});

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});