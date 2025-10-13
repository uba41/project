// reservations.js

// Select form and inputs
const form = document.getElementById('reservation-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const dateInput = document.getElementById('date');
const timeInput = document.getElementById('time');
const guestsInput = document.getElementById('guests');
const summary = document.getElementById('reservation-summary');

// Load saved data from localStorage on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedData = JSON.parse(localStorage.getItem('reservationData'));
    if (savedData) {
        nameInput.value = savedData.name || '';
        emailInput.value = savedData.email || '';
        phoneInput.value = savedData.phone || '';
        dateInput.value = savedData.date || '';
        timeInput.value = savedData.time || '';
        guestsInput.value = savedData.guests || '';
    }
});

// Validate email format using regex
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Validate the form inputs
function validateForm() {
    let valid = true;
    let messages = [];

    if (!nameInput.value.trim()) {
        valid = false;
        messages.push('Please enter your full name.');
    }

    if (!emailInput.value.trim() || !isValidEmail(emailInput.value.trim())) {
        valid = false;
        messages.push('Please enter a valid email address.');
    }

    if (!dateInput.value) {
        valid = false;
        messages.push('Please select a reservation date.');
    }

    if (!timeInput.value) {
        valid = false;
        messages.push('Please select a reservation time.');
    }
    
    const guests = parseInt(guestsInput.value, 10);
    if (!guests || guests < 1 || guests > 20) {
        valid = false;
        messages.push('Please enter a valid number of guests (1-20).');
    }

    return { valid, messages };
}

// Handle form submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const { valid, messages } = validateForm();
    
    if (!valid) {
        summary.style.display = 'block';
        summary.style.color = 'red';
        summary.innerHTML = messages.map(msg => `<p>${msg}</p>`).join('');
        return;
    }
    
    // Save data to localStorage
    const reservationData = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        date: dateInput.value,
        time: timeInput.value,
        guests: guestsInput.value,
    };
    localStorage.setItem('reservationData', JSON.stringify(reservationData));
    
    // Show confirmation summary using template literals
    summary.style.display = 'block';
    summary.style.color = '#3D405B';
    summary.innerHTML = `
    <h2>Thank you for your reservation, ${reservationData.name}!</h2>
    <p>Your table for ${reservationData.guests} is booked on <strong>${reservationData.date}</strong> at <strong>${reservationData.time}</strong>.</p>
    <p>We have sent a confirmation to <em>${reservationData.email}</em>.</p>
    `;
    
    form.reset();
});