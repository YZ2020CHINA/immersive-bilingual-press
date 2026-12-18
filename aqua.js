function oitAquaButton(button) {
  const popup = button.closest("#oit-selection-popup");
  const themeRoot = popup || (button.id.startsWith("oit-") ? button : document.body);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let pending = 0;
  let pointerX = 0;
  let pointerY = 0;

  function updateLight() {
    pending = 0;
    const bounds = button.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const position = (value, start, length) => Math.max(0, Math.min(100, (value - start) * 100 / length));
    button.style.setProperty("--oit-light-x", `${position(pointerX, bounds.left, bounds.width)}%`);
    button.style.setProperty("--oit-light-y", `${position(pointerY, bounds.top, bounds.height)}%`);
  }

  function follow(event) {
    const theme = themeRoot.dataset.oitTheme || themeRoot.dataset.theme;
    if (theme !== "liquid-glass" || reduced.matches || button.disabled || !event.isPrimary) return;
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!pending) pending = requestAnimationFrame(updateLight);
  }

  function reset() {
    if (pending) cancelAnimationFrame(pending);
    pending = 0;
    button.style.removeProperty("--oit-light-x");
    button.style.removeProperty("--oit-light-y");
  }

  button.addEventListener("pointermove", follow);
  button.addEventListener("pointerdown", follow);
  button.addEventListener("pointerleave", reset);
  button.addEventListener("pointercancel", reset);
}

if (document.currentScript?.hasAttribute("data-oit-popup")) {
  document.body.classList.add("oit-aqua-popup");
  document.querySelectorAll(".container button").forEach(oitAquaButton);
}
