/* Elite Carwash & Grooming — Showstopper Interactive Engine
   Branded Curtain · Instagram-Style Vertical Story Reels · Tap-to-Inspect Car Explorer · Showroom · Digital Booking Pass */
(() => {
  "use strict";

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));
  const PHONE = "918608665966";

  /* ---------- 1. BRANDED CINEMATIC OPENING CURTAIN (Once per session, fast & skippable) ---------- */
  const curtain = $("#eliteCurtain");
  const curtainBar = $("#curtainBar");
  const curtainSkip = $("#curtainSkip");
  if (curtain) {
    let seen = false;
    try {
      seen = sessionStorage.getItem("elite-curtain-seen") === "1";
    } catch {
      seen = false;
    }
    const dismiss = () => {
      curtain.classList.add("is-done");
      try {
        sessionStorage.setItem("elite-curtain-seen", "1");
      } catch {}
    };
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      curtain.classList.add("is-done");
    } else {
      requestAnimationFrame(() => {
        if (curtainBar) curtainBar.style.width = "100%";
      });
      const timer = setTimeout(dismiss, 1050);
      curtainSkip?.addEventListener("click", () => {
        clearTimeout(timer);
        dismiss();
      });
    }
  }

  /* ---------- 2. INSTAGRAM-STYLE VERTICAL STORY REELS VIEWER ---------- */
  const REELS = [
    {
      title: "Heavy Snow Foam",
      sub: "pH-neutral blanket softens Trichy road dust & monsoon mud before touching paint.",
      img: "assets/img/hero-foam.jpg",
      page: "services/heavy-foam-wash.html",
      wa: "Heavy Foam Wash",
    },
    {
      title: "Upholstery Reset",
      sub: "Hot-water extraction pulls stubborn stains, sweat marks & odours out of fabric seats.",
      img: "assets/img/svc-upholstery.jpg",
      page: "services/upholstery-cleaning.html",
      wa: "Upholstery Cleaning",
    },
    {
      title: "Mirror Paint Polish",
      sub: "Dual-action polishing cuts wash swirls & water spots for deep glossy reflections.",
      img: "assets/img/svc-polish.jpg",
      page: "services/paint-rubbing-polishing.html",
      wa: "Paint Rubbing & Polishing",
    },
    {
      title: "Alloy & Tyre Care",
      sub: "Soft-brush lug & barrel cleaning paired with dry satin UV tyre dressing.",
      img: "assets/img/svc-wheel.jpg",
      page: "services/wheels-tyre-detailing.html",
      wa: "Wheels & Tyre Detailing",
    },
    {
      title: "Engine Steam Clean",
      sub: "Safe low-moisture steam degreasing with sensors shielded & matte dressing.",
      img: "assets/img/svc-engine.jpg",
      page: "services/engine-bay-steam-clean.html",
      wa: "Engine Bay Steam Clean",
    },
  ];

  const viewer = $("#reelViewer");
  const rvImg = $("#rvImg");
  const rvTitle = $("#rvTitle");
  const rvSub = $("#rvSub");
  const rvPageBtn = $("#rvPageBtn");
  const rvWaBtn = $("#rvWaBtn");
  const rvBars = $$("#rvBars b");
  let rvIdx = 0;
  let rvOpen = false;
  let rvStart = 0;
  let rvRaf = null;
  const RV_DUR = 4800;

  function renderReel(idx) {
    rvIdx = (idx + REELS.length) % REELS.length;
    const item = REELS[rvIdx];
    if (rvImg) {
      rvImg.style.animation = "none";
      rvImg.src = item.img;
      rvImg.alt = item.title;
      void rvImg.offsetWidth;
      rvImg.style.animation = "";
    }
    if (rvTitle) rvTitle.textContent = item.title;
    if (rvSub) rvSub.textContent = item.sub;
    if (rvPageBtn) rvPageBtn.href = item.page;
    if (rvWaBtn) {
      rvWaBtn.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(
        `Hi Elite Carwash & Grooming! I saw the ${item.wa} reel and want a quote.`
      )}`;
    }
    rvBars.forEach((b, i) => {
      b.style.width = i < rvIdx ? "100%" : "0%";
    });
    rvStart = performance.now();
  }

  function rvLoop(now) {
    if (!rvOpen) return;
    const pct = Math.min(100, ((now - rvStart) / RV_DUR) * 100);
    if (rvBars[rvIdx]) rvBars[rvIdx].style.width = `${pct}%`;
    if (pct >= 100) renderReel(rvIdx + 1);
    rvRaf = requestAnimationFrame(rvLoop);
  }

  function openReel(idx) {
    if (!viewer) return;
    rvOpen = true;
    viewer.classList.add("is-open");
    viewer.setAttribute("aria-hidden", "false");
    renderReel(idx);
    cancelAnimationFrame(rvRaf);
    rvRaf = requestAnimationFrame(rvLoop);
  }

  function closeReel() {
    if (!viewer) return;
    rvOpen = false;
    cancelAnimationFrame(rvRaf);
    viewer.classList.remove("is-open");
    viewer.setAttribute("aria-hidden", "true");
  }

  $$("[data-story-open]").forEach((btn) =>
    btn.addEventListener("click", () => openReel(Number(btn.dataset.storyOpen)))
  );
  $("#rvClose")?.addEventListener("click", closeReel);
  $("#rvPrev")?.addEventListener("click", () => renderReel(rvIdx - 1));
  $("#rvNext")?.addEventListener("click", () => renderReel(rvIdx + 1));
  viewer?.addEventListener("click", (e) => {
    if (e.target === viewer) closeReel();
  });

  /* ---------- 3. INTERACTIVE TAP-TO-INSPECT CAR STUDIO EXPLORER ---------- */
  const ZONES = {
    hood: {
      zone: "Zone 01 · Hood & Paint",
      title: "Paint Rubbing & Polish",
      desc: "Clears hazy oxidation, water spots & light wash swirls for deep mirror reflections.",
      img: "assets/img/svc-polish.jpg",
      chips: ["3–5 hrs", "Swirl Reduction", "Gloss Finish"],
      page: "services/paint-rubbing-polishing.html",
      svcId: "paint-polish",
    },
    cabin: {
      zone: "Zone 02 · Cabin & Seats",
      title: "Upholstery Cleaning",
      desc: "Deep hot-water extraction removes stubborn spills, sweat marks & odours from seats.",
      img: "assets/img/svc-upholstery.jpg",
      chips: ["2–3 hrs", "Most Popular", "Stain & Odour"],
      page: "services/upholstery-cleaning.html",
      svcId: "upholstery",
    },
    glass: {
      zone: "Zone 03 · Glass & Dash",
      title: "Dashboard, Trim & Glass",
      desc: "Non-greasy matte UV protection + crystal-clear inside-out windshield polish.",
      img: "assets/img/svc-dashboard.jpg",
      chips: ["~60 min", "Anti-Glare", "UV Defense"],
      page: "services/dashboard-trim-glass.html",
      svcId: "dashboard-glass",
    },
    wheel: {
      zone: "Zone 04 · Alloys & Tyres",
      title: "Wheels & Tyre Detailing",
      desc: "Deep brake-dust brushing across alloy spokes, lug wells & dry satin tyre finish.",
      img: "assets/img/svc-wheel.jpg",
      chips: ["~45 min", "Acid-Free", "Non-Sling Satin"],
      page: "services/wheels-tyre-detailing.html",
      svcId: "wheels-tyres",
    },
    engine: {
      zone: "Zone 05 · Engine Bay",
      title: "Engine Bay Steam Clean",
      desc: "Electronics-shielded low-moisture steam degreasing with matte factory finish.",
      img: "assets/img/svc-engine.jpg",
      chips: ["1–1.5 hrs", "Steam Safe", "Matte Dress"],
      page: "services/engine-bay-steam-clean.html",
      svcId: "engine-bay",
    },
    rear: {
      zone: "Zone 06 · Body Protection",
      title: "Gloss Seal & Protection",
      desc: "Hydrophobic sealant layer that beads rain water and keeps Trichy dust rinsing off fast.",
      img: "assets/img/statement-gloss.jpg",
      chips: ["1.5–2 hrs", "Hydrophobic", "3–6 Mo Shield"],
      page: "services/gloss-seal-protection.html",
      svcId: "gloss-finish",
    },
  };

  let activeZone = "cabin";
  const ipImg = $("#ipImg");
  const ipZone = $("#ipZone");
  const ipTitle = $("#ipTitle");
  const ipDesc = $("#ipDesc");
  const ipChips = $("#ipChips");
  const ipPage = $("#ipPage");
  const ipAdd = $("#ipAdd");

  function syncInspectAddBtn() {
    if (!ipAdd) return;
    const z = ZONES[activeZone];
    const hubBtn = z ? document.querySelector(`[data-add-svc="${z.svcId}"]`) : null;
    const added = hubBtn?.getAttribute("aria-pressed") === "true";
    ipAdd.textContent = added ? "✓ Added" : "+ Add Quote";
  }

  function setZone(key) {
    const z = ZONES[key];
    if (!z) return;
    activeZone = key;
    $$("[data-zone]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.zone === key))
    );
    if (ipImg) {
      ipImg.src = z.img;
      ipImg.alt = z.title;
    }
    if (ipZone) ipZone.textContent = z.zone;
    if (ipTitle) ipTitle.textContent = z.title;
    if (ipDesc) ipDesc.textContent = z.desc;
    if (ipChips) ipChips.innerHTML = z.chips.map((c) => `<span>${c}</span>`).join("");
    if (ipPage) ipPage.href = z.page;
    syncInspectAddBtn();
  }

  $$("[data-zone]").forEach((btn) =>
    btn.addEventListener("click", () => setZone(btn.dataset.zone))
  );
  ipAdd?.addEventListener("click", () => {
    const z = ZONES[activeZone];
    if (!z) return;
    const hubBtn = document.querySelector(`[data-add-svc="${z.svcId}"]`);
    if (hubBtn) hubBtn.click();
    syncInspectAddBtn();
  });

  /* ---------- 4. PRE-OWNED CAR SHOWROOM FILTER ---------- */
  const carFilters = $$("[data-car-filter]");
  const carCards = $$("[data-car-cat]");
  carFilters.forEach((btn) =>
    btn.addEventListener("click", () => {
      const f = btn.dataset.carFilter;
      carFilters.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      carCards.forEach((c) => c.classList.toggle("is-hidden", f !== "all" && c.dataset.carCat !== f));
    })
  );

  /* ---------- 5. QUICK DATE CHIPS + DIGITAL BOOKING PASS (#EL-XXXX) ---------- */
  let selectedDateLabel = "Today";
  const dateChips = $$("[data-date-chip]");
  dateChips.forEach((btn) =>
    btn.addEventListener("click", () => {
      selectedDateLabel = btn.dataset.dateChip;
      dateChips.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    })
  );

  const passModal = $("#passModal");
  const passIdEl = $("#passId");
  const passName = $("#passName");
  const passPhone = $("#passPhone");
  const passVehicle = $("#passVehicle");
  const passDate = $("#passDate");
  const passService = $("#passService");
  const passWaBtn = $("#passWaBtn");
  const passCopyBtn = $("#passCopyBtn");
  const passPrintBtn = $("#passPrintBtn");
  const passCloseBtn = $("#passCloseBtn");

  let lastPassCode = "";

  function openBookingPass(data) {
    if (!passModal) return;
    lastPassCode = `EL-${Math.floor(1000 + Math.random() * 8999)}`;
    if (passIdEl) passIdEl.textContent = lastPassCode;
    if (passName) passName.textContent = data.name;
    if (passPhone) passPhone.textContent = data.phone;
    if (passVehicle) passVehicle.textContent = `${data.vehicle} (${data.car})`;
    if (passDate) passDate.textContent = `${selectedDateLabel} · ${data.slot}`;
    if (passService) passService.textContent = data.service;
    const msg = [
      `Booking Pass #${lastPassCode} — Elite Carwash & Grooming`,
      `• Name: ${data.name}`,
      `• Phone: ${data.phone}`,
      `• Vehicle: ${data.vehicle} (${data.car})`,
      `• Services: ${data.service}`,
      `• When: ${selectedDateLabel} · ${data.slot}`,
    ].join("\n");
    if (passWaBtn) passWaBtn.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(msg)}`;
    passModal.classList.add("is-open");
    passModal.setAttribute("aria-hidden", "false");
  }

  function closePass() {
    if (!passModal) return;
    passModal.classList.remove("is-open");
    passModal.setAttribute("aria-hidden", "true");
  }

  passCloseBtn?.addEventListener("click", closePass);
  passModal?.addEventListener("click", (e) => {
    if (e.target === passModal) closePass();
  });
  passCopyBtn?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(lastPassCode);
      passCopyBtn.textContent = "Copied ✓";
      setTimeout(() => (passCopyBtn.textContent = "Copy Pass ID"), 1800);
    } catch {}
  });
  passPrintBtn?.addEventListener("click", () => window.print());

  // Wire into booking form submission cleanly
  const bookingForm = $("#bookingForm");
  bookingForm?.addEventListener("submit", () => {
    const name = ($("#nameInput")?.value || "").trim();
    const phone = ($("#phoneInput")?.value || "").replace(/\D/g, "");
    if (name.length < 2 || phone.length < 10) return;
    const chips = $$("#selectedSummary .sel-chip").map((el) =>
      el.childNodes[0].textContent.trim()
    );
    openBookingPass({
      name,
      phone: ($("#phoneInput")?.value || "").trim(),
      vehicle: $("#vehicleInput")?.value || "Sedan",
      car: ($("#carInput")?.value || "").trim() || "Not specified",
      service: chips.length ? chips.join(", ") : $("#serviceInput")?.value || "Upholstery Cleaning",
      slot: $("#slotInput")?.value || "Morning (9 AM – 12 PM)",
    });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (rvOpen) closeReel();
      closePass();
    } else if (rvOpen && e.key === "ArrowRight") {
      renderReel(rvIdx + 1);
    } else if (rvOpen && e.key === "ArrowLeft") {
      renderReel(rvIdx - 1);
    }
  });
})();
