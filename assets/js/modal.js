document.querySelectorAll(".project_open").forEach((button) => {
  const dialog = document.getElementById(button.getAttribute("aria-controls"));
  button.addEventListener("click", () => dialog.showModal());
});
