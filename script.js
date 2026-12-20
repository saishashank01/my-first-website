
function showMessage() {
    alert("Welcome! Your website is working successfully.");
}

// Contact form functionality

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you! Your message has been submitted successfully.");

    contactForm.reset();

});
