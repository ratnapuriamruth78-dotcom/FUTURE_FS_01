// Get the contact form and message elements
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

// Handle the form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();

    // Display success message
    message.textContent = "Thank you! Your message has been submitted.";
    message.style.color = "#38bdf8";

    // Clear the form fields
    form.reset();
});