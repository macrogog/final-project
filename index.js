<<<<<<< HEAD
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







=======
// index.js
import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

document.getElementById("loginForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const [email, password] = [...e.target.querySelectorAll("input")].map(i => i.value);
  try {
    await signInWithEmailAndPassword(auth,email,password);
    window.location.href="library.html";
  } catch(err) {
    alert("შესვლა ვერ მოხერხდა: "+err.message);
  }
});
>>>>>>> ad98208 (initial commit)
