const todayInputs = document.querySelectorAll('input[type="date"][name="date"]');
const today = new Date().toISOString().slice(0, 10);
todayInputs.forEach((input) => {
  if (!input.value) input.value = today;
});

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", () => {
    const button = form.querySelector('button[type="submit"]');
    if (button && !button.dataset.keepText) {
      button.dataset.originalText = button.textContent;
      button.textContent = "Working...";
      button.disabled = true;
    }
  });
});
