
// Initialize Lucide Icons
lucide.createIcons();

// Scroll Reveals
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// Header Scrolled State
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.padding = '10px 0';
        header.style.background = 'rgba(10, 10, 15, 0.9)';
    } else {
        header.style.padding = '0';
        header.style.background = 'transparent';
    }
});

// Simple Form Handling
const form = document.querySelector('.contact-form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('button');
        const originalText = btn.innerText;
        btn.innerText = 'Sent!';
        btn.style.background = '#2dd4bf';
        form.reset();
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.background = '';
        }, 3000);
    });
}
