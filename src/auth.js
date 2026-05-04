import { mergeCart, getCart } from "./cart.js";
import { getWishlist, mergeWishlist } from "./products.js";
export const getUsers = () => {
  return JSON.parse(localStorage.getItem("users")) || [];
};

export const registerUser = (userData) => {
  const users = getUsers();

  const exists = users.find((user) => user.contact === userData.contact);

  if (exists) {
    return {
      success: false,
      message: "User with these details already exists!",
    };
  }
  users.push(userData);

  localStorage.setItem("users", JSON.stringify(users));

  return { success: true, message: "Account created successfully!" };
};

export const initSignupHandler = () => {
  const signupForm = document.getElementById("signup-form");

  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("firstName-input").value;
      const contact = document.getElementById("contact-input").value;
      const password = document.getElementById("password-input").value;

      if (!name || !contact || !password) {
        alert("Please fill in all fields!");
        return;
      }
      if (!isPasswordValid(password)) {
        console.log("Registracija zaustavljena: Lozinka nije validna.");
        return;
      }

      const newUser = {
        name,
        contact,
        password,
        role: "user",
        cart: [],
        wishlist: [],
      };

      console.log("Novi korisnik spreman:", newUser);
      const result = registerUser(newUser);

      if (result.success) {
        alert(result.message);
        // Ako je uspelo, šaljemo ga na login stranicu
        window.location.href = "login.html";
      } else {
        // Ako nije uspelo (npr. korisnik postoji), samo ispišemo zašto
        alert(result.message);
      }
    });
  }
};

function isPasswordValid(password) {
  let passwordLength = document.querySelector(".password-length");
  let passwordUppCase = document.querySelector(".password-uppCase");
  let passwordSpecChar = document.querySelector(".password-specChar");

  if (passwordLength) {
    passwordLength.innerHTML = "";
    passwordLength.style.display = "none";
  }

  if (passwordUppCase) {
    passwordUppCase.innerHTML = "";
    passwordUppCase.style.display = "none";
  }

  if (passwordSpecChar) {
    passwordSpecChar.innerHTML = "";
    passwordSpecChar.style.display = "none";
  }

  let isValid = true;

  if (password.length < 8) {
    passwordLength.innerHTML = "Password must be at least 8 characters.";
    passwordLength.style.display = "block";
    isValid = false;
  }

  if (password === password.toLowerCase()) {
    passwordUppCase.innerHTML =
      "Password must contain at least one uppercase letter.";
    passwordUppCase.style.display = "block";
    isValid = false;
  }

  const specialChars = /[!@$%]/;

  if (!specialChars.test(password)) {
    passwordSpecChar.innerHTML =
      "Your password must contain at least one special character !@$%";
    passwordSpecChar.style.display = "block";
    isValid = false;
  }
  return isValid;
}

export function loginUser(name, password) {
  const users = getUsers();
  const user = users.find((u) => u.name === name && u.password === password);

  if (user) {
    // Ako smo ga našli, "ulogujemo" ga tako što ga upišemo kao trenutnog
    localStorage.setItem("currentUser", JSON.stringify(user));
    mergeCart(user.cart);
    mergeWishlist(user.wishlist);
    return { success: true };
  }
  return { success: false, message: "Invalid contact or password!" };
}

export const initLoginHandler = () => {
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("login-name").value;
      const pass = document.getElementById("login-password").value;

      const result = loginUser(name, pass);

      if (result.success) {
        updateNav();
        window.location.href = "index.html";
      } else {
        const errorElement = document.querySelector(".login-error");
        errorElement.innerHTML = result.message;
        errorElement.style.display = "block";
      }
    });
  }
};

export const getCurrentUser = () => {
  const user = localStorage.getItem("currentUser");
  return user ? JSON.parse(user) : null;
};

export function updateNav() {
  const authSection = document.getElementById("auth-section");
  const signupLink = document.getElementById("nav-signup");

  let user = getCurrentUser();

  if (user) {
    signupLink.style.display = "none";
    authSection.style.display = "flex";

    let accountBtn = document.getElementById("account-btn");
    if (user.role === "admin") {
      accountBtn.href = "adminpage.html";
      accountBtn.innerHTML = "Admin panel";
    } else {
      accountBtn.href = "userpanel.html";
      accountBtn.innerHTML = "Manage My Account";
    }
  } else {
    signupLink.style.display = "block";
    authSection.style.display = "none";
  }
}

export const logoutUser = () => {
  const logoutBtn = document.getElementById("logout-btn");
  if (!logoutBtn) return;
  logoutBtn.addEventListener("click", () => {
    const currentUser = getCurrentUser();
    const cart = getCart();
    const allUsers = getUsers();
    const wishlist = getWishlist();

    const userFound = allUsers.find((user) => user.name === currentUser.name);
    if (!userFound) {
      localStorage.removeItem("cart");
      localStorage.removeItem("wishlist");
      localStorage.removeItem("currentUser");
      window.location.href = "index.html";
      return;
    }

    userFound.cart = cart;
    userFound.wishlist = wishlist;
    localStorage.setItem("users", JSON.stringify(allUsers));
    localStorage.removeItem("cart");
    localStorage.removeItem("wishlist");
    localStorage.removeItem("currentUser");

    updateNav();
    window.location.href = "index.html";
  });
};
