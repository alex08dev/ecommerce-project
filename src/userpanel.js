import { getCurrentUser } from "./auth.js";
//
console.log("userpanel.js loaded");
console.log("current user:", getCurrentUser());

function loadUserProfile() {
  const user = getCurrentUser();

  if (!user) {
    window.location.href = "index.html";
    return;
  }

  const welcomeName = document.getElementById("welcome-name");
  const nameInput = document.getElementById("user-name");
  const userContact = document.getElementById("user-contact");

  if (!nameInput || !userContact) return; // ← guard

  if (welcomeName) welcomeName.innerHTML = user.name;
  nameInput.value = user.name;
  userContact.value = user.contact;
}
function saveUserProfile() {
  let nameInput = document.getElementById("user-name").value;
  let userContact = document.getElementById("user-contact").value;
  let currentPassword = document.getElementById("current-password").value;
  let newPassword = document.getElementById("new-password").value;
  let confirmPassword = document.getElementById("confirm-password").value;
  let message = document.getElementById("profile-message");

  const user = getCurrentUser();
  const users = JSON.parse(localStorage.getItem("users"));
  const userFound = users.find((u) => u.name === user.name);

  userFound.name = nameInput;
  userFound.contact = userContact;

  if (newPassword !== "") {
    if (currentPassword !== userFound.password) {
      message.classList.remove("success", "error");
      message.classList.add("error");
      message.innerHTML = "Current password is incorrect";
      return;
    }
    if (newPassword === confirmPassword) {
      userFound.password = newPassword;
      message.classList.remove("success", "error");
      message.classList.add("success");
      message.innerHTML = "Password changed successfully";
    } else {
      message.classList.remove("success", "error");
      message.classList.add("error");
      message.innerHTML = "Passwords do not match";
      return;
    }
  } else {
    message.classList.remove("success", "error");
    message.classList.add("success");
    message.innerHTML = "Profile updated successfully";
  }

  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", JSON.stringify(userFound));
}

document.addEventListener("DOMContentLoaded", () => {
  if (!document.getElementById("btn-save-profile")) return;
  loadUserProfile();
  let btnCancle = document.getElementById("btn-cancel-profile");
  btnCancle.addEventListener("click", loadUserProfile);
  let btnSave = document.getElementById("btn-save-profile");
  btnSave.addEventListener("click", saveUserProfile);
});
