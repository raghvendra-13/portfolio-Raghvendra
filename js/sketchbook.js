/**
 * ThreeUI Sketchbook Runtime Controller (Vanilla ES6+ mirror of Sketchbook.tsx)
 * Source revision: 3938bc8def563f89ed587e52ac35ddc056c0a5f0
 * Exact document generator: ../src/shaders/sketchbook/sketchbookDocument.js
 */

import { createSketchbookDocument } from "../src/shaders/sketchbook/sketchbookDocument.js";

export function initSketchbook({
  assetBaseUrl = "/sketchbook/",
  className = ""
} = {}) {
  const frame = document.getElementById("sketchbook-shader-frame");
  const statusPill = document.getElementById("sketchbook-state-pill");
  const replayBtn = document.getElementById("sketchbook-replay-btn");
  if (!frame) return;

  const resolvedBaseUrl =
    assetBaseUrl.startsWith("/") && typeof window !== "undefined" && window.location?.origin
      ? `${window.location.origin}${assetBaseUrl}`
      : assetBaseUrl;

  const host = document.createElement("div");
  host.className = `sketchbook${className ? ` ${className}` : ""}`;
  host.dataset.state = "loading";
  frame.appendChild(host);

  let ready = false;
  let iframeEl = null;

  function setState(next) {
    host.dataset.state = next;
    if (statusPill) {
      statusPill.textContent = next.toUpperCase();
      statusPill.className = `shader-state-pill font-mono state-${next}`;
    }
  }

  function mountIframe() {
    ready = false;
    setState("loading");
    const documentSource = createSketchbookDocument(resolvedBaseUrl);

    const iframe = document.createElement("iframe");
    iframe.className = "sketchbook__frame";
    iframe.title = "Interactive Singapore sketchbook";
    iframe.srcdoc = documentSource;
    iframe.setAttribute("sandbox", "allow-scripts");
    iframe.loading = "lazy";

    iframe.addEventListener("load", () => {
      if (iframe !== iframeEl) return;
      ready = true;
      iframe.classList.add("is-ready");
      setState("ready");
    });

    iframeEl = iframe;
    host.appendChild(iframe);
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      if (iframeEl) {
        iframeEl.remove();
        iframeEl = null;
      }
      ready = false;
      mountIframe();
    });
  }

  // Defer downloading the 14+ MB of sketchbook plates until the visitor scrolls near
  if (typeof IntersectionObserver !== "undefined") {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry && entry.isIntersecting) {
          observer.disconnect();
          mountIframe();
        }
      },
      { rootMargin: "350px 0px" }
    );
    observer.observe(host);
  } else {
    mountIframe();
  }
}
