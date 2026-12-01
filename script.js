// ======================================================
// EDIT YOUR WEDDING DETAILS IN THIS OBJECT
// ======================================================

const WEDDING = {
  brideName: "[Bride's name]",
  groomName: "[Groom's name]",
  brideParents: "[Bride's parents' names]",
  groomParents: "[Groom's parents' names]",
  brideFamily: "[Bride's family names]",
  groomFamily: "[Groom's family names]",
  bridePhone: "+91 00000 00000",
  groomPhone: "+91 00000 00000",

  // Use YYYY-MM-DDTHH:MM:SS+05:30
  dateISO: "2027-02-14T10:00:00+05:30",
  dateDisplayTe: "[వివాహ తేదీ & ముహూర్తం]",
  dateDisplayEn: "[Wedding date & auspicious time]",
  muhurthamTimeTe: "[ముహూర్తం సమయం]",
  muhurthamTimeEn: "[Muhurtham time]",

  venue: "[వేదిక పేరు]",
  address: "[పూర్తి చిరునామా]",
  mapLink: "",

  // Add these details when applicable. They are shown in card 3.
  receptionDateTimeTe: "[రిసెప్షన్ తేదీ & సమయం]",
  receptionDateTimeEn: "[Reception date & time]",
  specialNoteTe: "మీ రాకే మాకు ఆనందం… మీ ఆశీస్సులే మా బలం",
  specialNoteEn: "Your presence is our joy; your blessings are our treasure"
};


// ======================================================
// HELPERS
// ======================================================

const $ = (id) => document.getElementById(id);

const setText = (id, value) => {
  const el = $(id);
  if (el) el.textContent = value;
};

const mapUrl = () => WEDDING.mapLink ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${WEDDING.venue}, ${WEDDING.address}`)}`;

function toast(message) {
  const el = $("toast");
  if (!el) return;

  el.textContent = message;
  el.classList.add("show");

  window.setTimeout(() => el.classList.remove("show"), 2400);
}


// ======================================================
// DISPLAY WEDDING DETAILS
// ======================================================

setText("brideName", WEDDING.brideName);
setText("groomName", WEDDING.groomName);
setText("brideParents", WEDDING.brideParents);
setText("groomParents", WEDDING.groomParents);
setText("brideFamilyHero", WEDDING.brideFamily);
setText("groomFamilyHero", WEDDING.groomFamily);
setText("brideFamilyNames", WEDDING.brideFamily);
setText("groomFamilyNames", WEDDING.groomFamily);
setText("bridePhone", WEDDING.bridePhone);
setText("groomPhone", WEDDING.groomPhone);

if ($("bridePhoneLink")) {
  $("bridePhoneLink").href =
    "tel:" + WEDDING.bridePhone.replace(/[^\d+]/g, "");
}

if ($("groomPhoneLink")) {
  $("groomPhoneLink").href =
    "tel:" + WEDDING.groomPhone.replace(/[^\d+]/g, "");
}

setText("fortuneVenue", `${WEDDING.venue} — ${WEDDING.address}`);


// ======================================================
// LANGUAGE SWITCHING — DEFAULT TELUGU
// ======================================================

let language = "te";
let selectedAstroCard = null;

function updateLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-te][data-en]").forEach(el => {
    const value = el.dataset[language];
    if (value !== undefined) el.textContent = value;
  });

  if ($("languageToggle")) {
    $("languageToggle").textContent =
      language === "te" ? "English" : "తెలుగు";
  }

  setText(
    "countdownDateLabel",
    language === "te" ? WEDDING.dateDisplayTe : WEDDING.dateDisplayEn
  );

  if (selectedAstroCard !== null) {
    showAstroDetails(selectedAstroCard);
  }
}

if ($("languageToggle")) {
  $("languageToggle").addEventListener("click", () => {
    updateLanguage(language === "te" ? "en" : "te");
  });
}

setText("fortuneDate", WEDDING.dateDisplayTe);
setText("countdownDateLabel", WEDDING.dateDisplayTe);


// ======================================================
// FALLING FLOWER PETALS
// ======================================================

const petalLayer = $("petalLayer");

if (petalLayer) {
  for (let i = 0; i < 28; i++) {
    const petal = document.createElement("i");

    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${9 + Math.random() * 13}s`;
    petal.style.animationDelay = `${-Math.random() * 20}s`;
    petal.style.opacity = `${0.35 + Math.random() * 0.5}`;
    petal.style.transform = `scale(${0.55 + Math.random() * 0.9})`;

    petalLayer.appendChild(petal);
  }
}


// ======================================================
// SCROLL REVEAL
// ======================================================

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => {
    revealObserver.observe(el);
  });

} else {
  document.querySelectorAll(".reveal").forEach(el => {
    el.classList.add("visible");
  });
}


// ======================================================
// WEDDING COUNTDOWN
// ======================================================

const target = new Date(WEDDING.dateISO).getTime();

function updateCountdown() {
  if (!Number.isFinite(target)) return;

  const diff = target - Date.now();

  if (diff <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      setText(id, "00");
    });
    return;
  }

  setText("days", String(Math.floor(diff / 86400000)).padStart(2, "0"));
  setText("hours", String(Math.floor(diff % 86400000 / 3600000)).padStart(2, "0"));
  setText("minutes", String(Math.floor(diff % 3600000 / 60000)).padStart(2, "0"));
  setText("seconds", String(Math.floor(diff % 60000 / 1000)).padStart(2, "0"));
}

updateCountdown();
window.setInterval(updateCountdown, 1000);


// ======================================================
// PARROT ASTROLOGY CARDS — EACH CARD HAS DIFFERENT DETAILS
// ======================================================

const astroSection = $("muhurtham");

if (astroSection && "IntersectionObserver" in window) {
  const astroObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll(".astro-card").forEach((card, i) => {
          window.setTimeout(() => card.classList.add("ready"), i * 160);
        });

        astroObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  astroObserver.observe(astroSection);
}

function showAstroDetails(cardIndex) {
  const date = language === "te"
    ? WEDDING.dateDisplayTe
    : WEDDING.dateDisplayEn;

  const time = language === "te"
    ? WEDDING.muhurthamTimeTe
    : WEDDING.muhurthamTimeEn;

  const reception = language === "te"
    ? WEDDING.receptionDateTimeTe
    : WEDDING.receptionDateTimeEn;

  const map = $("mapDirections");

  if (cardIndex === 0) {
    setText("fortuneDate", date);
    setText("fortuneVenue", time);

    setText(
      "fortuneExtra",
      language === "te"
        ? "వధూవరులను ఆశీర్వదించడానికి విచ్చేయండి."
        : "Join us to bless the bride and groom."
    );

    if (map) map.hidden = true;

  } else if (cardIndex === 1) {
    setText("fortuneDate", WEDDING.venue);
    setText("fortuneVenue", WEDDING.address);

    setText(
      "fortuneExtra",
      language === "te"
        ? "మీ సౌకర్యార్థం చిరునామాను కాపీ చేసుకోండి లేదా మ్యాప్‌లో చూడండి."
        : "Copy the address or open the map for directions."
    );

    if (map) {
      map.href = mapUrl();
      map.hidden = false;
      map.textContent = language === "te"
        ? "Google Mapsలో దారి చూడండి"
        : "Get directions on Google Maps";
    }

  } else {
    setText(
      "fortuneDate",
      language === "te"
        ? "రిసెప్షన్ & ప్రత్యేక సమాచారం"
        : "Reception & Special Information"
    );

    setText("fortuneVenue", reception);

    setText(
      "fortuneExtra",
      language === "te"
        ? WEDDING.specialNoteTe
        : WEDDING.specialNoteEn
    );

    if (map) map.hidden = true;
  }

  const reveal = $("fortuneReveal");
  if (reveal) reveal.classList.add("show");
}

document.querySelectorAll(".astro-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".astro-card").forEach(c => {
      c.classList.remove("selected");
      c.setAttribute("aria-pressed", "false");
    });

    card.classList.add("selected");
    card.setAttribute("aria-pressed", "true");

    selectedAstroCard = Number(card.dataset.card);
    showAstroDetails(selectedAstroCard);

    if ($("fortuneReveal")) {
      $("fortuneReveal").scrollIntoView({
        behavior: "smooth",
        block: "nearest"
      });
    }
  });
});


// ======================================================
// COPY WEDDING ADDRESS
// ======================================================

if ($("copyAddress")) {
  $("copyAddress").addEventListener("click", async () => {
    const text = `${WEDDING.venue}\n${WEDDING.address}`;

    try {
      await navigator.clipboard.writeText(text);

      toast(language === "te"
        ? "చిరునామా కాపీ అయింది"
        : "Address copied");

    } catch {
      toast(language === "te"
        ? "కాపీ చేయలేకపోయాం"
        : "Could not copy address");
    }
  });
}


// ======================================================
// CHILDREN INVITATION — OPEN DOORS AND REVEAL IMAGE
// ======================================================

if ($("knockDoor")) {
  $("knockDoor").addEventListener("click", () => {
    const scene = document.querySelector(".door-scene");

    if (scene) scene.classList.add("open");
    if ($("kidsMessage")) $("kidsMessage").classList.add("show");

    $("knockDoor").textContent = language === "te"
      ? "♥ స్వాగతం! ♥"
      : "♥ Welcome! ♥";

    $("knockDoor").disabled = true;
  });
}


// ======================================================
// WHATSAPP INVITATION
// ======================================================

function inviteText() {
  return `శుభ వివాహ ఆహ్వానం!

${WEDDING.brideName} & ${WEDDING.groomName}

${WEDDING.dateDisplayTe}

${WEDDING.venue}

${WEDDING.address}

మీ రాకే మాకు ఆనందం.

${location.href}`;
}

if ($("shareWhatsApp")) {
  $("shareWhatsApp").addEventListener("click", () => {
    const url = "https://wa.me/?text=" + encodeURIComponent(inviteText());
    window.open(url, "_blank", "noopener,noreferrer");
  });
}


// ======================================================
// COPY INVITATION LINK
// ======================================================

if ($("copyInviteLink")) {
  $("copyInviteLink").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(location.href);

      toast(language === "te"
        ? "ఆహ్వాన లింక్ కాపీ అయింది"
        : "Invitation link copied");

    } catch {
      toast(language === "te"
        ? "లింక్ కాపీ చేయలేకపోయాం"
        : "Could not copy link");
    }
  });
}


// ======================================================
// BACKGROUND MUSIC — ONE CLICK HANDLER, NO AUTOPLAY
// File required: assets/wedding-music.mp3
// ======================================================

const weddingMusic = $("weddingMusic");
const musicToggle = $("musicToggle");

if (weddingMusic && musicToggle) {
  musicToggle.addEventListener("click", async () => {
    if (weddingMusic.paused) {
      try {
        await weddingMusic.play();

        musicToggle.classList.add("playing");
        musicToggle.setAttribute("aria-pressed", "true");
        musicToggle.setAttribute("aria-label", "Pause wedding music");

        setText("musicIcon", "Ⅱ");
        setText(
          "musicLabel",
          language === "te" ? "సంగీతం ఆపండి" : "Pause music"
        );

      } catch (error) {
        toast(language === "te"
          ? "సంగీతం ప్లే కాలేదు. MP3 ఫైల్ assets ఫోల్డర్‌లో ఉందో చూడండి."
          : "Music could not play. Check that the MP3 is in the assets folder.");
      }

    } else {
      weddingMusic.pause();

      musicToggle.classList.remove("playing");
      musicToggle.setAttribute("aria-pressed", "false");
      musicToggle.setAttribute("aria-label", "Play wedding music");

      setText("musicIcon", "♫");
      setText(
        "musicLabel",
        language === "te" ? "సంగీతం ప్లే చేయండి" : "Play music"
      );
    }
  });

  weddingMusic.addEventListener("ended", () => {
    musicToggle.classList.remove("playing");
    musicToggle.setAttribute("aria-pressed", "false");
    setText("musicIcon", "♫");
  });
}
