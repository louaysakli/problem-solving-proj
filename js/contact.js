// Script for contact form handling
document.addEventListener("DOMContentLoaded", function() {
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            alert("Merci pour votre message ! Nous vous contacterons bientôt.");
            contactForm.reset();
        });
    }
});
