// Burger menu on phones: show / hide the links
const toggleButton = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

toggleButton.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  toggleButton.setAttribute("aria-expanded", isOpen);
  toggleButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  toggleButton.textContent = isOpen ? "✕" : "☰";
});

// This is a one-page site, so after you tap a link the page scrolls
// to that section, and the menu should close by itself.
navLinks.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    navLinks.classList.remove("open");
    toggleButton.setAttribute("aria-expanded", "false");
    toggleButton.setAttribute("aria-label", "Open menu");
    toggleButton.textContent = "☰";
  }
});
