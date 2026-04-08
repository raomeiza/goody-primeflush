// CONTACT ACTION - GLOBAL SCOPE
function contactAction() {
  window.location.href = "tel:+2347073619071";
}

document.addEventListener("DOMContentLoaded", function() {
  // HAMBURGER MENU FUNCTIONALITY
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const overlay = document.getElementById("overlay");

  if (hamburger && navMenu && overlay) {
    function toggleMenu() {
      navMenu.classList.toggle("active");
      hamburger.classList.toggle("active");
      overlay.classList.toggle("active");
    }

    hamburger.addEventListener("click", toggleMenu);
    overlay.addEventListener("click", toggleMenu);
    
    // Close menu when a link is clicked
    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", toggleMenu);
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

  // CARD ANIMATIONS
  const cards = document.querySelectorAll(".card");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "0.6s ease";
    observer.observe(card);
  });
});