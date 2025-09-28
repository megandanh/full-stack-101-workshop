let lightButton = document.getElementById('light-button');

const toggleDarkMode = () => {
  document.documentElement.classList.toggle("dark-mode");
  document.body.classList.toggle("dark-mode");
}

lightButton.addEventListener("click", toggleDarkMode);
