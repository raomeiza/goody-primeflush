const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

/* Paint products toggle */
const paintToggle = document.querySelector(".paint-toggle");
const checkboxGroup = document.querySelector(".checkbox-group");

if (paintToggle && checkboxGroup) {
  paintToggle.addEventListener("click", () => {
    checkboxGroup.classList.toggle("hidden");
  });
}

/* Handle form submission with Formspree */
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);

    // Submit to formspree
    fetch("https://formspree.io/f/mojpnlgq", {
      method: "POST",
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
    .then(response => response.json())
    .then(data => {
      if (data.success || data.ok || data.id) {
        alert("Message sent successfully!");
        this.reset();
      } else {
        alert("There was an error sending your message. Please try again.");
      }
    })
    .catch(error => {
      alert("Error: " + error);
    });
  });
}

// Keep the other form's submit not interfering
const secondForm = document.querySelector(".contact-full form");
if (secondForm) {
  secondForm.addEventListener("submit", e => {
    e.preventDefault();
    alert("Quote request sent!");
    secondForm.reset();
  });
}