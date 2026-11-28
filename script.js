document.addEventListener('DOMContentLoaded', () => {
    // Calculator functionality
    const hoursSlider = document.getElementById('hours');
    const rateSlider = document.getElementById('rate');
    const costDisplay = document.getElementById('cost');

    function updateCost() {
        const hours = parseFloat(hoursSlider.value);
        const rate = parseFloat(rateSlider.value);
        const cost = hours * rate;
        costDisplay.textContent = `Cost: $${cost.toFixed(2)}`;
    }

    hoursSlider.addEventListener('input', updateCost);
    rateSlider.addEventListener('input', updateCost);

    // Form validation and submission
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simple validation
        if (!nameInput.value.trim()) {
            alert('Please enter your name');
            return;
        }

        if (!emailInput.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
            alert('Please enter a valid email address');
            return;
        }

        if (!messageInput.value.trim()) {
            alert('Please enter a message');
            return;
        }

        // Form is valid, show success message
        alert('Thank you! Your message has been sent.');
        contactForm.reset();
    });

    // Dark mode toggle
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        // Save preference to localStorage
        if (document.body.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });

    // Apply saved theme preference
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark');
    }
});