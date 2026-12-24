/* Elite Car Wash & Grooming — Unified Ultimate Interactive App */
(() => {
  "use strict";

  const BUSINESS = {
    name: "Elite Car Wash & Grooming",
    phoneRaw: "918608665966",
    phoneDisplay: "+91 86086 65966",
    mapsUrl:
      "https://maps.google.com/maps?udm&fvr=1&pvq=Cg0vZy8xMXJzaDU1ajRxIhQKDmVsaXRlIGNhciB3YXNoEAIYA4kBOZKbFUo6Ruc&lqi=ChVlbGl0ZSBjYXIgd2FzaCB0cmljaHlIloHL8uG3gIAIWiUQABABEAIYABgBGAIYAyIVZWxpdGUgY2FyIHdhc2ggdHJpY2h5kgEIY2FyX3dhc2g&vet=10CAAQoqAOahcKEwjgi--L2OmYAxUAAAAAHQAAAAAQCg..i&cs=1&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x3baaf5ee558688f7:0xe7463a4a159b9239",
    address: "12/B NMK Colony, TVS Tollgate, Tiruchirappalli, Tamil Nadu 620020",
  };

  /* ---------- UNIFIED 8-SERVICE CATALOG (All 3 References Combined) ---------- */
  const SERVICES = [
    {
      id: "upholstery",
      page: "services/upholstery-cleaning.html",
      title: "Upholstery Cleaning",
      category: "interior",
      categoryLabel: "Interior & Upholstery",
      badge: "Most Popular",
      badgeHot: true,
      durShort: "2–3 hrs",
      times: { hatchback: "2–2.5 hrs", sedan: "2.5–3 hrs", suv: "3–4 hrs" },
      short: "Deep hot-water extraction lifts stubborn stains, sweat marks and odours from fabric & leather seats.",
      full: "Our signature Trichy service. We pre-treat spills, softly agitate seat fabric or leather seams, and hot-water extract trapped dust and allergens without soaking the foam core.",
      image: "assets/img/svc-upholstery.jpg",
      alt: "Detailer using a hot-water extraction nozzle to deep clean dark car seat upholstery",
      includes: [
        "Pre-inspection & fabric-safe spot stain treatment",
        "Hot-water extraction across front & rear seats",
        "Gentle brush agitation on leather stitching & bolsters",
        "Odour neutralization & controlled air drying",
      ],
      selectValue: "Upholstery Cleaning",
    },
    {
      id: "foam-wash",
      page: "services/heavy-foam-wash.html",
      title: "Heavy Foam Wash",
      category: "wash",
      categoryLabel: "Wash & Refresh",
      badge: "Express",
      badgeHot: false,
      durShort: "~45 min",
      times: { hatchback: "40–50 min", sedan: "45–60 min", suv: "60–75 min" },
      short: "Thick pH-neutral snow foam pre-soak and two-bucket microfiber hand wash safe for every paint finish.",
      full: "Built for Trichy dust, traffic film and monsoon splashes. High-cling snow foam softens grit before plush microfiber mitts glide panel by panel, followed by blow-dry and satin tyre dressing.",
      image: "assets/img/hero-foam.jpg",
      alt: "Thick white pH-neutral snow foam blanketing a sleek black sedan in the bay",
      includes: [
        "Thick pH-neutral snow foam blanket & dwell",
        "Wheel arch & lower rocker pressure rinse",
        "Two-bucket scratch-safe microfiber hand wash",
        "Quick interior vacuum, mats, glass & tyre dressing",
      ],
      selectValue: "Heavy Foam Wash",
    },
    {
      id: "interior-deep",
      page: "services/full-interior-groom.html",
      title: "Full Interior Groom",
      category: "interior",
      categoryLabel: "Interior & Upholstery",
      badge: "Deep Clean",
      badgeHot: false,
      durShort: "2–4 hrs",
      times: { hatchback: "2–3 hrs", sedan: "2.5–3.5 hrs", suv: "3–4 hrs" },
      short: "Complete cabin reset covering roof headliner, carpets, mats, door pads, AC vents and sanitization.",
      full: "Ideal for family cars, long road trips or used-car refreshes. Every nook around seat rails, cupholders, switches and vents is brushed, vacuumed, extracted and sanitized.",
      image: "assets/img/menu-interior.webp",
      alt: "Freshly groomed car interior seats and cockpit console",
      includes: [
        "Roof headliner gentle stain & dust wipe-down",
        "Carpet & floor mat shampoo extraction",
        "AC vent, switch gear & console crevice brushing",
        "Door pad cleaning & antimicrobial cabin mist",
      ],
      selectValue: "Interior Deep Cleaning",
    },
    {
      id: "paint-polish",
      page: "services/paint-rubbing-polishing.html",
      title: "Paint Rubbing & Polish",
      category: "paint",
      categoryLabel: "Paint & Gloss",
      badge: "Mirror Shine",
      badgeHot: false,
      durShort: "3–5 hrs",
      times: { hatchback: "3–4 hrs", sedan: "3.5–4.5 hrs", suv: "4–5.5 hrs" },
      short: "Machine polishing reduces wash swirls, water spots and oxidation to bring back deep mirror gloss.",
      full: "We inspect your paint under crisp LED lights, mask sensitive trims, and perform measured rubbing and dual-action polishing so dull or hazy clear coats glow again.",
      image: "assets/img/svc-polish.jpg",
      alt: "Detailer machine-polishing a jet-black car hood under crisp LED light strips",
      includes: [
        "Pre-polish wash & light surface decontamination",
        "Targeted rubbing for scuffs & dull oxidation",
        "Machine gloss polishing for clarity & depth",
        "Panel wipe & protective glossy wax/sealant coat",
      ],
      selectValue: "Paint Rubbing & Polishing",
    },
    {
      id: "dashboard-glass",
      page: "services/dashboard-trim-glass.html",
      title: "Dashboard, Trim & Glass",
      category: "interior",
      categoryLabel: "Interior & Upholstery",
      badge: "UV Care",
      badgeHot: false,
      durShort: "~1 hr",
      times: { hatchback: "45 min", sedan: "60 min", suv: "75 min" },
      short: "Non-greasy matte UV conditioning for dash and trims plus streak-free glass clarity for night driving.",
      full: "Removes hazy dashboard glare and oily film on the inside windshield. Leaves a rich factory-satin touch that repels dust under strong Tamil Nadu sunlight.",
      image: "assets/img/svc-dashboard.jpg",
      alt: "Spotless conditioned matte-satin black dashboard and steering wheel",
      includes: [
        "Oil-free matte dashboard & door trim dressing",
        "Steering wheel & touchscreen safe detailing",
        "Inside-out windshield & mirror clarity polish",
        "Exterior black plastic trim revival",
      ],
      selectValue: "Dashboard & Glass Care",
    },
    {
      id: "wheels-tyres",
      page: "services/wheels-tyre-detailing.html",
      title: "Wheels & Tyre Detailing",
      category: "wheels",
      categoryLabel: "Wheels & Engine",
      badge: "Add-On",
      badgeHot: false,
      durShort: "~45 min",
      times: { hatchback: "35–45 min", sedan: "45 min", suv: "55 min" },
      short: "Deep brake-dust cleaning across alloy spokes, lug wells and inner barrels with non-sling tyre satin.",
      full: "Brings crisp contrast back to black, diamond-cut or painted alloy wheels using soft detailing brushes and safe cleaners that won't corrode rotors or calipers.",
      image: "assets/img/svc-wheel.jpg",
      alt: "Gloved detailer brushing a satin-black alloy wheel with crisp wet tyre sidewall",
      includes: [
        "Alloy face, spoke & inner barrel decontamination",
        "Lug nut & badge soft-brush detailing",
        "Wheel arch mud & tar flush",
        "Non-sling satin UV tyre dressing",
      ],
      selectValue: "Wheel & Tyre Detailing",
    },
    {
      id: "engine-bay",
      page: "services/engine-bay-steam-clean.html",
      title: "Engine Bay Steam Clean",
      category: "wheels",
      categoryLabel: "Wheels & Engine",
      badge: "Steam Safe",
      badgeHot: false,
      durShort: "1–1.5 hrs",
      times: { hatchback: "60 min", sedan: "75 min", suv: "90 min" },
      short: "Low-moisture steam degreasing with sensitive electronics shielded, finished with matte factory dressing.",
      full: "Clears baked-on oil mist, dust and dry leaves around hoses and shrouds cleanly and safely without flooding alternators, intakes or sensor connectors.",
      image: "assets/img/svc-engine.jpg",
      alt: "Freshly steam-cleaned modern engine bay with spotless metal intake manifold",
      includes: [
        "Electronics & air-intake safe masking",
        "Low-moisture steam grease & dust lift",
        "Hand-wipe of bonnet underside & channels",
        "Non-sticky matte plastic & hose dressing",
      ],
      selectValue: "Engine Bay Steam Clean",
    },
    {
      id: "gloss-finish",
      page: "services/gloss-seal-protection.html",
      title: "Gloss Seal & Care Boost",
      category: "paint",
      categoryLabel: "Paint & Gloss",
      badge: "Protection",
      badgeHot: false,
      durShort: "1.5–2 hrs",
      times: { hatchback: "1.5 hrs", sedan: "1.75 hrs", suv: "2–2.5 hrs" },
      short: "Hydrophobic sealant layer that beads rain water, deepens gloss and helps dust rinse off faster.",
      full: "Enquire for wax/sealant top-ups or protective coating guidance tailored to your daily parking and highway driving across Trichy.",
      image: "assets/img/statement-gloss.jpg",
      alt: "Mirror-black quarter panel beaded with water beside a glowing crimson tail light",
      includes: [
        "Cleanse & hydrophobic sealant application",
        "Deep water-beading protection for clear coat",
        "Easier weekly maintenance between washes",
        "Tailored care advice for Trichy heat & dust",
      ],
      selectValue: "Gloss Seal & Protection",
    },
    {
      id: "pre-owned",
      page: "services/pre-owned-cars.html",
      title: "Pre-Owned Cars & Prep",
      category: "preowned",
      categoryLabel: "Pre-Owned Division",
      badge: "Official",
      badgeHot: true,
      durShort: "Buy / Sell / Prep",
      times: { hatchback: "Full Checkup", sedan: "Direct Desk", suv: "Same-Day Prep" },
      short: "Pre-sale showroom grooming, used-car cabin reset and direct enquiries for pre-owned cars in Trichy.",
      full: "Buying, selling or inspecting a pre-owned car? Restore interior hygiene, engine bay neatness and glossy exterior photos at 12/B NMK Colony, TVS Tollgate.",
      image: "assets/img/final-rear.jpg",
      alt: "Spotless showroom-ready black vehicle inside Elite studio",
      includes: [
        "Complete exterior foam wash & gloss enhancement",
        "Deep seat upholstery & interior sanitization",
        "Steam-safe engine bay & alloy wheel presentation",
        "Direct enquiry desk for pre-owned cars",
      ],
      selectValue: "Complete Grooming Package",
    },
  ];

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------- TOAST HELPER ---------- */
  const toastEl = $("#toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
  }

  /* ---------- LIVE IST BUSINESS HOURS STATUS ---------- */
  function updateOpenStatus() {
    const pills = $$("[data-open-status]");
    if (!pills.length) return;
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(now);

    const getPart = (t) => parts.find((p) => p.type === t)?.value || "";
    const day = getPart("weekday");
    const hour = parseInt(getPart("hour"), 10) % 24;
    const min = parseInt(getPart("minute"), 10);
    const totalMin = hour * 60 + min;

    let label = "Open · Closes 8 PM";
    let stateClass = "is-open";

    if (day === "Sun") {
      label = "Closed Sun · Opens 9 AM Mon";
      stateClass = "is-closed";
    } else if (totalMin < 9 * 60) {
      label = "Closed · Opens 9 AM";
      stateClass = "is-closed";
    } else if (totalMin >= 20 * 60) {
      label = `Closed · Opens 9 AM ${day === "Sat" ? "Mon" : "Tomorrow"}`;
      stateClass = "is-closed";
    } else if (20 * 60 - totalMin <= 60) {
      label = "Closes soon · 8 PM · Opens 9 AM";
      stateClass = "is-soon";
    }

    pills.forEach((pill) => {
      pill.classList.remove("is-open", "is-closed", "is-soon");
      pill.classList.add(stateClass);
      const txt = pill.querySelector("[data-status-text]");
      if (txt) txt.textContent = label;
    });
  }
  updateOpenStatus();
  setInterval(updateOpenStatus, 60000);

  /* ---------- SMOOTH SCROLL HELPER (Native browser scroll — zero Lenis/CSS conflict) ---------- */
  function scrollToTarget(selector) {
    const el = typeof selector === "string" ? $(selector) : selector;
    if (!el) return;
    if (selector === "#top" || el.id === "top") {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    el.focus({ preventScroll: true });
  }

  /* ---------- FULL-SCREEN CURTAIN MENU + FOCUS TRAP ---------- */
  const hdr = $("#hdr");
  const burger = $("#burger");
  const menu = $("#menu");
  let menuOpen = false;
  const inertCache = new Map();

  function setMenu(open) {
    if (!hdr || !burger || !menu || open === menuOpen) return;
    menuOpen = open;
      if (open) {
      menu.inert = false;
      const nav = menu.querySelector("nav");
      if (nav) nav.scrollTop = 0;
      Array.from(document.body.children).forEach((el) => {
        if (el === hdr || el === menu || el.tagName === "SCRIPT" || el.id === "toast") return;
        inertCache.set(el, el.inert);
        el.inert = true;
      });
    } else {
      inertCache.forEach((was, el) => (el.inert = was));
      inertCache.clear();
      menu.inert = true;
    }
    document.documentElement.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    if (open) menu.querySelector("a")?.focus({ preventScroll: true });
    else burger.focus({ preventScroll: true });
  }

  if (burger && menu) {
    burger.addEventListener("click", () => setMenu(!menuOpen));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    $$("a", hdr).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (modalOpen) closeModal();
        else if (menuOpen) setMenu(false);
        return;
      }
      if (!menuOpen || e.key !== "Tab") return;
      const focusable = [
        ...$$("a[href], button:not([disabled])", hdr),
        ...$$("a[href]", menu),
      ].filter((el) => el.getClientRects().length > 0);
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  window.addEventListener(
    "scroll",
    () => {
      if (hdr) hdr.classList.toggle("solid", window.scrollY > 44);
    },
    { passive: true }
  );

  /* ---------- SHARE ACTION ---------- */
  $$("[data-share-btn]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const shareData = {
        title: BUSINESS.name,
        text: `${BUSINESS.name} · 4.8★ (250 reviews) · ${BUSINESS.address}`,
        url: window.location.href,
      };
      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err?.name === "AbortError") return;
        }
      }
      try {
        await navigator.clipboard.writeText(`${shareData.text} — ${BUSINESS.mapsUrl}`);
        showToast("Listing link copied to clipboard");
      } catch {
        showToast("Copy address: " + BUSINESS.address);
      }
    });
  });

  /* ---------- 1. SCROLL-DRIVEN HERO & STRIKE-THROUGH ---------- */
  const seq = $("#seq");
  const heroMain = $("#heroMain");
  const heroFoam = $("#heroFoam");
  const htop = $("#htop");
  const hbot = $("#hbot");
  const stageTwo = $("#stageTwo");
  const hint = $("#hint");
  const fbar = $("#fbar");
  const fnum = $("#fnum");
  const stageCaption = $("#stageCaption");
  const ends = $(".ends");
  const dull = $("#dull");
  const lanes = $(".lanes");

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const inout = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let heroSmooth = 0;
  let endSmooth = 0;

  function scrollLoop() {
    const isDesktop = window.innerWidth > 760;
    if (seq && heroMain && heroFoam) {
      if (!isDesktop) {
        heroMain.style.transform = "translateY(2%)";
        heroFoam.style.opacity = "0";
      } else {
        const r = seq.getBoundingClientRect();
        const total = Math.max(1, r.height - window.innerHeight);
        const target = clamp(-r.top / total, 0, 1);
        heroSmooth += reduceMotion ? target - heroSmooth : (target - heroSmooth) * 0.22;
        if (Math.abs(target - heroSmooth) < 0.0005) heroSmooth = target;

        const scaleA = lerp(1.0, 1.09, heroSmooth);
        const scaleB = lerp(1.1, 1.02, heroSmooth);
        const foamOpacity = reduceMotion ? 0 : clamp((heroSmooth - 0.14) / 0.5, 0, 1);

        heroMain.style.transform = `translateY(4%) scale(${scaleA.toFixed(4)})`;
        heroFoam.style.transform = `scale(${scaleB.toFixed(4)})`;
        heroFoam.style.opacity = foamOpacity.toFixed(3);

        const textFade = clamp(heroSmooth / 0.28, 0, 1);
        if (htop && !reduceMotion) {
          htop.style.opacity = String(1 - textFade);
          htop.style.transform = `translateY(${(-textFade * 24).toFixed(1)}px)`;
          htop.style.visibility = textFade >= 0.98 ? "hidden" : "visible";
          htop.style.pointerEvents = textFade >= 0.6 ? "none" : "auto";
        }
        if (hbot && !reduceMotion) {
          hbot.style.opacity = String(1 - textFade);
          hbot.style.transform = `translateY(${(-textFade * 14).toFixed(1)}px)`;
          hbot.style.visibility = textFade >= 0.98 ? "hidden" : "visible";
          hbot.style.pointerEvents = textFade >= 0.6 ? "none" : "auto";
        }
        if (stageTwo) {
          const s2Op = reduceMotion ? 0 : clamp((heroSmooth - 0.22) / 0.3, 0, 1);
          stageTwo.style.opacity = s2Op.toFixed(3);
          stageTwo.style.transform = `translateY(${((1 - s2Op) * 18).toFixed(1)}px)`;
          stageTwo.style.visibility = s2Op <= 0.02 ? "hidden" : "visible";
          stageTwo.classList.toggle("is-active", s2Op > 0.35);
        }
        if (hint) hint.style.opacity = String(clamp(1 - heroSmooth / 0.14, 0, 1));
        if (fbar) fbar.style.transform = `scaleY(${heroSmooth.toFixed(3)})`;
        if (fnum) fnum.textContent = foamOpacity > 0.45 ? "02 / 02" : "01 / 02";
        if (stageCaption) {
          stageCaption.textContent = "Stage 01 · Obsidian Gloss Finish · TVS Tollgate, Trichy";
          stageCaption.style.opacity = foamOpacity > 0.35 ? "0" : "1";
        }
      }
    }

    if (ends && dull && lanes) {
      if (!isDesktop) {
        dull.style.setProperty("--strike", "1");
      } else {
        const r = ends.getBoundingClientRect();
        if (r.bottom > -window.innerHeight && r.top < window.innerHeight * 2) {
          const total = Math.max(1, r.height - window.innerHeight);
          const target = clamp(-r.top / total, 0, 1);
          endSmooth += reduceMotion ? target - endSmooth : (target - endSmooth) * 0.18;
          if (Math.abs(target - endSmooth) < 0.0005) endSmooth = target;
          dull.style.setProperty("--strike", inout(clamp((endSmooth - 0.1) / 0.55, 0, 1)));
          lanes.style.setProperty("--road", `${(endSmooth * 560).toFixed(1)}px`);
        }
      }
    }

    requestAnimationFrame(scrollLoop);
  }
  requestAnimationFrame(scrollLoop);

  /* ---------- 2. MULTI-SERVICE QUOTE BAG STATE ---------- */
  const selectedIds = new Set();
  const quoteBar = $("#quoteBar");
  const quoteBarCount = $("#quoteBarCount");
  const quoteBarNames = $("#quoteBarNames");
  const quoteBarGo = $("#quoteBarGo");
  const quoteBarClear = $("#quoteBarClear");
  const mobCount = $("#mobCount");
  const selectedSummary = $("#selectedSummary");

  function syncSelectionUI() {
    const picked = SERVICES.filter((s) => selectedIds.has(s.id));
    const count = picked.length;

    const isTa = window.ELITE_I18N?.getLang?.() === "ta";
    const uiTa = window.ELITE_I18N?.uiTa || {};
    $$("[data-add-svc]").forEach((btn) => {
      const id = btn.dataset.addSvc;
      const isOn = selectedIds.has(id);
      btn.setAttribute("aria-pressed", String(isOn));
      btn.innerHTML = isOn
        ? `<i class="fa-solid fa-check" aria-hidden="true"></i> ${isTa ? uiTa.added : "Added"}`
        : `<i class="fa-solid fa-plus" aria-hidden="true"></i> ${isTa ? uiTa.add : "Add"}`;
      btn.closest(".scard")?.classList.toggle("is-selected", isOn);
    });

    if (modalActiveSvc && modalAddBtn) {
      const isOn = selectedIds.has(modalActiveSvc.id);
      modalAddBtn.innerHTML = isOn
        ? '<i class="fa-solid fa-check" aria-hidden="true"></i> Added to Quote'
        : '<i class="fa-solid fa-plus" aria-hidden="true"></i> Add to Quote';
    }

    if (quoteBar) {
      quoteBar.classList.toggle("is-visible", count > 0);
    }
    if (quoteBarCount) {
      quoteBarCount.textContent =
        window.innerWidth <= 420
          ? `${count} item${count === 1 ? "" : "s"}`
          : `${count} ${count === 1 ? "service" : "services"} selected`;
    }
    if (quoteBarGo) {
      quoteBarGo.textContent = window.innerWidth <= 420 ? "Book →" : "Review & Book →";
    }
    if (quoteBarNames) {
      quoteBarNames.textContent = picked.map((p) => p.title).join(" + ");
    }
    if (mobCount) {
      mobCount.textContent = String(count);
      mobCount.classList.toggle("show", count > 0);
    }

    if (selectedSummary) {
      selectedSummary.classList.toggle("has-items", count > 0);
      selectedSummary.innerHTML = picked
        .map(
          (p) =>
            `<span class="sel-chip">${p.title} <button type="button" data-remove-svc="${p.id}" aria-label="Remove ${p.title}">×</button></span>`
        )
        .join("");
      $$("[data-remove-svc]", selectedSummary).forEach((b) =>
        b.addEventListener("click", () => {
          selectedIds.delete(b.dataset.removeSvc);
          syncSelectionUI();
        })
      );
    }

    if (count > 0 && $("#serviceInput")) {
      $("#serviceInput").value =
        count === 1 ? picked[0].selectValue : "Custom Multi-Service Combo";
    }
    syncWhatsAppPreviewLink();
  }

  function toggleService(id, silent = false) {
    const svc = SERVICES.find((s) => s.id === id);
    if (!svc) return;
    if (selectedIds.has(id)) {
      selectedIds.delete(id);
      if (!silent) showToast(`Removed ${svc.title}`);
    } else {
      selectedIds.add(id);
      if (!silent) showToast(`Added ${svc.title} to your booking`);
    }
    syncSelectionUI();
  }

  /* ---------- 3. UNIFIED FILTERABLE SERVICES HUB ---------- */
  const hubGrid = $("#hubGrid");
  const filterBtns = $$("[data-filter]");
  let activeFilter = "all";

  function renderHubCards() {
    if (!hubGrid) return;
    const isTa = window.ELITE_I18N?.getLang?.() === "ta";
    const svcTaMap = window.ELITE_I18N?.servicesTa || {};
    const uiTa = window.ELITE_I18N?.uiTa || {};

    hubGrid.innerHTML = SERVICES.map((s) => {
      const t = isTa && svcTaMap[s.id] ? svcTaMap[s.id] : null;
      const title = t ? t.title : s.title;
      const cat = t ? t.cat : s.categoryLabel;
      const badge = t ? t.badge : s.badge;
      const short = t ? t.short : s.short;
      const fullLabel = isTa ? uiTa.fullPage : "Full Page →";
      const isOn = selectedIds.has(s.id);
      const hidden = activeFilter !== "all" && s.category !== activeFilter;
      return `
      <article class="scard${isOn ? " is-selected" : ""}${hidden ? " is-hidden" : ""}" data-cat="${s.category}" data-svc-card="${s.id}">
        <a class="scard-media" href="${s.page}" aria-label="Open ${title}">
          <img src="${s.image}" alt="${s.alt}" loading="lazy">
          <span class="scard-badge${s.badgeHot ? " is-popular" : ""}">${badge}</span>
          <span class="scard-dur">${s.durShort}</span>
        </a>
        <div class="scard-body">
          <span class="scard-cat">${cat}</span>
          <h3 class="disp"><a href="${s.page}">${title}</a></h3>
          <p>${short}</p>
          <div class="scard-actions">
            <a class="btn-mini" href="${s.page}">${fullLabel}</a>
            <button type="button" class="btn-mini is-add" data-add-svc="${s.id}" aria-pressed="${isOn}">
              <i class="fa-solid ${isOn ? "fa-check" : "fa-plus"}" aria-hidden="true"></i> ${isOn ? (isTa ? uiTa.added : "Added") : (isTa ? uiTa.add : "Add")}
            </button>
          </div>
        </div>
      </article>`;
    }).join("");

    $$("[data-add-svc]", hubGrid).forEach((btn) =>
      btn.addEventListener("click", () => toggleService(btn.dataset.addSvc))
    );
  }
  renderHubCards();
  window.addEventListener("elite:lang-change", () => {
    renderHubCards();
    syncSelectionUI();
  });

  function applyFilter(cat) {
    activeFilter = cat;
    filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === cat)));
    $$(".scard", hubGrid || document).forEach((card) => {
      const show = cat === "all" || card.dataset.cat === cat;
      card.classList.toggle("is-hidden", !show);
    });
    if (window.ScrollTrigger) setTimeout(() => window.ScrollTrigger.refresh(), 120);
  }

  filterBtns.forEach((btn) => btn.addEventListener("click", () => applyFilter(btn.dataset.filter)));

  // Quick-access rail buttons jump directly to filter & #services (or dedicated services.html on compact mobile)
  $$("[data-jump-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (window.innerWidth <= 760) {
        window.location.href = "services.html";
        return;
      }
      applyFilter(btn.dataset.jumpFilter);
      scrollToTarget("#services");
    });
  });

  // Hero "Explore Services" routes to services.html on mobile where home page is intentionally compact
  document.querySelectorAll('a[href="#services"]').forEach((a) => {
    if (a.closest(".mob-bar")) return;
    a.addEventListener("click", (e) => {
      if (window.innerWidth <= 760) {
        e.preventDefault();
        window.location.href = "services.html";
      }
    });
  });

  if (quoteBarGo) {
    quoteBarGo.addEventListener("click", () => {
      scrollToTarget("#contact");
      setTimeout(() => $("#nameInput")?.focus({ preventScroll: true }), 650);
    });
  }
  if (quoteBarClear) {
    quoteBarClear.addEventListener("click", () => {
      selectedIds.clear();
      syncSelectionUI();
      showToast("Quote bag cleared");
    });
  }

  /* ---------- 4. SERVICE QUICK-VIEW MODAL / MOBILE BOTTOM SHEET ---------- */
  const modalBackdrop = $("#serviceModal");
  const modalClose = $("#modalClose");
  const modalImg = $("#modalImg");
  const modalCat = $("#modalCat");
  const modalTitle = $("#modalTitle");
  const modalDesc = $("#modalDesc");
  const modalTimeH = $("#modalTimeH");
  const modalTimeS = $("#modalTimeS");
  const modalTimeU = $("#modalTimeU");
  const modalList = $("#modalList");
  const modalAddBtn = $("#modalAddBtn");
  const modalBookBtn = $("#modalBookBtn");
  let modalOpen = false;
  let modalActiveSvc = null;
  let lastTriggerEl = null;

  function openModal(id) {
    const svc = SERVICES.find((s) => s.id === id);
    if (!svc || !modalBackdrop) return;
    lastTriggerEl = document.activeElement;
    modalActiveSvc = svc;
    modalOpen = true;

    if (modalImg) {
      modalImg.src = svc.image;
      modalImg.alt = svc.alt;
    }
    if (modalCat) modalCat.textContent = svc.categoryLabel;
    if (modalTitle) modalTitle.textContent = svc.title;
    if (modalDesc) modalDesc.textContent = svc.full;
    if (modalTimeH) modalTimeH.textContent = svc.times.hatchback;
    if (modalTimeS) modalTimeS.textContent = svc.times.sedan;
    if (modalTimeU) modalTimeU.textContent = svc.times.suv;
    if (modalList) {
      modalList.innerHTML = svc.includes
        .map((item) => `<li><i class="fa-solid fa-check" aria-hidden="true"></i><span>${item}</span></li>`)
        .join("");
    }
    const fpLink = $("#modalFullPageLink");
    if (fpLink && svc.page) fpLink.href = svc.page;
    syncSelectionUI();
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    modalClose?.focus({ preventScroll: true });
  }

  function closeModal() {
    if (!modalBackdrop || !modalOpen) return;
    modalOpen = false;
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus({ preventScroll: true });
    }
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  modalClose?.addEventListener("click", closeModal);
  modalAddBtn?.addEventListener("click", () => {
    if (modalActiveSvc) toggleService(modalActiveSvc.id);
  });
  modalBookBtn?.addEventListener("click", () => {
    if (!modalActiveSvc) return;
    if (!selectedIds.has(modalActiveSvc.id)) selectedIds.add(modalActiveSvc.id);
    syncSelectionUI();
    closeModal();
    scrollToTarget("#contact");
  });

  /* ---------- 5. INTERACTIVE BEFORE / AFTER COMPARISON SLIDER ---------- */
  const baRange = $("#baRange");
  const baAfter = $("#baAfter");
  const baHandle = $("#baHandle");
  const baBeforeImg = $("#baBeforeImg");
  const baAfterImg = $("#baAfterImg");
  const baBeforeLabel = $("#baBeforeLabel");
  const baAfterLabel = $("#baAfterLabel");
  const baPresets = $$("[data-ba-preset]");

  const BA_SCENES = {
    foam: {
      before: "assets/img/hero-foam.jpg",
      after: "assets/img/hero-main.jpg",
      beforeLabel: "Snow Foam Soak",
      afterLabel: "Restored Gloss",
    },
    polish: {
      before: "assets/img/svc-polish.jpg",
      after: "assets/img/statement-gloss.jpg",
      beforeLabel: "During Polishing",
      afterLabel: "Mirror Beading",
    },
    cabin: {
      before: "assets/img/svc-upholstery.jpg",
      after: "assets/img/svc-dashboard.jpg",
      beforeLabel: "Upholstery Extract",
      afterLabel: "Groomed Cabin",
    },
  };

  function setBaPosition(pct) {
    const p = clamp(Number(pct), 0, 100);
    if (baAfter) baAfter.style.clipPath = `inset(0 0 0 ${p}%)`;
    if (baHandle) baHandle.style.left = `${p}%`;
  }

  if (baRange) {
    baRange.addEventListener("input", () => setBaPosition(baRange.value));
    setBaPosition(baRange.value || 50);
  }

  baPresets.forEach((btn) => {
    btn.addEventListener("click", () => {
      const scene = BA_SCENES[btn.dataset.baPreset];
      if (!scene) return;
      baPresets.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      if (baBeforeImg) baBeforeImg.src = scene.before;
      if (baAfterImg) baAfterImg.src = scene.after;
      if (baBeforeLabel) baBeforeLabel.textContent = scene.beforeLabel;
      if (baAfterLabel) baAfterLabel.textContent = scene.afterLabel;
      if (baRange) baRange.value = "50";
      setBaPosition(50);
    });
  });

  /* ---------- 6. SWIPEABLE GALLERY CONTROLS ---------- */
  const galTrack = $("#galTrack");
  $("#galPrev")?.addEventListener("click", () => {
    galTrack?.scrollBy({ left: -Math.max(280, galTrack.clientWidth * 0.72), behavior: "smooth" });
  });
  $("#galNext")?.addEventListener("click", () => {
    galTrack?.scrollBy({ left: Math.max(280, galTrack.clientWidth * 0.72), behavior: "smooth" });
  });
  $$("[data-gal-open]").forEach((item) =>
    item.addEventListener("click", () => openModal(item.dataset.galOpen))
  );

  /* ---------- 7. COMPACT-TO-EXPANDABLE CARE PLANNER (ScrubaDub-inspired) ---------- */
  const planner = $("#carePlanner");
  const expandBtn = $("#expandPlanner");
  const compactFreq = $("#compactFreq");
  const compactFreqLabel = $("#compactFreqLabel");
  const compactVehicle = $("#compactVehicle");
  const compactFocus = $("#compactFocus");
  const compactRecTitle = $("#compactRecTitle");
  const compactRecMeta = $("#compactRecMeta");
  const plannerBookBtn = $("#plannerBookBtn");

  const fullRecTitle = $("#fullRecTitle");
  const fullRecCopy = $("#fullRecCopy");
  const fullChecklist = $("#fullChecklist");
  const fullDuration = $("#fullDuration");
  const fullCadence = $("#fullCadence");
  const fullBookBtn = $("#fullBookBtn");
  const fullWaBtn = $("#fullWaBtn");
  const vehicleBtns = $$("[data-plan-vehicle]");
  const focusBtns = $$("[data-plan-focus]");

  const planState = { vehicle: "sedan", focus: "upholstery", washesPerMonth: 2 };
  const DURATION_MAP = {
    wash: { hatchback: "40–50 min", sedan: "45–60 min", suv: "60–75 min" },
    upholstery: { hatchback: "2–2.5 hrs", sedan: "2.5–3 hrs", suv: "3–4 hrs" },
    full: { hatchback: "3.5–4 hrs", sedan: "4–5 hrs", suv: "5–6 hrs" },
  };
  const RECOMMENDATIONS = {
    wash: {
      title: "Heavy Foam Wash",
      ids: ["foam-wash"],
      select: "Heavy Foam Wash",
      summary: "Safe pH-neutral snow foam wash built for weekly Trichy dust and rain grime.",
      items: [
        "Thick snow foam pre-soak & wheel arch rinse",
        "Two-bucket microfiber hand wash",
        "Interior vacuum, mat clean & dash wipe",
        "Streak-free glass & satin tyre dressing",
      ],
    },
    upholstery: {
      title: "Interior & Upholstery Reset",
      ids: ["upholstery", "foam-wash"],
      select: "Upholstery Cleaning",
      summary: "Deep hot-water extraction and stain lifting tailored for fabric and leather cabins.",
      items: [
        "Full foam wash & exterior microfiber dry",
        "Deep upholstery extraction on all seats",
        "Carpet, floor mat & roof liner cleaning",
        "AC vent detailing & odour sanitization",
      ],
    },
    full: {
      title: "Complete Elite Groom",
      ids: ["foam-wash", "upholstery", "paint-polish", "engine-bay"],
      select: "Complete Grooming Package",
      summary: "Inside-and-out restoration combining foam wash, upholstery deep clean and paint gloss polish.",
      items: [
        "Heavy foam wash & alloy wheel deep clean",
        "Full upholstery & interior sanitization",
        "Paint rubbing & machine gloss polishing",
        "Dashboard conditioning, trim & engine bay tidy",
      ],
    },
  };

  const getVehicleLabel = (v) =>
    v === "suv" ? "SUV / MUV" : v === "hatchback" ? "Hatchback" : "Sedan";

  function renderPlanner() {
    if (!planner) return;
    const freq = planState.washesPerMonth;
    const rec = RECOMMENDATIONS[planState.focus];
    const dur = DURATION_MAP[planState.focus][planState.vehicle];
    const cadence =
      freq >= 4
        ? "Weekly rhythm · Ask about repeat care"
        : freq >= 2
        ? "Fortnightly foam wash keeps gloss high"
        : "Monthly wash + quarterly upholstery care";

    if (compactFreq) compactFreq.value = String(freq);
    if (compactFreqLabel) compactFreqLabel.textContent = `${freq} ${freq === 1 ? "visit" : "visits"} / month`;
    if (compactVehicle) compactVehicle.value = planState.vehicle;
    if (compactFocus) compactFocus.value = planState.focus;
    if (compactRecTitle) compactRecTitle.textContent = rec.title;
    if (compactRecMeta) compactRecMeta.textContent = `${getVehicleLabel(planState.vehicle)} · Est. ${dur}`;

    if (fullRecTitle) fullRecTitle.textContent = rec.title;
    if (fullRecCopy) fullRecCopy.textContent = rec.summary;
    if (fullDuration) fullDuration.textContent = `~${dur}`;
    if (fullCadence) fullCadence.textContent = cadence;
    if (fullChecklist) {
      fullChecklist.innerHTML = rec.items
        .map((i) => `<li><i class="fa-solid fa-check" aria-hidden="true"></i><span>${i}</span></li>`)
        .join("");
    }
    vehicleBtns.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.planVehicle === planState.vehicle))
    );
    focusBtns.forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.planFocus === planState.focus))
    );

    const waText = encodeURIComponent(
      `Hi ${BUSINESS.name}! I'd like a quote for ${rec.title} for my ${getVehicleLabel(
        planState.vehicle
      )} (planning ~${freq} visits/month).`
    );
    if (fullWaBtn) fullWaBtn.href = `https://wa.me/${BUSINESS.phoneRaw}?text=${waText}`;
  }

  function applyPlannerToBooking() {
    const rec = RECOMMENDATIONS[planState.focus];
    selectedIds.clear();
    rec.ids.forEach((id) => selectedIds.add(id));
    syncSelectionUI();
    if ($("#vehicleInput")) $("#vehicleInput").value = getVehicleLabel(planState.vehicle);
    if ($("#serviceInput")) $("#serviceInput").value = rec.select;
    scrollToTarget("#contact");
    setTimeout(() => $("#nameInput")?.focus({ preventScroll: true }), 650);
  }

  expandBtn?.addEventListener("click", () => {
    const open = planner.classList.toggle("is-open");
    expandBtn.setAttribute("aria-expanded", String(open));
    if (window.ScrollTrigger) setTimeout(() => window.ScrollTrigger.refresh(), 520);
  });
  compactFreq?.addEventListener("input", () => {
    planState.washesPerMonth = Number(compactFreq.value);
    renderPlanner();
  });
  compactVehicle?.addEventListener("change", () => {
    planState.vehicle = compactVehicle.value;
    renderPlanner();
  });
  compactFocus?.addEventListener("change", () => {
    planState.focus = compactFocus.value;
    renderPlanner();
  });
  vehicleBtns.forEach((b) =>
    b.addEventListener("click", () => {
      planState.vehicle = b.dataset.planVehicle;
      renderPlanner();
    })
  );
  focusBtns.forEach((b) =>
    b.addEventListener("click", () => {
      planState.focus = b.dataset.planFocus;
      renderPlanner();
    })
  );
  [plannerBookBtn, fullBookBtn].forEach((b) => b?.addEventListener("click", applyPlannerToBooking));
  renderPlanner();

  /* ---------- 8. PACKAGE TIER VEHICLE TOGGLE ---------- */
  const tierToggleBtns = $$("[data-tier-vehicle]");
  const tierDurations = $$("[data-dur-hatch]");

  tierToggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const veh = btn.dataset.tierVehicle;
      tierToggleBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      tierDurations.forEach((el) => {
        el.textContent =
          veh === "suv"
            ? el.dataset.durSuv
            : veh === "hatchback"
            ? el.dataset.durHatch
            : el.dataset.durSedan;
      });
      planState.vehicle = veh;
      renderPlanner();
    });
  });

  $$("[data-book-pkg]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pkg = btn.dataset.bookPkg;
      if (pkg === "Heavy Foam Wash") {
        selectedIds.clear();
        selectedIds.add("foam-wash");
      } else if (pkg === "Upholstery Cleaning") {
        selectedIds.clear();
        selectedIds.add("upholstery");
        selectedIds.add("foam-wash");
      } else {
        selectedIds.clear();
        ["foam-wash", "upholstery", "paint-polish", "engine-bay"].forEach((id) =>
          selectedIds.add(id)
        );
      }
      syncSelectionUI();
      if ($("#vehicleInput")) $("#vehicleInput").value = getVehicleLabel(planState.vehicle);
      if ($("#serviceInput")) $("#serviceInput").value = pkg;
      scrollToTarget("#contact");
      setTimeout(() => $("#nameInput")?.focus({ preventScroll: true }), 650);
    });
  });

  /* ---------- 9. BOOKING FORM VALIDATION + MULTI-SERVICE WHATSAPP HANDOFF ---------- */
  const form = $("#bookingForm");
  const formNote = $("#formNote");
  const waSubmitBtn = $("#waSubmitBtn");

  function setError(id, msg) {
    $(`#${id}`)?.classList.toggle("is-invalid", Boolean(msg));
    const err = $(`[data-error-for="${id}"]`);
    if (err) err.textContent = msg || "";
  }

  function validateForm() {
    const name = ($("#nameInput")?.value || "").trim();
    const phoneDigits = ($("#phoneInput")?.value || "").replace(/\D/g, "");
    let valid = true;
    if (name.length < 2) {
      setError("nameInput", "Enter your full name.");
      valid = false;
    } else setError("nameInput", "");

    if (phoneDigits.length < 10) {
      setError("phoneInput", "Enter a valid 10-digit mobile number.");
      valid = false;
    } else setError("phoneInput", "");

    const picked = SERVICES.filter((s) => selectedIds.has(s.id)).map((s) => s.title);
    return {
      valid,
      data: {
        name,
        phone: ($("#phoneInput")?.value || "").trim(),
        vehicle: $("#vehicleInput")?.value || "Sedan",
        car: ($("#carInput")?.value || "").trim() || "Not specified",
        service:
          picked.length > 0
            ? picked.join(", ")
            : $("#serviceInput")?.value || "Upholstery Cleaning",
        slot: $("#slotInput")?.value || "Morning (9 AM – 12 PM)",
      },
    };
  }

  function buildWaUrl(d) {
    const msg = [
      `Hi ${BUSINESS.name}, I'd like to book a slot:`,
      `• Name: ${d.name}`,
      `• Phone: ${d.phone}`,
      `• Vehicle: ${d.vehicle} (${d.car})`,
      `• Services: ${d.service}`,
      `• Preferred Time: ${d.slot}`,
    ].join("\n");
    return `https://wa.me/${BUSINESS.phoneRaw}?text=${encodeURIComponent(msg)}`;
  }

  function syncWhatsAppPreviewLink() {
    if (!waSubmitBtn) return;
    const picked = SERVICES.filter((s) => selectedIds.has(s.id)).map((s) => s.title);
    const serviceText =
      picked.length > 0
        ? picked.join(", ")
        : $("#serviceInput")?.value || "Upholstery Cleaning";
    const name = ($("#nameInput")?.value || "").trim() || "Customer";
    const phone = ($("#phoneInput")?.value || "").trim() || "Will share";
    const vehicle = $("#vehicleInput")?.value || "Sedan";
    const car = ($("#carInput")?.value || "").trim() || "Not specified";
    const slot = $("#slotInput")?.value || "Morning (9 AM – 12 PM)";
    waSubmitBtn.href = buildWaUrl({ name, phone, vehicle, car, service: serviceText, slot });
  }

  syncWhatsAppPreviewLink();

  if (form) {
    ["nameInput", "phoneInput", "carInput"].forEach((id) =>
      $(`#${id}`)?.addEventListener("input", () => {
        if (id === "nameInput" || id === "phoneInput") setError(id, "");
        syncWhatsAppPreviewLink();
      })
    );
    ["vehicleInput", "serviceInput", "slotInput"].forEach((id) =>
      $(`#${id}`)?.addEventListener("change", syncWhatsAppPreviewLink)
    );

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const { valid, data } = validateForm();
      if (!valid) {
        if (formNote) {
          formNote.textContent = "Please check the highlighted fields above.";
          formNote.classList.add("is-error");
        }
        return;
      }
      if (formNote) {
        formNote.classList.remove("is-error");
        formNote.textContent = `Request ready for ${data.name} (${data.service} · ${data.slot}). Tap "Send via WhatsApp" to confirm instantly, or call ${BUSINESS.phoneDisplay}.`;
      }
      if (waSubmitBtn) {
        waSubmitBtn.href = buildWaUrl(data);
        waSubmitBtn.focus();
      }
      showToast("Booking details prepared — confirm via WhatsApp or call");
    });

    waSubmitBtn?.addEventListener("click", (e) => {
      const { valid, data } = validateForm();
      if (!valid) {
        e.preventDefault();
        if (formNote) {
          formNote.textContent = "Enter your name and phone number before opening WhatsApp.";
          formNote.classList.add("is-error");
        }
        return;
      }
      waSubmitBtn.href = buildWaUrl(data);
    });
  }

  /* ---------- 10. NATIVE SMOOTH ANCHORS + GSAP PARALLAX ---------- */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const target = $(id);
      if (target) {
        e.preventDefault();
        scrollToTarget(target);
      }
    });
  });

  if (reduceMotion || !window.gsap || !window.ScrollTrigger) return;
  window.gsap.registerPlugin(window.ScrollTrigger);

  $$("main .ph img").forEach((img) => {
    if (img.closest(".gal-item") || img.closest(".cards")) return;
    const sp = parseFloat(img.dataset.speed || "10");
    window.gsap.fromTo(
      img,
      { yPercent: -sp / 2 },
      {
        yPercent: sp / 2,
        ease: "none",
        scrollTrigger: {
          trigger: img.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });

  $$(".nums b").forEach((b) => {
    const m = b.textContent.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!m) return;
    const target = parseFloat(m[1]);
    const suffix = m[2];
    const decimals = m[1].includes(".") ? 1 : 0;
    const state = { v: 0 };
    window.gsap.to(state, {
      v: target,
      duration: 1.4,
      ease: "power2.out",
      scrollTrigger: { trigger: b, start: "top 90%", once: true },
      onUpdate: () => {
        b.textContent = state.v.toFixed(decimals) + suffix;
      },
    });
  });

  // Floating Pill Dock — active section highlight as you scroll or click
  const dockLinks = $$("[data-dock-link]");
  if (dockLinks.length) {
    const setActiveDock = (id) => {
      dockLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.dockLink === id));
    };
    dockLinks.forEach((a) =>
      a.addEventListener("click", () => setActiveDock(a.dataset.dockLink))
    );
    const sectionIds = ["top", "services", "packages", "gallery", "contact"];
    const observed = sectionIds.map((id) => $(`#${id}`)).filter(Boolean);
    if ("IntersectionObserver" in window && observed.length) {
      const dockObserver = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target?.id) {
            setActiveDock(visible[0].target.id);
          }
        },
        { rootMargin: "-25% 0px -45% 0px", threshold: [0.05, 0.25, 0.5] }
      );
      observed.forEach((sec) => dockObserver.observe(sec));
    }
  }

  // Approach section now uses a rock-solid responsive 3-column grid (zero pin-spacer overlap on #hash jumps).
})();
