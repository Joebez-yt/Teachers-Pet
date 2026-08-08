document.addEventListener("DOMContentLoaded", () => {
  const settingsButton = document.getElementById("settings");
  const backButton = document.getElementById("Back");

  if (settingsButton) {
    settingsButton.addEventListener("click", () => {
      window.location.href = chrome.runtime.getURL("settings/settings.html");
    });
  }

  if (backButton) {
    backButton.addEventListener("click", () => {
      window.location.href = chrome.runtime.getURL("Page1/Teacher_Pet.html");
    });
  }
});