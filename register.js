// register.js
import { auth } from "./firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

document.getElementById("registerForm")?.addEventListener("submit", async e=>{
  e.preventDefault();
  const [name,email,password,confirm]=[...e.target.querySelectorAll("input")].map(i=>i.value);
  if(password!==confirm){ alert("პაროლები არ ემთხვევა"); return; }
  try{
    await createUserWithEmailAndPassword(auth,email,password);
    window.location.href="library.html";
  }catch(err){ alert("რეგისტრაცია ვერ მოხერხდა: "+err.message); }
});
