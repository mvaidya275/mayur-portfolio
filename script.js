
// Dark and Light Mode Toggle

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-theme");

    if (document.body.classList.contains("light-theme")) {
        themeToggle.textContent = "Dark Mode";
    } else {
        themeToggle.textContent = "Light Mode";
    }

});

// Contact Form Validation

const contactForm = document.getElementById("contact-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const formSuccess = document.getElementById("form-success");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = emailInput.value.trim();

    // Check if email is empty
    if (email === "") {
        emailError.textContent = "Email address is required.";
        formSuccess.textContent = "";
        return;
    }

    // Check if email format is valid
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address.";
        formSuccess.textContent = "";
        return;
    }

    // Email is valid
    emailError.textContent = "";
    formSuccess.textContent = "Email is valid! Form submitted successfully.";

    contactForm.reset();

});

// Back to Top Button

const backToTopButton = document.getElementById("back-to-top");

// Show button when scrolling down
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        backToTopButton.style.display = "block";
    } else {
        backToTopButton.style.display = "none";
    }

});

// Scroll smoothly to the top when clicked
backToTopButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
