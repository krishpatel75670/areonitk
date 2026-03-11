// Aero-NITK Contact Page Script

document.addEventListener('DOMContentLoaded', function () {

    const form = document.getElementById('contact-form');
    const toast = document.getElementById('toast');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            const name  = form.querySelector('#fname').value.trim();
            const email = form.querySelector('#email').value.trim();
            const msg   = form.querySelector('#message').value.trim();

            if (!name || !email || !msg) {
                alert('Please fill in all required fields.');
                return;
            }

            // Simulate send — replace with real fetch/API call as needed
            if (toast) {
                toast.classList.add('show');
                setTimeout(() => toast.classList.remove('show'), 4000);
            }

            form.reset();
        });
    }

    // Search input (navbar)
    const search = document.getElementById('nav-search');
    if (search) {
        search.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' && search.value.trim()) {
                window.location.href = 'https://aeronitk.in/?q=' + encodeURIComponent(search.value.trim());
            }
        });
    }
});
