/* Elite Carwash & Grooming — Rich 60fps Motion Engine (All 14 Pages)
   Scroll Progress · Header Shadow · Staggered Reveals · Card Spotlight · Tap Ripples · Theme Fade · Mobile Swipe Nav */
(() => {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DOCK_ORDER = [
    "index.html",
    "services.html",
    "packages.html",
    "gallery.html",
    "contact.html",
  ];
  const isSubPage = window.location.pathname.includes("/services/");
  const prefix = isSubPage ? "../" : "";
  const fileName = window.location.pathname.split("/").pop() || "index.html";
  const currentIdx = isSubPage ? 1 : DOCK_ORDER.indexOf(fileName);

  /* ---------- 1. TOP EMERALD SCROLL PROGRESS BAR & HEADER DEPTH ---------- */
  const progBar = document.createElement("div");
  progBar.className = "scroll-progress";
  progBar.setAttribute("aria-hidden", "true");
  document.body.prepend(progBar);

  const hdr = document.getElementById("hdr");
  let scrollTicking = false;
  function updateScrollChrome() {
    scrollTicking = false;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
    progBar.style.width = `${pct.toFixed(1)}%`;
    hdr?.classList.toggle("is-scrolled", window.scrollY > 36);
  }
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollChrome);
      }
    },
    { passive: true }
  );
  updateScrollChrome();

  /* ---------- 2. SMOOTH DARK / LIGHT THEME CROSSFADE ---------- */
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.documentElement.classList.add("theme-anim");
      setTimeout(() => document.documentElement.classList.remove("theme-anim"), 380);
    });
  });

  /* ---------- 3. STAGGERED SCROLL-REVEAL TRANSITIONS ---------- */
  const revealGroups = [
    ".scard",
    ".story-card",
    ".pkg-vcard",
    ".pstep",
    ".g-card",
    ".atile",
    ".vstat",
    ".diff-card",
    ".ben-card",
    ".rev-card",
    ".car-card",
    ".sp-step",
    ".sp-other-card",
    ".mshort",
  ];
  const revealEls = document.querySelectorAll(revealGroups.join(", "));
  const sideLeft = document.querySelectorAll(".ba-copy, .inspect-stage, .faq-intro");
  const sideRight = document.querySelectorAll(".ba-frame, .inspect-panel, .faq-list");

  if (!reduceMotion && "IntersectionObserver" in window) {
    revealEls.forEach((el, i) => {
      el.classList.add("reveal-up");
      el.style.setProperty("--rv-delay", `${(i % 4) * 55}ms`);
    });
    sideLeft.forEach((el) => el.classList.add("reveal-left"));
    sideRight.forEach((el) => el.classList.add("reveal-right"));

    const allReveal = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.06 }
    );
    allReveal.forEach((el) => io.observe(el));
  }

  /* ---------- 4. CURSOR/TOUCH SPOTLIGHT GLOW ON CARDS ---------- */
  const spotTargets = document.querySelectorAll(
    ".scard, .pkg-vcard, .car-card, .atile, .mshort, .diff-card, .vstat"
  );
  spotTargets.forEach((card) => {
    card.classList.add("spot-card");
    card.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${(e.clientX - r.left).toFixed(0)}px`);
      card.style.setProperty("--my", `${(e.clientY - r.top).toFixed(0)}px`);
    });
  });

  /* ---------- 5. TACTILE TAP RIPPLE ON ALL INTERACTIVE BUTTONS ---------- */
  if (!reduceMotion) {
    document.addEventListener(
      "pointerdown",
      (e) => {
        const btn = e.target.closest(".cta, .btn-mini, .qpill, .ftab, .dchip, .veh-btn, .mob-bar a");
        if (!btn) return;
        btn.classList.add("has-ripple");
        const r = btn.getBoundingClientRect();
        const size = Math.max(r.width, r.height) * 0.65;
        const ripple = document.createElement("span");
        ripple.className = "tap-ripple";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - r.left - size / 2}px`;
        ripple.style.top = `${e.clientY - r.top - size / 2}px`;
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 580);
      },
      { passive: true }
    );
  }

  /* ---------- 6. SMOOTH LEFT/RIGHT SWIPE NAVIGATION BETWEEN DOCK PAGES ---------- */
  if (currentIdx === -1) return;

  const indLeft = document.createElement("div");
  indLeft.className = "swipe-indicator left";
  indLeft.setAttribute("aria-hidden", "true");
  indLeft.innerHTML = "‹";

  const indRight = document.createElement("div");
  indRight.className = "swipe-indicator right";
  indRight.setAttribute("aria-hidden", "true");
  indRight.innerHTML = "›";
  document.body.append(indLeft, indRight);

  function shouldIgnoreSwipe(target) {
    return Boolean(
      target.closest(
        ".reels-track, .quick-rail-inner, .hub-filters, .gal-track, .reviews-grid, .ba-frame, .tier-toggle, input, select, textarea, .modal-backdrop.is-open, .reel-viewer.is-open, .pass-modal.is-open, .lightbox.is-open, .menu"
      )
    );
  }

  let startX = 0;
  let startY = 0;
  let active = false;
  const mainEl = document.querySelector("main");

  function resetDrag() {
    indLeft.classList.remove("show");
    indRight.classList.remove("show");
    if (mainEl && !reduceMotion) {
      mainEl.style.transform = "";
      mainEl.style.opacity = "";
    }
  }

  window.addEventListener(
    "touchstart",
    (e) => {
      if (window.innerWidth > 900 || e.touches.length !== 1) return;
      if (shouldIgnoreSwipe(e.target)) {
        active = false;
        return;
      }
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      active = true;
    },
    { passive: true }
  );

  window.addEventListener(
    "touchmove",
    (e) => {
      if (!active || e.touches.length !== 1) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;
      if (Math.abs(dy) > Math.abs(dx) * 1.15 && Math.abs(dx) < 28) {
        active = false;
        resetDrag();
        return;
      }
      if (Math.abs(dx) > 28) {
        const canNext = dx < 0 && currentIdx < DOCK_ORDER.length - 1;
        const canPrev = dx > 0 && currentIdx > 0;
        indRight.classList.toggle("show", canNext);
        indLeft.classList.toggle("show", canPrev);
        if (mainEl && !reduceMotion && (canNext || canPrev)) {
          const shift = Math.max(-42, Math.min(42, dx * 0.22));
          mainEl.style.transform = `translateX(${shift.toFixed(1)}px)`;
        }
      }
    },
    { passive: true }
  );

  window.addEventListener(
    "touchend",
    (e) => {
      if (!active) return;
      active = false;
      const dx = (e.changedTouches[0]?.clientX || startX) - startX;
      const dy = (e.changedTouches[0]?.clientY || startY) - startY;
      const threshold = 92;

      if (Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy) * 1.6) {
        if (dx < 0 && currentIdx < DOCK_ORDER.length - 1) {
          document.documentElement.classList.add("is-leaving-left");
          setTimeout(() => {
            window.location.href = `${prefix}${DOCK_ORDER[currentIdx + 1]}`;
          }, 190);
          return;
        }
        if (dx > 0 && currentIdx > 0) {
          document.documentElement.classList.add("is-leaving-right");
          setTimeout(() => {
            window.location.href = `${prefix}${DOCK_ORDER[currentIdx - 1]}`;
          }, 190);
          return;
        }
      }
      resetDrag();
    },
    { passive: true }
  );
})();
