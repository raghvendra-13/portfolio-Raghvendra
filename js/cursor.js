/**
 * Minimal, 60fps Custom Cursor Controller
 * Pure GPU-composited transform/opacity (no particle canvas, no layout reflow,
 * no button transform conflicts). Matches the Carbon Obsidian + Emerald palette.
 * Auto-disabled on touch devices and prefers-reduced-motion.
 */

const BUTTON_SELECTOR =
  ".btn, .cmd-chip, .terminal-tab-btn, .filter-btn, .social-icon-btn, .btn-icon-hud, .code-copy-btn, .modal-close-btn";
const NAV_SELECTOR = ".nav-link, .nav-brand, .footer-nav a, .footer-socials a";
const PROJECT_CARD_SELECTOR = ".project-card";
const TEXT_INPUT_SELECTOR = "input, textarea, select, [contenteditable='true']";
const INTERACTIVE_SELECTOR = 'a, button, [role="button"]';

export function initCustomCursor() {
  const coarseQuery = window.matchMedia("(hover: none) and (pointer: coarse)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (coarseQuery.matches || motionQuery.matches) {
    return null;
  }

  if (window.__portfolioCursor) {
    return window.__portfolioCursor;
  }

  const ac = new AbortController();
  const { signal } = ac;

  const dot = document.createElement("div");
  dot.className = "modern-cursor-dot cyber-cursor-dot";
  dot.setAttribute("aria-hidden", "true");
  document.body.appendChild(dot);

  const ring = document.createElement("div");
  ring.className = "modern-cursor-ring cyber-cursor-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.innerHTML = `<span class="cyber-cursor-label font-mono">VIEW</span>`;
  document.body.appendChild(ring);

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let visible = false;
  let hiddenByContext = false;
  let activeProjectEl = null;
  let rafId = 0;

  function applyVisibility() {
    const show = visible && !hiddenByContext;
    dot.style.opacity = show ? "1" : "0";
    ring.style.opacity = show ? "1" : "0";
  }

  function clearProjectHighlight() {
    if (activeProjectEl) {
      activeProjectEl.classList.remove("cyber-card-neon");
      activeProjectEl = null;
    }
  }

  function setMode(mode) {
    ring.classList.toggle("cursor-hover", mode === "generic");
    ring.classList.toggle("cursor-nav-hover", mode === "nav");
    ring.classList.toggle("cursor-magnetic", mode === "button");
    ring.classList.toggle("cursor-card-hover", mode === "project");
    dot.classList.toggle("cursor-dot-hidden", mode === "project");
  }

  function startLoop() {
    if (rafId) return;
    rafId = requestAnimationFrame(render);
  }

  function render() {
    const dx = mouseX - ringX;
    const dy = mouseY - ringY;
    ringX += dx * 0.24;
    ringY += dy * 0.24;

    ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;

    if (Math.abs(dx) > 0.12 || Math.abs(dy) > 0.12) {
      rafId = requestAnimationFrame(render);
    } else {
      ringX = mouseX;
      ringY = mouseY;
      ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      rafId = 0;
    }
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      hiddenByContext = false;
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
      }
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      applyVisibility();
      startLoop();
    },
    { passive: true, signal }
  );

  window.addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType === "touch" || hiddenByContext) return;
      ring.classList.add("cursor-clicking");
    },
    { passive: true, signal }
  );

  window.addEventListener(
    "pointerup",
    () => {
      ring.classList.remove("cursor-clicking");
    },
    { passive: true, signal }
  );

  document.addEventListener(
    "pointerover",
    (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;

      if (target.tagName === "IFRAME" || target.closest(TEXT_INPUT_SELECTOR)) {
        hiddenByContext = true;
        clearProjectHighlight();
        setMode("default");
        applyVisibility();
        return;
      }

      hiddenByContext = false;
      applyVisibility();

      if (target.closest(BUTTON_SELECTOR)) {
        clearProjectHighlight();
        setMode("button");
        return;
      }

      if (target.closest(NAV_SELECTOR)) {
        clearProjectHighlight();
        setMode("nav");
        return;
      }

      const projEl = target.closest(PROJECT_CARD_SELECTOR);
      if (projEl) {
        if (activeProjectEl && activeProjectEl !== projEl) clearProjectHighlight();
        activeProjectEl = projEl;
        activeProjectEl.classList.add("cyber-card-neon");
        setMode("project");
        return;
      }

      if (target.closest(INTERACTIVE_SELECTOR)) {
        clearProjectHighlight();
        setMode("generic");
        return;
      }

      clearProjectHighlight();
      setMode("default");
    },
    { passive: true, signal }
  );

  document.addEventListener(
    "pointerleave",
    () => {
      visible = false;
      clearProjectHighlight();
      setMode("default");
      applyVisibility();
    },
    { passive: true, signal }
  );

  window.addEventListener(
    "blur",
    () => {
      visible = false;
      ring.classList.remove("cursor-clicking");
      clearProjectHighlight();
      applyVisibility();
    },
    { passive: true, signal }
  );

  function destroy() {
    if (rafId) cancelAnimationFrame(rafId);
    ac.abort();
    clearProjectHighlight();
    dot.remove();
    ring.remove();
    delete window.__portfolioCursor;
  }

  window.addEventListener("touchstart", destroy, { once: true, passive: true, signal });
  motionQuery.addEventListener(
    "change",
    (e) => {
      if (e.matches) destroy();
    },
    { signal }
  );

  const instance = { destroy };
  window.__portfolioCursor = instance;
  return instance;
}
