document.addEventListener("DOMContentLoaded", () => {
  const getStartedBtn = document.getElementById("getStartedBtn");
  const loginSection = document.getElementById("loginSection");
  const registerSection = document.getElementById("registerSection");
  const successSection = document.getElementById("successSection");

  const goRegister = document.getElementById("goRegister");
  const goLogin = document.getElementById("goLogin");
  const logoutBtn = document.getElementById("logoutBtn");

  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  // Show login form from landing page
  getStartedBtn.addEventListener("click", () => {
    document.querySelector(".landing").classList.add("hidden");
    loginSection.classList.remove("hidden");
  });

  // Switch to register form
  goRegister.addEventListener("click", (e) => {
    e.preventDefault();
    loginSection.classList.add("hidden");
    registerSection.classList.remove("hidden");
  });

  // Switch back to login form
  goLogin.addEventListener("click", (e) => {
    e.preventDefault();
    registerSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
  });

  // Login success
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    loginSection.classList.add("hidden");
    successSection.classList.remove("hidden");
  });

  // Register success
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    registerSection.classList.add("hidden");
    successSection.classList.remove("hidden");
  });

  // Logout
  logoutBtn.addEventListener("click", () => {
    successSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
  });
});

