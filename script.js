// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", function () {
  console.log("Page loaded!");

  // Example: Toggle dark mode
  const toggleBtn = document.getElementById("toggle-dark");

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      console.log("Toggled dark mode");
    });
  }

  // Example: Alert on another button click
  const alertBtn = document.getElementById("show-alert");

  if (alertBtn) {
    alertBtn.addEventListener("click", function () {
      alert("Button was clicked!");
    });
  }
});
