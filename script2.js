// ORDER NOW - WHATSAPP
function orderNow() {
  const phoneNumber = "2347073619071"; // WhatsApp format: country code + number without +
  const message = "Hi, I would like to place an order for your paint products. Please assist me.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank");
}

document.addEventListener("DOMContentLoaded", function() {
  // HAMBURGER MENU FUNCTIONALITY
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");

  if (hamburger && navMenu) {
    function toggleMenu() {
      navMenu.classList.toggle("active");
      hamburger.classList.toggle("active");
    }

    hamburger.addEventListener("click", toggleMenu);
    
    // Close menu when a link is clicked
    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", toggleMenu);
    });

    // Close menu when clicking outside
    document.addEventListener("click", function(event) {
      if (!event.target.closest('.navbar') && navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  }

  // SUBSCRIPTION
  function subscribe() {
    const email = document.getElementById("emailInput").value;

    if (email === "") {
      alert("Please enter your email");
    } else {
      alert("Subscribed successfully!");
      document.getElementById("emailInput").value = "";
    }
  }

  // Make functions global
  window.subscribe = subscribe;
});