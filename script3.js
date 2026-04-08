const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Close menu when a menu item is clicked
const menuItems = navMenu.querySelectorAll("li");
menuItems.forEach(item => {
  item.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// Read More Reviews functionality
const readMoreBtn = document.getElementById("read-more-btn");
const backBtn = document.getElementById("back-btn");
const allReviewsSection = document.getElementById("all-reviews");
const reviewsSection = document.querySelector(".reviews-section");

readMoreBtn.addEventListener("click", () => {
  // Hide the current reviews section
  reviewsSection.style.display = "none";
  
  // Show the all reviews section
  allReviewsSection.classList.add("active");
  
  // Scroll to the all reviews section
  allReviewsSection.scrollIntoView({ behavior: "smooth" });
});

backBtn.addEventListener("click", () => {
  // Hide the all reviews section
  allReviewsSection.classList.remove("active");
  
  // Show the reviews section
  reviewsSection.style.display = "block";
  
  // Scroll back to top
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// View Colors button functionality
const viewColorsButtons = document.querySelectorAll("button:not(#read-more-btn):not(#back-btn)");
viewColorsButtons.forEach(button => {
  if (button.textContent.includes("View Colors")) {
    button.addEventListener("click", () => {
      window.location.href = "colors.html";
    });
  }
});