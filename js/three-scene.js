/**
 * Interactive Hero Studio Portrait Subsystem
 * Full-bleed portrait photo inside the square studio container with
 * subtle cursor parallax, edge ambient glow, and click pulse ripple.
 */

const PORTRAIT_SRC = "./assets/images/raghvendra-portrait.jpg";

export function init3DScene() {
  const container = document.getElementById("hero-3d-container");
  if (!container) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Full-bleed portrait image filling the entire square studio box
  const img = document.createElement("img");
  img.src = PORTRAIT_SRC;
  img.alt = "Raghvendra Pratap Singh";
  img.className = "hero-portrait-photo";
  img.decoding = "async";
  img.draggable = false;

  // 2. Subtle atmospheric edge vignette
  const vignette = document.createElement("div");
  vignette.className = "hero-portrait-vignette";
  vignette.setAttribute("aria-hidden", "true");

  // 3. Lightweight interactive pulse & edge accent overlay canvas
  const canvas = document.createElement("canvas");
  canvas.className = "hero-3d-canvas";
  const ctx = canvas.getContext("2d");

  container.appendChild(img);
  container.appendChild(vignette);
  container.appendChild(canvas);

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let width = container.clientWidth || 460;
  let height = container.clientHeight || 440;

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = container.clientWidth || 460;
    height = container.clientHeight || 440;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();

  let targetPanX = 0;
  let targetPanY = 0;
  let panX = 0;
  let panY = 0;
  let pulseWave = 0;
  let pulseOriginX = width / 2;
  let pulseOriginY = height / 2;

  window.addEventListener(
    "mousemove",
    (e) => {
      if (prefersReducedMotion) return;
      const rect = container.getBoundingClientRect();
      if (
        e.clientX >= rect.left - 80 &&
        e.clientX <= rect.right + 80 &&
        e.clientY >= rect.top - 80 &&
        e.clientY <= rect.bottom + 80
      ) {
        const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
        const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1);
        const maxPanX = Math.min(8, width * 0.016);
        const maxPanY = Math.min(8, height * 0.016);
        targetPanX = Math.max(-1, Math.min(1, nx)) * -maxPanX;
        targetPanY = Math.max(-1, Math.min(1, ny)) * -maxPanY;
      } else {
        targetPanX = 0;
        targetPanY = 0;
      }
    },
    { passive: true }
  );

  container.addEventListener("click", (e) => {
    const rect = container.getBoundingClientRect();
    pulseOriginX = e.clientX - rect.left;
    pulseOriginY = e.clientY - rect.top;
    pulseWave = 1;
  });

  window.addEventListener(
    "resize",
    () => {
      resizeCanvas();
    },
    { passive: true }
  );

  function animate() {
    ctx.clearRect(0, 0, width, height);

    if (!prefersReducedMotion) {
      panX += (targetPanX - panX) * 0.08;
      panY += (targetPanY - panY) * 0.08;
      const pulseZoom = pulseWave > 0.02 ? pulseWave * 0.02 : 0;
      img.style.transform = `scale(${(1.05 + pulseZoom).toFixed(4)}) translate3d(${panX.toFixed(2)}px, ${panY.toFixed(2)}px, 0)`;
    }

    if (pulseWave > 0.01) {
      const maxR = Math.hypot(width, height) * 0.55;
      const r = (1 - pulseWave) * maxR;
      ctx.beginPath();
      ctx.arc(pulseOriginX, pulseOriginY, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(52, 211, 153, ${(pulseWave * 0.55).toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(pulseOriginX, pulseOriginY, r * 0.72, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(245, 158, 11, ${(pulseWave * 0.38).toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      pulseWave *= 0.92;
      if (pulseWave < 0.01) pulseWave = 0;
    }

    requestAnimationFrame(animate);
  }

  animate();
}
