document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('header nav ul li a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 60, // Adjust for fixed header height
                    behavior: 'smooth'
                });
            }
        });
    });

    // Contact form submission (basic validation example)
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent actual submission for this example

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }

            if (!validateEmail(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // If validation passes, you would typically send the data to a server
            alert('Message sent successfully! (This is a demo)');
            contactForm.reset(); // Clear the form
        });
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    // Simple placeholder for room image slider (can be expanded)
    // For a real slider, consider a library like Swiper.js or implement custom logic
    console.log("JavaScript loaded. Potential room image slider can be implemented here.");

    // "Book Now" button functionality (placeholder)
    const bookNowButton = document.querySelector('.hero button');
    if (bookNowButton) {
        bookNowButton.addEventListener('click', () => {
            alert('Redirecting to booking page... (This is a demo)');
            // window.location.href = '/booking-page.html'; // Example redirect
        });
    }
});
