const animatedElements = document.querySelectorAll('.animate');

window.addEventListener('scroll', () => {
    animatedElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementTop < windowHeight - 100) {
            el.classList.add('show');
        }
    });
});