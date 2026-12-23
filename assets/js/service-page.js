/* Elite Car Wash & Grooming — Shared Script for Dedicated Service Pages */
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

  const $ = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => Array.from(ctx.querySelectorAll(s));

  const toastEl = $("#toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
  }

  /* Live IST business status */
  function updateOpenStatus() {
    const pills = $$("[data-open-status]");
    if (!pills.length) return;
    const parts = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t)?.value || "";
    const day = get("weekday");
    const mins = (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10);
    let label = "Open · Closes 8 PM";
    if (day === "Sun") label = "Closed Sun · Opens 9 AM Mon";
    else if (mins < 540) label = "Closed · Opens 9 AM";
    else if (mins >= 1200) label = `Closed · Opens 9 AM ${day === "Sat" ? "Mon" : "Tomorrow"}`;
    else if (1200 - mins <= 60) label = "Closes soon · 8 PM";
    pills.forEach((p) => {
      const txt = p.querySelector("[data-status-text]");
      if (txt) txt.textContent = label;
    });
  }
  updateOpenStatus();

  /* Curtain menu */
  const burger = $("#burger");
  const menu = $("#menu");
  let menuOpen = false;
  function setMenu(open) {
    if (!burger || !menu || open === menuOpen) return;
    menuOpen = open;
    menu.inert = !open;
    document.documentElement.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    if (open) menu.querySelector("a")?.focus({ preventScroll: true });
    else burger.focus({ preventScroll: true });
  }
  burger?.addEventListener("click", () => setMenu(!menuOpen));
  $$("a", menu || document).forEach((a) => {
    if (menu?.contains(a)) a.addEventListener("click", () => setMenu(false));
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuOpen) setMenu(false);
  });

  /* Share */
  $$("[data-share-btn]").forEach((btn) =>
    btn.addEventListener("click", async () => {
      const title = document.title;
      if (navigator.share) {
        try {
          await navigator.share({ title, url: window.location.href });
          return;
        } catch (err) {
          if (err?.name === "AbortError") return;
        }
      }
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Page link copied");
      } catch {
        showToast(BUSINESS.address);
      }
    })
  );

  /* Service Booking Form + live WhatsApp sync */
  const form = $("#serviceBookingForm");
  const note = $("#spFormNote");
  const waBtn = $("#spWaBtn");
  const serviceName = document.body.dataset.serviceName || "Car Care Service";

  function buildWa(d) {
    const msg = [
      `Hi ${BUSINESS.name}, I'd like to book: ${serviceName}`,
      `• Name: ${d.name}`,
      `• Phone: ${d.phone}`,
      `• Vehicle: ${d.vehicle} (${d.car})`,
      `• Preferred Slot: ${d.slot}`,
    ].join("\n");
    return `https://wa.me/${BUSINESS.phoneRaw}?text=${encodeURIComponent(msg)}`;
  }

  function syncWa() {
    if (!waBtn) return;
    waBtn.href = buildWa({
      name: ($("#spName")?.value || "").trim() || "Customer",
      phone: ($("#spPhone")?.value || "").trim() || "Will share",
      vehicle: $("#spVehicle")?.value || "Sedan",
      car: ($("#spCar")?.value || "").trim() || "Not specified",
      slot: $("#spSlot")?.value || "Morning (9 AM – 12 PM)",
    });
  }
  syncWa();

  if (form) {
    ["spName", "spPhone", "spCar"].forEach((id) => $(`#${id}`)?.addEventListener("input", syncWa));
    ["spVehicle", "spSlot"].forEach((id) => $(`#${id}`)?.addEventListener("change", syncWa));
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = ($("#spName")?.value || "").trim();
      const phone = ($("#spPhone")?.value || "").replace(/\D/g, "");
      if (name.length < 2 || phone.length < 10) {
        if (note) {
          note.textContent = "Please enter your name and a valid 10-digit mobile number.";
          note.classList.add("is-error");
        }
        return;
      }
      syncWa();
      if (note) {
        note.classList.remove("is-error");
        note.textContent = `Ready! Tap "Send via WhatsApp" to confirm ${serviceName} for ${name}, or call ${BUSINESS.phoneDisplay}.`;
      }
      waBtn?.focus();
      showToast("Booking request ready for WhatsApp");
    });
  }
})();
