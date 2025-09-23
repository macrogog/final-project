document.addEventListener("DOMContentLoaded", () => {
  const ideaForm = document.getElementById("ideaForm");

  if (ideaForm) {
    ideaForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("✅ იდეა წარმატებით დაემატა!");
      window.location.href = "library.html";
    });
  }

  const searchInput = document.getElementById("searchInput");
  const ideasContainer = document.getElementById("ideasContainer");

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const filter = searchInput.value.toLowerCase();
      const ideas = ideasContainer.getElementsByClassName("idea-card");

      Array.from(ideas).forEach((idea) => {
        const text = idea.innerText.toLowerCase();
        idea.style.display = text.includes(filter) ? "block" : "none";
      });
    });
  }
});




