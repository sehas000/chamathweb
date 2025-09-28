document.addEventListener('DOMContentLoaded', () => {
    // Reusable hamburger menu logic
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Form validation and localStorage integration
    const feedbackForm = document.getElementById('feedback-form');
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (name && email && message) {
            // Store feedback in localStorage
            const feedback = {
                name,
                email,
                message,
                date: new Date().toLocaleString()
            };
            let submissions = JSON.parse(localStorage.getItem('feedbackSubmissions')) || [];
            submissions.push(feedback);
            localStorage.setItem('feedbackSubmissions', JSON.stringify(submissions));

            alert('Thank you for your feedback!');
            feedbackForm.reset();
        } else {
            alert('Please fill out all fields.');
        }
    });

    // FAQ Accordion
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const openItem = document.querySelector('.accordion-body.open');
            const accordionBody = header.nextElementSibling;
            
            if (openItem && openItem !== accordionBody) {
                openItem.classList.remove('open');
            }
            accordionBody.classList.toggle('open');
        });
    });
});