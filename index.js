document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  // Login redirect
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      // აქ შეგიძლია დაამატო ვალიდაცია
      window.location.href = "library.html"; // გადავდივართ ბიბლიოთეკაში
    });
  }

  // Register redirect
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      // აქ შეგიძლია დაამატო ვალიდაცია
      window.location.href = "library.html"; // რეგისტრაციის შემდეგაც გადავდივართ
    });
  }
});







