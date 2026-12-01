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
  // Replace with your actual wedding date and time.

  dateISO: "2027-02-14T10:00:00+05:30",

  dateDisplayTe: "[వివాహ తేదీ & ముహూర్తం]",
  dateDisplayEn: "[Wedding date & auspicious time]",

  venue: "[వేదిక పేరు]",
  address: "[పూర్తి చిరునామా]"

};


// ======================================================
// HELPER FUNCTIONS
// ======================================================

const $ = (id) => document.getElementById(id);

const setText = (id, value) => {
  if ($(id)) {
    $(id).textContent = value;
  }
};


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

$("bridePhoneLink").href =
  "tel:" + WEDDING.bridePhone.replace(/[^+\d]/g, "");

$("groomPhoneLink").href =
  "tel:" + WEDDING.groomPhone.replace(/[^+\d]/g, "");

setText(
  "fortuneVenue",
  `${WEDDING.venue} — ${WEDDING.address}`
);


// ======================================================
// LANGUAGE SWITCHING
// DEFAULT LANGUAGE: TELUGU
// ======================================================

let language = "te";

$("languageToggle").addEventListener("click", () => {

  language = language === "te" ? "en" : "te";

  document.documentElement.lang = language;

  document.querySelectorAll("[data-te][data-en]").forEach(el => {

    el.textContent = el.dataset[language];

  });

  $("languageToggle").textContent =
    language === "te" ? "English" : "తెలుగు";

  setText(
    "fortuneDate",
    language === "te"
      ? WEDDING.dateDisplayTe
      : WEDDING.dateDisplayEn
  );

  setText(
    "countdownDateLabel",
    language === "te"
      ? WEDDING.dateDisplayTe
      : WEDDING.dateDisplayEn
  );

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// ======================================================
// FALLING FLOWER PETALS
// NO EXTRA IMAGE FILES REQUIRED
// ======================================================

const petalLayer = $("petalLayer");

for (let i = 0; i < 28; i++) {

  const petal = document.createElement("i");

  petal.className = "petal";

  petal.style.left = `${Math.random() * 100}%`;

  petal.style.animationDuration =
    `${9 + Math.random() * 13}s`;

  petal.style.animationDelay =
    `${-Math.random() * 20}s`;

  petal.style.opacity =
    `${0.35 + Math.random() * 0.5}`;

  petal.style.transform =
    `scale(${0.55 + Math.random() * 0.9})`;

  petalLayer.appendChild(petal);

}


// ======================================================
// SCROLL REVEAL ANIMATION
// SECTIONS APPEAR WHEN VISITOR SCROLLS
// ======================================================

const revealObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("visible");

      revealObserver.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(el => {

  revealObserver.observe(el);

});


// ======================================================
// WEDDING COUNTDOWN
// ======================================================

const target = new Date(WEDDING.dateISO).getTime();

function updateCountdown() {

  let diff = target - Date.now();

  if (!Number.isFinite(target) || Number.isNaN(target)) {
    diff = 0;
  }

  if (diff <= 0) {

    ["days", "hours", "minutes", "seconds"].forEach(id => {
      setText(id, "00");
    });

    return;

  }

  setText(
    "days",
    String(Math.floor(diff / 86400000)).padStart(2, "0")
  );

  setText(
    "hours",
    String(Math.floor(diff % 86400000 / 3600000)).padStart(2, "0")
  );

  setText(
    "minutes",
    String(Math.floor(diff % 3600000 / 60000)).padStart(2, "0")
  );

  setText(
    "seconds",
    String(Math.floor(diff % 60000 / 1000)).padStart(2, "0")
  );

}

updateCountdown();

setInterval(updateCountdown, 1000);

setText("fortuneDate", WEDDING.dateDisplayTe);

setText("countdownDateLabel", WEDDING.dateDisplayTe);


// ======================================================
// PARROT ASTROLOGY CARDS
// CARDS BECOME AVAILABLE WHEN VISITOR REACHES SECTION
// ======================================================

const astroObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      document.querySelectorAll(".astro-card").forEach((card, i) => {

        setTimeout(() => {

          card.classList.add("ready");

        }, i * 160);

      });

    }

  });

}, {
  threshold: 0.25
});

astroObserver.observe($("muhurtham"));


// CARD SELECTION AND WEDDING DETAILS REVEAL

document.querySelectorAll(".astro-card").forEach(card => {

  card.addEventListener("click", () => {

    document.querySelectorAll(".astro-card").forEach(c => {

      c.classList.remove("selected");

    });

    card.classList.add("selected");

    $("fortuneReveal").classList.add("show");

    setText(
      "fortuneDate",
      language === "te"
        ? WEDDING.dateDisplayTe
        : WEDDING.dateDisplayEn
    );

    $("fortuneReveal").scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });

  });

});


// ======================================================
// TOAST NOTIFICATION
// ======================================================

function toast(message) {

  const el = $("toast");

  el.textContent = message;

  el.classList.add("show");

  setTimeout(() => {

    el.classList.remove("show");

  }, 2400);

}


// ======================================================
// COPY WEDDING ADDRESS
// ======================================================

$("copyAddress").addEventListener("click", async () => {

  const text =
    `${WEDDING.venue}\n${WEDDING.address}`;

  try {

    await navigator.clipboard.writeText(text);

    toast(
      language === "te"
        ? "చిరునామా కాపీ అయింది"
        : "Address copied"
    );

  } catch {

    toast(
      language === "te"
        ? "కాపీ చేయలేకపోయాం"
        : "Could not copy address"
    );

  }

});


// ======================================================
// CHILDREN INVITATION
// KNOCK ON DOOR TO REVEAL THE CHILDREN
// ======================================================

$("knockDoor").addEventListener("click", () => {

  document.querySelector(".door-scene").classList.add("open");

  $("kidsMessage").classList.add("show");

  $("knockDoor").textContent =
    language === "te"
      ? "♥ స్వాగతం! ♥"
      : "♥ Welcome! ♥";

});


// ======================================================
// WHATSAPP INVITATION MESSAGE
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


// SHARE INVITATION THROUGH WHATSAPP

$("shareWhatsApp").addEventListener("click", () => {

  const url =
    "https://wa.me/?text=" + encodeURIComponent(inviteText());

  window.open(
    url,
    "_blank",
    "noopener,noreferrer"
  );

});


// ======================================================
// COPY INVITATION LINK
// ======================================================

$("copyInviteLink").addEventListener("click", async () => {

  try {

    await navigator.clipboard.writeText(location.href);

    toast(
      language === "te"
        ? "ఆహ్వాన లింక్ కాపీ అయింది"
        : "Invitation link copied"
    );

  } catch {

    toast(
      language === "te"
        ? "లింక్ కాపీ చేయలేకపోయాం"
        : "Could not copy link"
    );

  }

});
// ============================================
// WEDDING BACKGROUND MUSIC PLAYER
// ============================================

const weddingMusic = $("weddingMusic");
const musicToggle = $("musicToggle");
const musicIcon = $("musicIcon");
const musicLabel = $("musicLabel");

if (weddingMusic && musicToggle) {

  // Start with music paused.
  weddingMusic.volume = 0.35;

  musicToggle.addEventListener("click", async () => {

    if (weddingMusic.paused) {

      try {

        await weddingMusic.play();

        musicToggle.classList.add("playing");

        musicIcon.textContent = "♫";

        musicLabel.textContent =
          language === "te" ? "సంగీతం ఆపండి" : "Pause Music";

        musicToggle.setAttribute("aria-pressed", "true");

        musicToggle.setAttribute(
          "aria-label",
          "Pause wedding music"
        );

      } catch (error) {

        console.error("Music playback failed:", error);

        toast(
          language === "te"
            ? "సంగీతం ప్లే కాలేదు. MP3 ఫైల్‌ను తనిఖీ చేయండి."
            : "Music could not play. Please check the MP3 file."
        );

      }

    } else {

      weddingMusic.pause();

      musicToggle.classList.remove("playing");

      musicIcon.textContent = "♫";

      musicLabel.textContent =
        language === "te" ? "సంగీతం వినండి" : "Play Music";

      musicToggle.setAttribute("aria-pressed", "false");

      musicToggle.setAttribute(
        "aria-label",
        "Play wedding music"
      );

    }

  });

  // Update the music button if playback ends or is interrupted.
  weddingMusic.addEventListener("pause", () => {

    musicToggle.classList.remove("playing");

    musicToggle.setAttribute("aria-pressed", "false");

  });

}
