
/* =====================================================
   WEDDING INFORMATION
   EDIT YOUR WEDDING DETAILS IN THIS SECTION
===================================================== */

const WEDDING = {
  // Use YYYY-MM-DDTHH:MM:SS format.
  // Example: 2027-02-15T10:30:00
  dateISO: "2027-02-15T10:30:00",

  // Wedding date and muhurtham details
  weddingDate: "15 February 2027",
  muhurtham: "10:30 AM",

  // Venue details
  venueName: "YOUR WEDDING FUNCTION HALL",
  venueAddress: "Your full venue address, city, state, PIN code",
  mapUrl: "https://maps.google.com/?q=YOUR+VENUE+NAME",

  // Other information
  reception: "Reception: 14 February 2027, 7:00 PM",
  dressCode: "Traditional Indian attire",
  specialNote: "Your presence and blessings are our greatest gift.",
  contact: "+91 98765 43210"
};

/* =====================================================
   LANGUAGE TOGGLE
===================================================== */

let currentLanguage = "te";

const languageToggle = document.getElementById("languageToggle");

function changeLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;

  document.querySelectorAll("[data-te][data-en]").forEach(element => {
    const value = element.dataset[language];
    if (value !== undefined) {
      element.textContent = value;
    }
  });

  languageToggle.textContent = language === "te" ? "English" : "తెలుగు";

  // Update dynamic text if an astrology card is open
  if (activeFortuneCard) {
    showFortune(activeFortuneCard);
  }

  updateCountdown();
  updateMusicLabel();
}

languageToggle.addEventListener("click", () => {
  changeLanguage(currentLanguage === "te" ? "en" : "te");
});

/* =====================================================
   FLOWER PETALS
===================================================== */

const petalsContainer = document.getElementById("petals");

for (let i = 0; i < 24; i++) {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.style.left = Math.random() * 100 + "%";
  petal.style.animationDuration = (9 + Math.random() * 13) + "s";
  petal.style.animationDelay = (-Math.random() * 20) + "s";
  petal.style.opacity = (0.35 + Math.random() * 0.55).toString();
  petal.style.transform = `scale(${0.6 + Math.random() * 0.8})`;
  petalsContainer.appendChild(petal);
}

/* =====================================================
   PARROT ASTROLOGY CARDS
===================================================== */

let activeFortuneCard = null;

const fortuneResult = document.getElementById("fortuneResult");
const fortuneCards = document.querySelectorAll(".fortune-card");

const fortuneContent = {
  date: {
    te: `
      <h3>🌸 వివాహ శుభ ముహూర్తం</h3>
      <p><strong>వివాహ తేదీ:</strong> ${WEDDING.weddingDate}</p>
      <p><strong>ముహూర్త సమయం:</strong> ${WEDDING.muhurtham}</p>
      <p>ఈ శుభ ఘడియలో జరిగే వేడుకకు మీరందరూ విచ్చేసి ఆశీర్వదించండి.</p>
    `,
    en: `
      <h3>🌸 Wedding Muhurtham</h3>
      <p><strong>Wedding Date:</strong> ${WEDDING.weddingDate}</p>
      <p><strong>Muhurtham Time:</strong> ${WEDDING.muhurtham}</p>
      <p>Please join us and bless the couple on this auspicious occasion.</p>
    `
  },
  venue: {
    te: `
      <h3>🪷 వివాహ వేదిక</h3>
      <p><strong>వేదిక పేరు:</strong> ${WEDDING.venueName}</p>
      <p><strong>పూర్తి చిరునామా:</strong> ${WEDDING.venueAddress}</p>
      <button type="button" onclick="copyVenueAddress()">చిరునామా కాపీ చేయండి</button>
      <p><a href="${WEDDING.mapUrl}" target="_blank" rel="noopener">Google Maps మార్గం చూడండి ↗</a></p>
    `,
    en: `
      <h3>🪷 Wedding Venue</h3>
      <p><strong>Venue:</strong> ${WEDDING.venueName}</p>
      <p><strong>Full Address:</strong> ${WEDDING.venueAddress}</p>
      <button type="button" onclick="copyVenueAddress()">Copy Address</button>
      <p><a href="${WEDDING.mapUrl}" target="_blank" rel="noopener">Get Google Maps Directions ↗</a></p>
    `
  },
  more: {
    te: `
      <h3>🪔 ఇతర ముఖ్య వివరాలు</h3>
      <p><strong>రిసెప్షన్:</strong> ${WEDDING.reception}</p>
      <p><strong>దుస్తుల సూచన:</strong> ${WEDDING.dressCode}</p>
      <p><strong>ప్రత్యేక సమాచారం:</strong> ${WEDDING.specialNote}</p>
      <p><strong>సంప్రదించండి:</strong> ${WEDDING.contact}</p>
    `,
    en: `
      <h3>🪔 Other Important Information</h3>
      <p><strong>Reception:</strong> ${WEDDING.reception}</p>
      <p><strong>Dress Code:</strong> ${WEDDING.dressCode}</p>
      <p><strong>Special Note:</strong> ${WEDDING.specialNote}</p>
      <p><strong>Contact:</strong> ${WEDDING.contact}</p>
    `
  }
};

function showFortune(cardName) {
  activeFortuneCard = cardName;

  fortuneCards.forEach(card => {
    const selected = card.dataset.card === cardName;
    card.classList.toggle("active", selected);
    card.setAttribute("aria-expanded", selected ? "true" : "false");
  });

  fortuneResult.innerHTML = fortuneContent[cardName][currentLanguage];
}

fortuneCards.forEach(card => {
  card.addEventListener("click", () => {
    const cardName = card.dataset.card;

    // Clicking the selected card closes it.
    if (activeFortuneCard === cardName) {
      activeFortuneCard = null;
      card.classList.remove("active");
      card.setAttribute("aria-expanded", "false");

      fortuneResult.innerHTML = currentLanguage === "te"
        ? "<p>పై మూడు కార్డులలో ఒకదాన్ని ఎంచుకోండి.</p>"
        : "<p>Select any one of the three cards above.</p>";
      return;
    }

    // Selecting another card replaces the previous information.
    showFortune(cardName);
  });
});

/* =====================================================
   COPY VENUE ADDRESS
===================================================== */

async function copyVenueAddress() {
  try {
    await navigator.clipboard.writeText(WEDDING.venueAddress);
    fortuneResult.querySelector("button").textContent =
      currentLanguage === "te" ? "కాపీ అయింది ✓" : "Copied ✓";
  } catch (error) {
    alert(WEDDING.venueAddress);
  }
}

/* =====================================================
   WEDDING COUNTDOWN
===================================================== */

function updateCountdown() {
  const weddingTime = new Date(WEDDING.dateISO).getTime();
  const now = Date.now();
  const difference = weddingTime - now;

  const message = document.getElementById("countdownMessage");

  if (Number.isNaN(weddingTime)) {
    message.textContent = currentLanguage === "te"
      ? "దయచేసి script.js లో వివాహ తేదీని సరిచేయండి."
      : "Please check the wedding date in script.js.";
    return;
  }

  if (difference <= 0) {
    ["days", "hours", "minutes", "seconds"].forEach(id => {
      document.getElementById(id).textContent = "00";
    });

    message.textContent = currentLanguage === "te"
      ? "శుభ వివాహ వేడుక ప్రారంభమైంది! 💐"
      : "The wedding celebration has begun! 💐";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");

  message.textContent = currentLanguage === "te"
    ? "ఆనంద క్షణాల కోసం కౌంట్‌డౌన్..."
    : "Counting down to our special day...";
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* =====================================================
   CHILDREN'S TEMPLE DOOR
===================================================== */

const doorScene = document.getElementById("doorScene");
const knockButton = document.getElementById("knockButton");
const childrenMessage = document.getElementById("childrenMessage");

knockButton.addEventListener("click", () => {
  const isOpen = doorScene.classList.toggle("open");

  if (isOpen) {
    knockButton.textContent = currentLanguage === "te"
      ? "🚪 తలుపు మూసివేయండి"
      : "🚪 Close the Door";

    childrenMessage.textContent = currentLanguage === "te"
      ? "మా పెళ్లికి తప్పకుండా రావాలి! 💐"
      : "Please come and celebrate with us! 💐";
  } else {
    knockButton.textContent = currentLanguage === "te"
      ? "🚪 తలుపు తట్టండి"
      : "🚪 Knock on the Door";

    childrenMessage.textContent = currentLanguage === "te"
      ? "మీ రాక కోసం మా చిన్నారులు ఎదురుచూస్తున్నారు!"
      : "Our little hosts are waiting to welcome you!";
  }
});

/* =====================================================
   WHATSAPP INVITATION SHARING
===================================================== */

document.getElementById("whatsappShare").addEventListener("click", () => {
  const pageUrl = window.location.href;

  const message = currentLanguage === "te"
    ? `శుభ వివాహ ఆహ్వానం 💐\n\nమా వివాహ వేడుకకు మీరు మరియు మీ కుటుంబ సభ్యులు తప్పక విచ్చేసి మమ్మల్ని ఆశీర్వదించండి.\n\n${pageUrl}`
    : `Wedding Invitation 💐\n\nYou and your family are cordially invited to celebrate our wedding. We look forward to your presence and blessings.\n\n${pageUrl}`;

  const whatsappUrl = "https://wa.me/?text=" + encodeURIComponent(message);
  window.open(whatsappUrl, "_blank", "noopener");
});

/* =====================================================
   COPY INVITATION LINK
===================================================== */

document.getElementById("copyLink").addEventListener("click", async () => {
  const copyMessage = document.getElementById("copyMessage");

  try {
    await navigator.clipboard.writeText(window.location.href);
    copyMessage.textContent = currentLanguage === "te"
      ? "ఆహ్వాన లింక్ కాపీ అయింది ✓"
      : "Invitation link copied ✓";
  } catch (error) {
    copyMessage.textContent = window.location.href;
  }
});

/* =====================================================
   BACKGROUND MUSIC
   Music starts only after the visitor taps the button.
===================================================== */

const music = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicToggle");

function updateMusicLabel() {
  if (!music || !musicButton) return;

  if (!music.paused) {
    musicButton.textContent = currentLanguage === "te"
      ? "♫ సంగీతం ఆపండి"
      : "♫ Pause Music";
  } else {
    musicButton.textContent = currentLanguage === "te"
      ? "♫ సంగీతం వినండి"
      : "♫ Play Music";
  }
}

if (music && musicButton) {
  music.volume = 0.4;

  musicButton.addEventListener("click", async () => {
    if (music.paused) {
      try {
        await music.play();
        updateMusicLabel();
      } catch (error) {
        console.error("Music playback error:", error);
        musicButton.textContent = currentLanguage === "te"
          ? "సంగీతం అందుబాటులో లేదు"
          : "Music unavailable";
      }
    } else {
      music.pause();
      updateMusicLabel();
    }
  });

  music.addEventListener("ended", updateMusicLabel);
}
