/* Elite Carwash & Grooming — BMW Welcome Light & Viral "Devil Eyes" Controller */
(() => {
  "use strict";

  const stage = document.getElementById("bmwStage");
  if (!stage) return;

  const btns = Array.from(document.querySelectorAll("[data-light-btn]"));
  const replayBtn = document.getElementById("bmwReplayBtn");
  const modeStop1 = document.getElementById("beamStop1");

  const COLORS = {
    devil: "#ff222e",
    white: "#cfe8ff",
    emerald: "#37b247",
  };

  function replaySequence() {
    stage.classList.remove("is-animating", "is-ignited");
    void stage.offsetWidth; // trigger crisp reflow so CSS stroke sweeps restart from 0
    stage.classList.add("is-animating", "is-ignited");
  }

  function setMode(mode) {
    if (!COLORS[mode]) return;
    stage.setAttribute("data-light-mode", mode);
    if (modeStop1) modeStop1.setAttribute("stop-color", COLORS[mode]);
    btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lightBtn === mode)));
    replaySequence();
  }

  btns.forEach((btn) =>
    btn.addEventListener("click", () => setMode(btn.dataset.lightBtn))
  );
  replayBtn?.addEventListener("click", replaySequence);

  // Start the dramatic wake-up sequence cleanly right after the brief shield curtain clears
  let curtainSeen = false;
  try {
    curtainSeen = sessionStorage.getItem("elite-curtain-seen") === "1";
  } catch {}
  const delay = curtainSeen ? 180 : 1080;
  setTimeout(() => {
    stage.classList.add("is-animating", "is-ignited");
  }, delay);
})();
