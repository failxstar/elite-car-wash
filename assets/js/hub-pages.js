/* Elite Carwash & Grooming — Interactive JS for Gallery Reel, Lightbox, Packages & Contact */
(() => {
  "use strict";

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
  const BUSINESS_PHONE = "918608665966";

  /* ---------- PACKAGES PAGE: VISUAL VEHICLE SELECTOR ---------- */
  const vehBtns = $$("[data-pkg-veh]");
  if (vehBtns.length) {
    const timeNodes = $$("[data-vtime-hatch]");
    const waLinks = $$("[data-pkg-wa]");
    vehBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = btn.dataset.pkgVeh;
        const label = v === "suv" ? "SUV / MUV" : v === "hatchback" ? "Hatchback" : "Sedan";
        vehBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        timeNodes.forEach((el) => {
          el.textContent =
            v === "suv"
              ? el.dataset.vtimeSuv
              : v === "hatchback"
              ? el.dataset.vtimeHatch
              : el.dataset.vtimeSedan;
        });
        waLinks.forEach((a) => {
          const pkg = a.dataset.pkgWa;
          a.href = `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(
            `Hi Elite Carwash & Grooming! I'd like a quote for ${pkg} (${label}).`
          )}`;
        });
      });
    });
  }

  /* ---------- GALLERY PAGE: AUTO-PLAYING VISUAL STUDIO REEL ---------- */
  const reel = $("#studioReel");
  if (reel) {
    const slides = $$(".reel-slide", reel);
    const thumbs = $$("[data-reel-idx]");
    const bar = $("#reelProgressBar");
    const playBtn = $("#reelPlayBtn");
    const prevBtn = $("#reelPrevBtn");
    const nextBtn = $("#reelNextBtn");
    let idx = 0;
    let playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let progress = 0;
    const DURATION = 4800;
    let lastTs = performance.now();

    function showSlide(next) {
      idx = (next + slides.length) % slides.length;
      slides.forEach((s, i) => {
        s.classList.toggle("is-on", i === idx);
        const img = s.querySelector("img");
        if (i === idx && img) {
          img.style.animation = "none";
          void img.offsetWidth;
          img.style.animation = "";
        }
      });
      thumbs.forEach((t, i) => t.classList.toggle("is-on", i === idx));
      progress = 0;
      if (bar) bar.style.width = "0%";
    }

    function setPlaying(state) {
      playing = state;
      reel.classList.toggle("is-paused", !playing);
      if (playBtn) {
        playBtn.setAttribute("aria-label", playing ? "Pause studio reel" : "Play studio reel");
        playBtn.innerHTML = playing
          ? '<i class="fa-solid fa-pause" aria-hidden="true"></i>'
          : '<i class="fa-solid fa-play" aria-hidden="true"></i>';
      }
      lastTs = performance.now();
    }

    function tick(now) {
      const dt = now - lastTs;
      lastTs = now;
      if (playing) {
        progress += dt;
        if (bar) bar.style.width = `${Math.min(100, (progress / DURATION) * 100)}%`;
        if (progress >= DURATION) showSlide(idx + 1);
      }
      requestAnimationFrame(tick);
    }

    playBtn?.addEventListener("click", () => setPlaying(!playing));
    prevBtn?.addEventListener("click", () => showSlide(idx - 1));
    nextBtn?.addEventListener("click", () => showSlide(idx + 1));
    thumbs.forEach((t) =>
      t.addEventListener("click", () => showSlide(Number(t.dataset.reelIdx)))
    );

    setPlaying(playing);
    showSlide(0);
    requestAnimationFrame(tick);
  }

  /* ---------- GALLERY PAGE: CATEGORY FILTER + LIGHTBOX ---------- */
  const gFilters = $$("[data-gfilter]");
  const gCards = $$(".g-card");
  gFilters.forEach((btn) =>
    btn.addEventListener("click", () => {
      const cat = btn.dataset.gfilter;
      gFilters.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      gCards.forEach((c) => c.classList.toggle("is-hidden", cat !== "all" && c.dataset.gcat !== cat));
    })
  );

  const lightbox = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbCap = $("#lbCap");
  const lbClose = $("#lbClose");
  function openLb(src, cap) {
    if (!lightbox || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = cap;
    if (lbCap) lbCap.textContent = cap;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    lbClose?.focus();
  }
  function closeLb() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }
  gCards.forEach((c) =>
    c.addEventListener("click", () => openLb(c.dataset.full, c.dataset.cap || ""))
  );
  lbClose?.addEventListener("click", closeLb);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLb();
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLb();
  });

  /* ---------- GALLERY / SHARED BEFORE-AFTER SLIDERS ---------- */
  $$("[data-ba-box]").forEach((box) => {
    const range = box.querySelector(".ba-range");
    const after = box.querySelector(".ba-after");
    const handle = box.querySelector(".ba-handle");
    if (!range || !after || !handle) return;
    const sync = () => {
      const v = Math.min(100, Math.max(0, Number(range.value)));
      after.style.clipPath = `inset(0 0 0 ${v}%)`;
      handle.style.left = `${v}%`;
    };
    range.addEventListener("input", sync);
    sync();
  });
})();
