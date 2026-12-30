const projectTrack = document.querySelector(".project_track");
const projectCards = Array.from(projectTrack.children);

if (projectCards.length > 1) {
  const controls = document.querySelector(".project_controls");
  const [previous, next] = controls.querySelectorAll("button");
  const position = controls.querySelector(".project_position");

  function currentIndex() {
    const stride = projectCards[1].offsetLeft - projectCards[0].offsetLeft;
    return Math.max(0, Math.min(projectCards.length - 1, Math.round(projectTrack.scrollLeft / stride)));
  }

  function updateControls() {
    const index = currentIndex();
    previous.disabled = index === 0;
    next.disabled = index === projectCards.length - 1;
    const label = (index + 1) + " / " + projectCards.length;
    if (position.textContent !== label) position.textContent = label;
  }

  for (const button of [previous, next]) {
    button.addEventListener("click", () => {
      const card = projectCards[currentIndex() + Number(button.dataset.step)];
      if (card) projectTrack.scrollTo({ left: card.offsetLeft - projectCards[0].offsetLeft });
    });
  }

  controls.hidden = false;
  updateControls();
  projectTrack.addEventListener("scroll", updateControls, { passive: true });
  window.addEventListener("resize", updateControls);
}
