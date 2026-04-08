document.addEventListener("DOMContentLoaded", function() {
  // HAMBURGER MENU FUNCTIONALITY
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const overlay = document.getElementById("overlay");

  if (hamburger && navMenu) {
    function toggleMenu() {
      navMenu.classList.toggle("active");
      hamburger.classList.toggle("active");
      overlay.classList.toggle("active");
    }

    hamburger.addEventListener("click", toggleMenu);
    
    // Close menu when overlay is clicked
    if (overlay) {
      overlay.addEventListener("click", toggleMenu);
    }
    
    // Close menu when a link is clicked
    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", toggleMenu);
    });
  }
});

const btn = document.getElementById("toggleBtn");
if (btn) {
  const hiddenItems = document.querySelectorAll(".hidden");

  let isOpen = false;

  btn.addEventListener("click", () => {
    hiddenItems.forEach(item => {
      item.style.display = isOpen ? "none" : "block";
    });

    btn.textContent = isOpen ? "View More" : "Show Less";
    isOpen = !isOpen;
  });
}

// Free Delivery Button Navigation
const freeDeliveryBtn = document.getElementById("freeDeliveryBtn");
if (freeDeliveryBtn) {
  freeDeliveryBtn.addEventListener("click", () => {
    window.location.href = "index(4).html";
  });
}