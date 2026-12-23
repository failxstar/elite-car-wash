/* Elite Carwash & Grooming — Bilingual English / Tamil (EN | தமிழ்) Toggle System */
(() => {
  "use strict";

  const KEY = "elite-lang";
  let lang = "en";
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "ta" || saved === "en") lang = saved;
  } catch {
    lang = "en";
  }

  /* Dictionary keyed by [data-i18n="key"] (text) and [data-i18n-html="key"] (rich HTML) */
  const TA = {
    // Header & Nav
    "hdr.book": "பதிவு",
    "hdr.bookExtra": "செய்க",
    "hdr.menu": "பட்டியல்",
    "hdr.sub": "கார் வாஷ் & க்ரூமிங்",

    "nav.hub": "சேவை மையம்",
    "nav.upholstery": "சீட் சுத்தம்",
    "nav.foam": "ஃபோம் வாஷ்",
    "nav.polish": "பெயிண்ட் பாலிஷ்",
    "nav.preowned": "பழைய கார்கள்",
    "nav.planner": "பராமரிப்பு திட்டம்",
    "nav.compare": "முன் / பின்",
    "nav.book": "ஸ்லாட் பதிவு",
    "nav.home": "முகப்பு",
    "nav.allServices": "அனைத்து 9 சேவைகள்",

    // Hero Stage 01
    "hero.reviews": "4.8 · 250 கூகுள் மதிப்புரைகள்",
    "hero.h1": "ஒவ்வொரு கழுவும்.<br>புதிய பளபளப்பு.",
    "hero.sub": "சீட் & அப்ஹோல்ஸ்டரி சுத்தம் · ஹெவி ஃபோம் வாஷ் · க்ரூமிங் · 12/B NMK காலனி, TVS டோல்கேட், திருச்சி",
    "hero.ctaExplore": "சேவைகளை பார்க்க",
    "hero.ctaBook": "ஸ்லாட் பதிவு",
    "hero.ctaShare": "பகிர்க",
    "hero.scroll": "கீழே செல்க",

    // Hero Stage 02 (Snow Foam Showcase)
    "s2.pill": "நிலை 02 · ஹெவி pH-நியூட்ரல் ஸ்நோ ஃபோம்",
    "s2.title": "அடர்த்தியான நுரை.<br>கீறல் இல்லாத சுத்தம்.",
    "s2.desc": "திருச்சியின் தூசி மற்றும் மழை சேற்றை பெயிண்டில் கை படாமலேயே மென்மையாக நீக்கும் pH-நியூட்ரல் ஸ்நோ ஃபோம்.",
    "s2.chip1Title": "pH-நியூட்ரல் ஃபோம்",
    "s2.chip1Sub": "பெயிண்ட் & செராமிக் பாதுகாப்பு",
    "s2.chip2Title": "2-பக்கெட் மைக்ரோஃபைபர்",
    "s2.chip2Sub": "கீறல் இல்லாத கை சுத்தம்",
    "s2.chip3Title": "சீட் & உள்புற சிறப்பு",
    "s2.chip3Sub": "கறை & துர்நாற்றம் நீக்கம்",
    "s2.ctaWa": "வாட்ஸ்அப் விலை",
    "s2.pin1": "ஸ்நோ ஃபோம் அடுக்கு",
    "s2.pin2": "அலாய் & டயர் பராமரிப்பு",

    // Quick-Access Rail
    "rail.label": "விரைவு தேர்வு",
    "rail.interior": "சீட் & உள்புறம்",
    "rail.wash": "ஃபோம் வாஷ்",
    "rail.paint": "பெயிண்ட் & பாலிஷ்",
    "rail.wheels": "வீல் & இன்ஜின்",
    "rail.preowned": "பழைய கார்கள்",
    "rail.compare": "முன் / பின்",
    "rail.packages": "பேக்கேஜ்கள்",
    "rail.directions": "வழிகாட்டி",

    // Services Hub
    "hub.kicker": "விவரங்களை பார்க்கவும் அல்லது காம்போ உருவாக்கவும்",
    "hub.title": "அனைத்து <span class='acc'>சேவைகள்</span>",
    "hub.lead": "ஒரு சேவையை தேர்ந்தெடுக்கவும் அல்லது பல சேவைகளை <strong>+ சேர்</strong> செய்து வாட்ஸ்அப் வழியாக ஒரே நேரத்தில் விலை கேட்கவும்.",
    "hub.fAll": "அனைத்து சேவைகள்",
    "hub.fInterior": "உள்புறம் & சீட்",
    "hub.fWash": "வாஷ்",
    "hub.fPaint": "பெயிண்ட் & பாலிஷ்",
    "hub.fWheels": "வீல் & இன்ஜின்",
    "hub.fPreowned": "பழைய கார்கள்",
    "hub.hint": "உங்கள் காருக்கு என்ன தேவை என தெரியவில்லையா? கீழே உள்ள பராமரிப்பு திட்டத்தை முயற்சிக்கவும்.",
    "hub.hintLink": "திட்டத்தை திறக்க →",

    // Care Planner
    "plan.label": "உங்கள் கார் பராமரிப்பு முறை",
    "plan.rec": "எலைட் பரிந்துரை",
    "plan.btn": "சேர்த்து பதிவு",
    "plan.step1": "உங்கள் வாகனத்தை தேர்ந்தெடுக்கவும்",
    "plan.step2": "இன்றைய முக்கிய தேவை என்ன?",
    "plan.note": "வாகனத்தின் அளவு மற்றும் உள்புற நிலையைப் பொறுத்து விலை மாறும். வரும் முன் வாட்ஸ்அப்பில் விலை அறிந்துகொள்ளலாம்.",
    "plan.tailored": "உங்களுக்கான சிறப்பு தேர்வு",
    "plan.estTime": "மதிப்பிடப்பட்ட நேரம்",
    "plan.rhythm": "பராமரிப்பு இடைவெளி",
    "plan.reserve": "ஸ்லாட் பதிவு",
    "plan.wa": "வாட்ஸ்அப் விலை",

    // Before / After
    "ba.kicker": "மாற்றத்தை இழுத்து பாருங்கள்",
    "ba.title": "மாற்றத்தை <span class='acc'>பாருங்கள்</span>",
    "ba.desc": "ஸ்நோ ஃபோம் வாஷ், சீட் சுத்தம் மற்றும் மெஷின் பாலிஷ் உங்கள் காரை எவ்வாறு புதிதாக்குகிறது என்பதை இங்கே ஒப்பிட்டு பாருங்கள்.",
    "ba.pFoam": "ஃபோம் → பளபளப்பு",
    "ba.pPolish": "பாலிஷ் → பீடிங்",
    "ba.pCabin": "சீட் → கேபின்",

    // Marquee & Approach
    "marq.kicker": "தினசரி கார்கள் முதல் லக்ஷுரி கார்கள் வரை",
    "marq.title": "எல்லா <span class='acc'>காருக்கும்</span> எங்கள் கவனம்",
    "app.title": "ஃபோம்<br>ஆழமான சுத்தம்<br><span class='acc'>க்ரூமிங்</span>",
    "app.kicker": "ஒவ்வொரு முழு சேவையிலும் மூன்று நிலைகள்",
    "app.s1Title": "ஃபோம் வாஷ்",
    "app.s1Desc": "திருச்சியின் தூசி மற்றும் அழுக்கை மென்மையான pH-நியூட்ரல் ஸ்நோ ஃபோம் மூலம் பெயிண்டிற்கு சேதம் இல்லாமல் நீக்குகிறோம்.",
    "app.s2Title": "ஆழமான சுத்தம்",
    "app.s2Desc": "ஹாட்-வாட்டர் எக்ஸ்ட்ராக்ஷன் மூலம் சீட், தரை விரிப்பு, மேட் மற்றும் ரூஃப் லைனரில் உள்ள கறைகளை நீக்குகிறோம்.",
    "app.s3Title": "பாலிஷ் & க்ரூமிங்",
    "app.s3Desc": "பெயிண்ட் பாலிஷ் மூலம் கண்ணாடி போன்ற பளபளப்பும், டேஷ்போர்டு, கிளாஸ் மற்றும் டயர்களுக்கு சிறந்த ஃபினிஷும் அளிக்கிறோம்.",
    "app.cta1": "ஃபோம் வாஷ் பதிவு",
    "app.cta2": "சீட் சுத்தம் பதிவு",
    "app.cta3": "முழு க்ரூமிங் பதிவு",

    // Stats
    "num.rating": "திருச்சி கூகுள் மதிப்புரை",
    "num.reviews": "வாடிக்கையாளர் மதிப்புரைகள்",
    "num.hours": "திறந்திருக்கும் நேரம் 9 AM – 8 PM",
    "num.pages": "சிறப்பு சேவை பக்கங்கள்",

    // Difference & Benefits
    "diff.kicker": "TVS டோல்கேட் பகுதியில் ஏன் எலைட்?",
    "diff.title": "எலைட் <span class='acc'>சிறப்பம்சம்</span>",
    "diff.c1t": "சீட் & அப்ஹோல்ஸ்டரி நிபுணர்கள்",
    "diff.c1d": "துணி மற்றும் லெதர் சீட்களில் உள்ள பழைய கறை, துர்நாற்றம் மற்றும் தூசியை ஆழமாக நீக்குகிறோம்.",
    "diff.c2t": "நீர் சேமிப்பு & பெயிண்ட் பாதுகாப்பு",
    "diff.c2d": "பாதுகாப்பான pH-நியூட்ரல் ஃபோம் மற்றும் சுத்தமான மைக்ரோஃபைபர் துணிகளை பயன்படுத்துகிறோம்.",
    "diff.c3t": "திருப்தி உத்தரவாதம்",
    "diff.c3d": "ஒப்படைப்பதற்கு முன் உங்களுடன் சேர்ந்து முழுமையாக சரிபார்த்த பிறகே வாகனம் வழங்கப்படும்.",
    "diff.c4t": "எளிதான திருச்சி இருப்பிடம்",
    "diff.c4d": "NMK காலனி, TVS டோல்கேட் மற்றும் சர்க்யூட் ஹவுஸ் சாலை அருகில் எளிதாக வரலாம்.",

    "ben.kicker": "உங்கள் வாகனத்திற்கு நீண்டகால பாதுகாப்பு",
    "ben.title": "நீண்டகால <span class='acc'>பாதுகாப்பு</span>",
    "ben.b1t": "கண்ணாடி பளபளப்பு",
    "ben.b1d": "மங்கலான கறைகள் மற்றும் கீறல்கள் நீங்கிய தெளிவான பெயிண்ட் ஒளி.",
    "ben.b2t": "புத்துணர்ச்சியான கேபின்",
    "ben.b2d": "கறை இல்லாத சீட்கள், சுத்தமான AC வென்ட்கள் மற்றும் துர்நாற்றம் நீக்கம்.",
    "ben.b3t": "UV பாதுகாப்பு",
    "ben.b3d": "வெயிலால் டேஷ்போர்டு வெடிப்பதையும் மங்குவதையும் தடுக்கிறது.",
    "ben.b4t": "எளிதான பராமரிப்பு",
    "ben.b4d": "மழைத் துளிகள் மற்றும் தூசி எளிதாக வழிய உதவும் சீலண்ட் அடுக்கு.",
    "ben.b5t": "நல்ல மறுவிற்பனை மதிப்பு",
    "ben.b5d": "சுத்தமான உள்புறம் மற்றும் பெயிண்ட் அதிக விலை கிடைக்க உதவுகிறது.",

    // Gallery, Grime & Visit
    "gal.kicker": "ஃபினிஷ்களை பார்க்க இடது/வலது தள்ளவும்",
    "gal.title": "ஸ்டுடியோ <span class='acc'>ஃபினிஷ்கள்</span>",
    "ends.word": "அழுக்கு",
    "ends.fin": "இங்கே <span class='acc'>முடிகிறது</span>",
    "ends.desc": "புதிய பெயிண்ட் ஒளி, கறை இல்லாத சீட்கள் மற்றும் திருச்சியின் ஒவ்வொரு பயணத்தையும் இனிமையாக்கும் சுத்தமான கேபின்.",
    "card1.lbl": "வாஷ் & க்ரூமிங் திட்டங்கள்",
    "card1.title": "பேக்கேஜ்களை ஒப்பிடுக",
    "card1.desc": "விரைவு ஃபோம் வாஷ் முதல் முழு உள்புறம் மற்றும் பாலிஷ் சேவைகள் வரை உங்கள் காருக்கு ஏற்றதை தேர்ந்தெடுக்கவும்.",
    "card1.go": "பேக்கேஜ்களை பார்க்க",
    "card2.lbl": "TVS டோல்கேட் · திருச்சி 620020",
    "card2.title": "கூகுள் மேப்பில் வழி",
    "card2.desc": "12/B NMK காலனி, சர்க்யூட் ஹவுஸ் சாலை, சங்கிலியாண்டபுரம் — TVS டோல்கேட் அருகில்.",
    "card2.go": "வழிகாட்டி திறக்க",

    // Band
    "fr.kicker": "எளிதான உள்ளூர் முன்பதிவு",
    "fr.title": "வாருங்கள்.<br>பளபளப்புடன்<br><span style='color:var(--accent-text);'>செல்லுங்கள்.</span>",
    "fr.desc": "நேரம் வீணாகாமல் இருக்க வரும் முன் அழைக்கவும், வாட்ஸ்அப்பில் மெசேஜ் செய்யவும் அல்லது ஆன்லைனில் பதிவு செய்யவும்.",
    "fr.call": "அழைக்க",
    "fr.wa": "வாட்ஸ்அப்",
    "fr.dir": "வழிகாட்டி",
    "fr.book": "ஆன்லைன் பதிவு",
    "fr.s1t": "பதிவு அல்லது நேரடி வருகை",
    "fr.s1d": "+91 86086 65966 அழைக்கவும் அல்லது காலை 9 முதல் இரவு 8 மணிக்குள் நேரடியாக வாருங்கள்.",
    "fr.s2t": "விரைவு பரிசோதனை",
    "fr.s2d": "பெயிண்ட் நிலை மற்றும் சீட் கறைகளை உங்களுடன் சேர்ந்து முன்கூட்டியே சரிபார்க்கிறோம்.",
    "fr.s3t": "வாஷ் & க்ரூமிங்",
    "fr.s3d": "பயிற்சி பெற்ற குழுவினர் ஃபோம் வாஷ், சீட் சுத்தம் மற்றும் பாலிஷ் பணிகளை மேற்கொள்கின்றனர்.",
    "fr.s4t": "இறுதி சரிபார்ப்பு",
    "fr.s4d": "ஒவ்வொரு பகுதியையும் உங்களுடன் சரிபார்த்த பிறகே வாகனம் ஒப்படைக்கப்படுகிறது.",

    // Packages
    "pkg.kicker": "தெளிவான பணி விவரம் · உங்கள் காருக்கு விலை கேட்கவும்",
    "pkg.title": "பராமரிப்பு <span class='acc'>பேக்கேஜ்கள்</span>",
    "pkg.desc": "உங்கள் வாகன வகையை தேர்ந்தெடுத்து மூன்று முக்கிய சேவைகளின் நேர மதிப்பீட்டை பாருங்கள்.",
    "pkg.p1t": "ஹெவி ஃபோம் வாஷ்",
    "pkg.p2t": "சீட் & உள்புற சுத்தம்",
    "pkg.p3t": "முழு க்ரூமிங்",
    "pkg.estTime": "மதிப்பிடப்பட்ட நேரம்",
    "pkg.btn1": "விலை கேட்க",
    "pkg.btn2": "சீட் சுத்தம் பதிவு",
    "pkg.btn3": "முழு க்ரூமிங் பதிவு",

    // Reviews & FAQ
    "rev.kicker": "உள்ளூர் வாடிக்கையாளர் நம்பிக்கை",
    "rev.title": "திருச்சியில் <span class='acc'>4.8</span> மதிப்பீடு",
    "rev.based": "250 கூகுள் மதிப்புரைகள் அடிப்படையில்",
    "rev.all": "250 கூகுள் மதிப்புரைகளை பார்க்க",
    "faq.kicker": "வரும் முன் விரைவான பதில்கள்",
    "faq.title": "அடிக்கடி கேட்கும் <span class='acc'>கேள்விகள்</span>",
    "faq.desc": "வாஷ், சீட் சுத்தம் மற்றும் க்ரூமிங் குறித்து திருச்சி வாடிக்கையாளர்கள் கேட்கும் கேள்விகள்.",
    "faq.wa": "வாட்ஸ்அப்பில் கேட்க",

    // Booking Form & Footer
    "book.pre": "சுத்தமான பயணத்திற்கு தயாரா?",
    "book.title": "எலைட்<br><span class='acc'>பதிவு</span>",
    "form.name": "பெயர்",
    "form.phone": "தொலைபேசி எண்",
    "form.vehicle": "வாகன வகை",
    "form.car": "கார் மாடல்",
    "form.service": "தேவையான சேவை",
    "form.slot": "விருப்ப நேரம்",
    "form.prepare": "பதிவை தயார் செய்க",
    "form.sendWa": "வாட்ஸ்அப்பில் அனுப்புக",

    "ft.about": "250 கூகுள் மதிப்புரைகளில் 4.8★. திருச்சியில் சீட் சுத்தம், ஹெவி ஃபோம் வாஷ் மற்றும் முழு கார் க்ரூமிங்.",
    "ft.hServices": "சேவைகள்",
    "ft.hExplore": "பார்க்க",
    "ft.hQuick": "விரைவு இணைப்புகள்",
    "ft.top": "மேலே ↑",

    // Mobile Bottom Bar & Floating Pill Dock
    "mob.services": "சேவைகள்",
    "mob.call": "அழைக்க",
    "mob.wa": "வாட்ஸ்அப்",
    "mob.book": "பதிவு",
    "dock.home": "முகப்பு",
    "dock.services": "சேவைகள்",
    "dock.package": "பேக்கேஜ்",
    "dock.gallery": "கேலரி",
    "dock.contact": "தொடர்பு",

    "svc.upholstery-cleaning": "சீட் & அப்ஹோல்ஸ்டரி சுத்தம்",
    "svc.heavy-foam-wash": "ஹெவி ஃபோம் வாஷ்",
    "svc.full-interior-groom": "முழு உள்புற க்ரூமிங்",
    "svc.paint-rubbing-polishing": "பெயிண்ட் ரப்பிங் & பாலிஷ்",
    "svc.dashboard-trim-glass": "டேஷ்போர்டு, டிரிம் & கிளாஸ்",
    "svc.wheels-tyre-detailing": "வீல் & டயர் டீடெய்லிங்",
    "svc.engine-bay-steam-clean": "இன்ஜின் பே ஸ்டீம் கிளீன்",
    "svc.gloss-seal-protection": "க்ளாஸ் சீல் & பாதுகாப்பு",
    "svc.pre-owned-cars": "பழைய கார்கள் & தயாரிப்பு",
    // Dedicated Service Pages
    "sp.home": "முகப்பு",
    "sp.services": "சேவைகள்",
    "sp.bookBtn": "இந்த சேவையை பதிவு",
    "sp.waQuote": "வாட்ஸ்அப் விலை",
    "sp.share": "பகிர்க",
    "sp.howKicker": "படிப்படியான செயல்முறை",
    "sp.howTitle": "நாங்கள் <span class='acc'>செய்யும் விதம்</span>",
    "sp.incKicker": "முழு வெளிப்படையான விவரம்",
    "sp.incTitle": "இதில் <span class='acc'>உள்ளடக்கங்கள்</span>",
    "sp.pairKicker": "பிரபலமான இணைப்புகள்",
    "sp.pairTitle": "இதனுடன் இணைந்து",
    "sp.buildCombo": "காம்போ உருவாக்க →",
    "sp.faqKicker": "சேவை கேள்விகள்",
    "sp.faqTitle": "விரைவான <span class='acc'>பதில்கள்</span>",
    "sp.otherKicker": "எலைட்டில் மேலும்",
    "sp.otherTitle": "மற்ற <span class='acc'>சேவைகள்</span>",
    "sp.allBtn": "அனைத்து 9 சேவைகள் →",
  };

  /* Dynamic JS strings for main.js (services cards, quotes, planner) */
  window.ELITE_I18N = {
    getLang: () => lang,
    servicesTa: {
      upholstery: {
        title: "சீட் & அப்ஹோல்ஸ்டரி சுத்தம்",
        cat: "உள்புறம் & சீட்",
        badge: "அதிகம் விரும்பப்படுவது",
        short: "துணி மற்றும் லெதர் சீட்களில் உள்ள கறை, வியர்வை மற்றும் தூசியை ஹாட்-வாட்டர் எக்ஸ்ட்ராக்ஷன் மூலம் நீக்குகிறோம்.",
      },
      "foam-wash": {
        title: "ஹெவி ஃபோம் வாஷ்",
        cat: "வாஷ் & புத்துணர்ச்சி",
        badge: "விரைவு சேவை",
        short: "திருச்சியின் தூசி மற்றும் சேற்றை மென்மையாக நீக்கும் pH-நியூட்ரல் ஸ்நோ ஃபோம் மற்றும் மைக்ரோஃபைபர் கை சுத்தம்.",
      },
      "interior-deep": {
        title: "முழு உள்புற க்ரூமிங்",
        cat: "உள்புறம் & சீட்",
        badge: "ஆழமான சுத்தம்",
        short: "ரூஃப் லைனர், தரை விரிப்பு, மேட், டோர் பேட், AC வென்ட் மற்றும் முழு கேபின் சானிடைசேஷன்.",
      },
      "paint-polish": {
        title: "பெயிண்ட் ரப்பிங் & பாலிஷ்",
        cat: "பெயிண்ட் & பளபளப்பு",
        badge: "கண்ணாடி பளபளப்பு",
        short: "மெஷின் பாலிஷ் மூலம் லேசான கீறல்கள், நீர் கறைகள் மற்றும் மங்கலை நீக்கி ஆழமான பளபளப்பை தருகிறோம்.",
      },
      "dashboard-glass": {
        title: "டேஷ்போர்டு, டிரிம் & கிளாஸ்",
        cat: "உள்புறம் & சீட்",
        badge: "UV பாதுகாப்பு",
        short: "பிசுபிசுப்பு இல்லாத மேட் UV பாதுகாப்பு மற்றும் தெளிவான இரவு ஓட்டுநர் பார்வைக்கான கிளாஸ் பாலிஷ்.",
      },
      "wheels-tyres": {
        title: "வீல் & டயர் டீடெய்லிங்",
        cat: "வீல் & இன்ஜின்",
        badge: "கூடுதல் தேர்வு",
        short: "அலாய் ஸ்போக்குகளில் உள்ள பிரேக் தூசி நீக்கம் மற்றும் சாடின் டயர் டிரெஸ்ஸிங்.",
      },
      "engine-bay": {
        title: "இன்ஜின் பே ஸ்டீம் கிளீன்",
        cat: "வீல் & இன்ஜின்",
        badge: "ஸ்டீம் பாதுகாப்பு",
        short: "மின்சார பாகங்களை பாதுகாத்து குறைந்த ஈரப்பத ஸ்டீம் மூலம் இன்ஜின் பே சுத்தம் செய்தல்.",
      },
      "gloss-finish": {
        title: "க்ளாஸ் சீல் & பாதுகாப்பு",
        cat: "பெயிண்ட் & பளபளப்பு",
        badge: "பாதுகாப்பு",
        short: "மழைத் துளிகளை வடியவைக்கும் ஹைட்ரோபோபிக் சீலண்ட் மற்றும் நீண்டகால பளபளப்பு.",
      },
      "pre-owned": {
        title: "பழைய கார்கள் & தயாரிப்பு",
        cat: "பழைய கார்கள் பிரிவு",
        badge: "அதிகாரப்பூர்வ பிரிவு",
        short: "திருச்சியில் பழைய கார் விற்பனை / வாங்குவதற்கான ஷோரூம் தர க்ரூமிங் மற்றும் விசாரணை சேவை.",
      },
    },
    uiTa: {
      fullPage: "முழு பக்கம் →",
      add: "சேர்",
      added: "சேர்க்கப்பட்டது",
      reviewBook: "பார்க்க & பதிவு →",
      bookShort: "பதிவு →",
      clear: "நீக்கு",
    },
  };

  /* Cache original English values once */
  const enCache = new Map();
  const enHtmlCache = new Map();

  function applyLang(next) {
    lang = next === "ta" ? "ta" : "en";
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (!enCache.has(el)) enCache.set(el, el.textContent);
      el.textContent = lang === "ta" && TA[key] ? TA[key] : enCache.get(el);
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (!enHtmlCache.has(el)) enHtmlCache.set(el, el.innerHTML);
      el.innerHTML = lang === "ta" && TA[key] ? TA[key] : enHtmlCache.get(el);
    });

    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(lang === "ta"));
      const enSpan = btn.querySelector(".lt-en");
      const taSpan = btn.querySelector(".lt-ta");
      if (enSpan && taSpan) {
        enSpan.classList.toggle("is-active", lang === "en");
        taSpan.classList.toggle("is-active", lang === "ta");
      }
      btn.setAttribute(
        "aria-label",
        lang === "en" ? "Switch language to Tamil" : "Switch language to English"
      );
    });

    try {
      localStorage.setItem(KEY, lang);
    } catch {
      // ignore storage restrictions
    }

    window.dispatchEvent(new CustomEvent("elite:lang-change", { detail: { lang } }));
  }

  window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLang(lang === "en" ? "ta" : "en");
      });
    });
    applyLang(lang);
  });
})();
