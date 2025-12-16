// Calendly popup
document.getElementById('bookCallBtn').addEventListener('click', openCalendly);
document.getElementById('calendlyBtn').addEventListener('click', openCalendly);

function openCalendly() {
    Calendly.initPopupWidget({url: 'https://calendly.com/YOUR-CALENDLY-USERNAME/30min'});
}

// Scroll animations
const fadeElements = document.querySelectorAll('.card, .review, .blog');
window.addEventListener('scroll', () => {
    fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect().top;
        if(rect < window.innerHeight - 100){
            el.classList.add('fadeIn');
        }
    });
});

// Add fadeIn class for animation
fadeElements.forEach(el => el.classList.add('fadeInit'));
