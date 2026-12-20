/*===== DARK MODE (optional toggle with class "button-3") =====*/
const darkModeButton = document.querySelector(".button-3");

if (darkModeButton) {
  darkModeButton.addEventListener("click", () => {
    document.documentElement.classList.toggle("dark-mode");
    darkModeButton.value =
      darkModeButton.value === "Dark mode" ? "Light mode" : "Dark mode";
  });
}
