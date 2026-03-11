// Aero-NITK Main Page Script

document.addEventListener('DOMContentLoaded', function () {

    // Navbar search
    const search = document.getElementById('nav-search');
    if (search) {
        search.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' && search.value.trim()) {
                window.location.href = 'https://aeronitk.in/?q=' + encodeURIComponent(search.value.trim());
            }
        });
    }

    // Feedback form
    const form = document.getElementById('feedback-form');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = form.querySelector('#fb-name').value.trim();
            const email = form.querySelector('#fb-email').value.trim();
            const msg = form.querySelector('#fb-message').value.trim();

            if (!name || !email || !msg) {
                alert('Please fill in all fields.');
                return;
            }

            // Replace with real API call as needed
            const toast = document.getElementById('fb-toast');
            if (toast) {
                toast.style.display = 'flex';
                setTimeout(() => toast.style.display = 'none', 4000);
            }
            form.reset();
        });
    }

    // Animate timeline items on scroll
    const items = document.querySelectorAll('.tl-item');
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.15 });

        items.forEach((el, i) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`;
            obs.observe(el);
        });
    }
});
