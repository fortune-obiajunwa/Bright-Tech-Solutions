
// Mobile Navigation Menu

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});


// Contact Form

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {

    e.preventDefault();

    formStatus.textContent =
        "Thank you! Your message has been received.";

    formStatus.style.color = "green";

    contactForm.reset();

});


// Close Mobile Menu When Link Is Clicked

const navItems =
document.querySelectorAll("#navLinks a");

navItems.forEach(item => {

    item.addEventListener("click", () => {

        navLinks.classList.remove("show");

    });

});
