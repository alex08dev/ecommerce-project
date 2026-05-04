console.log("works");
import {
  filterProductsByCategory,
  renderPromotedProducts,
  createCategoryCard,
  renderBestSellingProducts,
  renderFeaturedProducts,
  updateWishlistCount,
  renderCategoryFilter,
} from "./products.js";

import {
  initSignupHandler,
  initLoginHandler,
  updateNav,
  getCurrentUser,
  logoutUser,
} from "./auth.js";
import { initProductDetails } from "./product-details.js";

import { updateCartCount } from "./cart.js";

//import { startCountdown } from "./features/countdownTimer.js";

const initDropdown = () => {
  let userbtn = document.getElementById("user-icon-btn");
  let userDropdown = document.querySelector(".dropdown-menu");
  if (!userbtn || !userDropdown) return;
  userbtn.addEventListener("click", () => {
    userDropdown.classList.toggle("active");
  });
};

document.addEventListener("DOMContentLoaded", () => {
  createCategoryCard();
  filterProductsByCategory();
  renderPromotedProducts();
  renderBestSellingProducts();
  renderFeaturedProducts();
  initSignupHandler();
  initLoginHandler();
  getCurrentUser();
  updateNav();
  initDropdown();
  initProductDetails();
  logoutUser();
  updateCartCount();
  updateWishlistCount();
  renderCategoryFilter();
  initSearch();

  //startCountdown();

  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Message sent successfully!");
    });
  } else {
    console.log("nema forme");
  }
});

function initSearch() {
  let navBarSearchBtn = document.querySelector(".search__btn");
  let searchInput = document.querySelector(".search__input");

  if (navBarSearchBtn) {
    navBarSearchBtn.addEventListener("click", () => {
      window.location.href = "allproducts.html";
    });
  }

  if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        window.location.href = "allproducts.html";
      }
    });
  }
}
