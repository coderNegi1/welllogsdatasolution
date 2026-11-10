document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.hamb');
    const nav = document.querySelector('.nav');

    if (toggle && nav) {
        // Toggle mobile menu on hamburger click
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = nav.classList.toggle('mobile-open');
            toggle.setAttribute('aria-expanded', String(isOpen));
        });

        // Close mobile menu when any nav link is clicked
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('mobile-open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !toggle.contains(e.target)) {
                nav.classList.remove('mobile-open');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Dynamic Copyright Year
    document.querySelectorAll('[data-year]').forEach(el => {
        el.textContent = new Date().getFullYear();
    });

    // Demo Form Handler
    document.querySelectorAll('form[data-demo-form]').forEach(form => {
        form.addEventListener('submit', e => {
            e.preventDefault();
            const msg = form.querySelector('.form-status');
            if (msg) msg.textContent = 'Thank you. This demo form is ready to connect to your email or backend service.';
        });
    });
});