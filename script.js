
/*
  CUSTOMIZE YOUR WEDDING DETAILS HERE.
  Replace the sample names, dates, venue, address and phone numbers.
*/

const WEDDING = {
  bride: "Bride's Name",
  groom: "Groom's Name",

  brideInfo: "Education • Profession • Native place",
  groomInfo: "Education • Profession • Native place",

  brideParents: "Bride's parents",
  groomParents: "Groom's parents",

  brideFamily: "Bride's family names",
  groomFamily: "Groom's family names",

  bridePhone: "+919876543210",
  groomPhone: "+919876543211",

  family: "మా కుటుంబ సభ్యుల తరఫున సాదర ఆహ్వానం",

  date: "Sunday, 18 January 2027",
  dateISO: "2027-01-18T10:30:00",
  muhurtham: "10:30 AM",

  reception: "17 January 2027, 7:00 PM",
  dressCode: "Traditional Indian attire",
  specialNote: "Your presence and blessings are our greatest gift.",

  venue: "Sri Lakshmi Venkateswara Function Hall",
  address: "Add full venue address, city, Telangana, India",
  mapQuery: "Sri Lakshmi Venkateswara Function Hall, Hyderabad, Telangana, India"
};

const TEXT = {
  en: {
    child: "Come, come! Please join our wedding celebration!\nOur dear sister and brother are getting married.\nDo come and bless the happy couple!\nYour presence will make our day special.",

    childHint: "Our little hosts are waiting to welcome you!",
    doorClosed: "Tap the doors to let our little hosts welcome you.",
    doorOpen: "Our little hosts are here to welcome you!",

    dateTitle: "Wedding Muhurtham",
    venueTitle: "Wedding Venue",
    moreTitle: "Other Important Details",

    selectCard: "Choose a card to reveal its message.",
    copied: "Copied successfully!",
    copyFailed: "Unable to copy. Please copy the address manually."
  },

  te: {
    child: "రండి రండి! మా పెళ్లి వేడుకకు రండి!\nమా అక్కయ్య, అన్నయ్యల పెళ్లి పండుగకు\nమీరందరూ తప్పకుండా విచ్చేయాలి!\nవధూవరులను ఆశీర్వదించి మా ఆనందాన్ని రెట్టింపు చేయండి!",

    childHint: "మిమ్మల్ని ఆహ్వానించడానికి మా చిన్నారులు వచ్చేశారు!",
    doorClosed: "చిన్నారుల ఆహ్వానం వినడానికి ఆలయ ద్వారాలను తాకండి.",
    doorOpen: "మిమ్మల్ని ఆహ్వానించడానికి మా చిన్నారులు వచ్చేశారు!",

    dateTitle: "వివాహ శుభ ముహూర్తం",
    venueTitle: "వివాహ వేదిక",
    moreTitle: "ఇతర ముఖ్య వివరాలు",

    selectCard: "శుభవార్త తెలుసుకోవడానికి ఒక కార్డును ఎంచుకోండి.",
    copied: "కాపీ చేయబడింది!",
    copyFailed: "కాపీ చేయలేకపోయాము. చిరునామాను స్వయంగా కాపీ చేయండి."
  }
};

let language = "te";
let doorOpened = false;
let galleryItems = [];
let activePhoto = 0;
let activeFortune = null;

const $ = id => document.getElementById(id);

const safe = value => String(value).replace(/[&<>"']/g, c => ({
  "&":"&amp;",
  "<":"&lt;",
  ">":"&gt;",
  '"':"&quot;",
  "'":"&#39;"
}[c]));


/* Apply wedding details to the page */

function applyWeddingDetails() {
  $("brideName").textContent = WEDDING.bride;
  $("groomName").textContent = WEDDING.groom;

  $("brideFullName").textContent = WEDDING.bride;
  $("groomFullName").textContent = WEDDING.groom;

  $("brideInfo").textContent = WEDDING.brideInfo;
  $("groomInfo").textContent = WEDDING.groomInfo;

  $("brideParents").textContent = WEDDING.brideParents;
  $("groomParents").textContent = WEDDING.groomParents;

  $("brideFamily").textContent = WEDDING.brideFamily;
  $("groomFamily").textContent = WEDDING.groomFamily;

  $("bridePhoneLink").textContent = WEDDING.bridePhone;
  $("bridePhoneLink").href =
    "tel:" + WEDDING.bridePhone.replace(/[^\d+]/g, "");

  $("groomPhoneLink").textContent = WEDDING.groomPhone;
  $("groomPhoneLink").href =
    "tel:" + WEDDING.groomPhone.replace(/[^\d+]/g, "");

  $("familyLine").textContent = WEDDING.family;

  $("mapLink").href =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(WEDDING.mapQuery || WEDDING.address);
}

applyWeddingDetails();


/* Language switching */

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;

  document.querySelectorAll("[data-en][data-te]").forEach(el => {
    const value = el.dataset[next];

    if (value !== undefined) {
      el.innerHTML = value;
    }
  });

  document.querySelectorAll(".language-btn").forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.language === next
    );
  });

  if (doorOpened) {
    $("kidsMessage").textContent = TEXT[language].child;
  }

  $("doorHint").textContent = doorOpened
    ? TEXT[language].childHint
    : TEXT[language].doorClosed;

  if (activeFortune) {
    showFortune(activeFortune);
  }

  updateCountdown();
}

document.querySelectorAll(".language-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.language);
  });
});


/* Toast notification */

function showToast(message) {
  const toast = $("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);

  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}


/* Falling flower petals */

for (let i = 0; i < 22; i++) {
  const petal = document.createElement("span");

  petal.className = "petal";
  petal.style.left = Math.random() * 100 + "%";
  petal.style.animationDuration =
    (10 + Math.random() * 13) + "s";
  petal.style.animationDelay =
    (-Math.random() * 20) + "s";
  petal.style.opacity =
    (0.3 + Math.random() * 0.45).toString();

  $("petals").appendChild(petal);
}


/* Scroll reveal animation */

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(section => {
  revealObserver.observe(section);
});


/* Children and temple doors */

function openChildrenInvitation() {
  if (doorOpened) return;

  doorOpened = true;

  $("doorScene").classList.add("open");
  $("kidsMessage").textContent = TEXT[language].child;
  $("doorHint").textContent = TEXT[language].childHint;
  $("replayKids").hidden = false;

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();

    const utterance =
      new SpeechSynthesisUtterance(TEXT[language].child);

    utterance.lang =
      language === "te" ? "te-IN" : "en-IN";

    utterance.rate =
      language === "te" ? 0.84 : 0.92;

    window.speechSynthesis.speak(utterance);
  }
}

$("doorButton").addEventListener(
  "click",
  openChildrenInvitation
);

$("doorButtonRight").addEventListener(
  "click",
  openChildrenInvitation
);

$("replayKids").addEventListener("click", () => {
  if ("speechSynthesis" in window) {
    const utterance =
      new SpeechSynthesisUtterance(TEXT[language].child);

    utterance.lang =
      language === "te" ? "te-IN" : "en-IN";

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }
});


/* Parrot astrology cards
   Only one card is open at a time.
*/

const fortuneOptions =
  document.querySelectorAll(".fortune-option");

function showFortune(type) {
  activeFortune = type;

  fortuneOptions.forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.dataset.fortune === type
    );
  });

  const result = $("fortuneResult");
  let content = "";

  if (type === "date") {
    content = `
      <h3>🌸 ${TEXT[language].dateTitle}</h3>
      <p>
        <strong>${language === "te" ? "వివాహ తేదీ" : "Wedding Date"}:</strong>
        ${safe(WEDDING.date)}
      </p>
      <p>
        <strong>${language === "te" ? "ముహూర్త సమయం" : "Muhurtham"}:</strong>
        ${safe(WEDDING.muhurtham)}
      </p>
    `;
  }

  else if (type === "venue") {
    content = `
      <h3>🪷 ${TEXT[language].venueTitle}</h3>
      <p><strong>${safe(WEDDING.venue)}</strong></p>
      <p>${safe(WEDDING.address)}</p>

      <button type="button" id="copyAddress">
        ${language === "te" ? "చిరునామా కాపీ చేయండి" : "Copy address"}
      </button>

      <a
        href="${"https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(WEDDING.mapQuery || WEDDING.address)}"
        target="_blank"
        rel="noopener"
      >
        ${language === "te"
          ? "Google Maps మార్గం చూడండి ↗"
          : "Get Google Maps directions ↗"}
      </a>
    `;
  }

  else {
    content = `
      <h3>🪔 ${TEXT[language].moreTitle}</h3>

      <p>
        <strong>${language === "te" ? "రిసెప్షన్" : "Reception"}:</strong>
        ${safe(WEDDING.reception)}
      </p>

      <p>
        <strong>${language === "te" ? "దుస్తుల సూచన" : "Dress code"}:</strong>
        ${safe(WEDDING.dressCode)}
      </p>

      <p>
        <strong>${language === "te" ? "ప్రత్యేక సమాచారం" : "Special note"}:</strong>
        ${safe(WEDDING.specialNote)}
      </p>

      <p>
        <strong>${language === "te" ? "సంప్రదించండి" : "Contact"}:</strong>
        ${safe(WEDDING.groomPhone)}
      </p>
    `;
  }

  result.innerHTML = content;

  const copyButton = $("copyAddress");

  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(WEDDING.address);
        showToast(TEXT[language].copied);
      } catch {
        showToast(TEXT[language].copyFailed);
      }
    });
  }
}

fortuneOptions.forEach(btn => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.fortune;

    if (activeFortune === type) {
      activeFortune = null;

      fortuneOptions.forEach(option => {
        option.classList.remove("active");
      });

      $("fortuneResult").innerHTML =
        `<p>${TEXT[language].selectCard}</p>`;
    } else {
      showFortune(type);
    }
  });
});


/* Wedding countdown */

function updateCountdown() {
  const target = new Date(WEDDING.dateISO).getTime();
  const remaining = target - Date.now();

  if (!Number.isFinite(target)) return;

  if (remaining <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => {
      $(id).textContent = "00";
    });

    $("countdownMessage").textContent =
      language === "te"
        ? "శుభ వివాహ వేడుక ప్రారంభమైంది!"
        : "The wedding celebration has begun!";

    return;
  }

  $("days").textContent =
    Math.floor(remaining / 86400000);

  $("hours").textContent =
    String(Math.floor(remaining / 3600000) % 24).padStart(2,"0");

  $("minutes").textContent =
    String(Math.floor(remaining / 60000) % 60).padStart(2,"0");

  $("seconds").textContent =
    String(Math.floor(remaining / 1000) % 60).padStart(2,"0");

  $("countdownMessage").textContent =
    language === "te"
      ? "ఆనంద క్షణాల కోసం కౌంట్‌డౌన్…"
      : "Counting down to our special day…";
}

updateCountdown();
setInterval(updateCountdown, 1000);


/* Photo gallery
   Uploaded photos are stored only in this browser.
*/

const STORAGE_KEY = "teluguWeddingGallery_v2";

function compressImage(file, maxWidth = 1200, quality = .8) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = reject;

    reader.onload = () => {
      const img = new Image();

      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);

        const canvas = document.createElement("canvas");

        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);

        canvas.getContext("2d").drawImage(
          img,
          0,
          0,
          canvas.width,
          canvas.height
        );

        resolve(canvas.toDataURL("image/jpeg", quality));
      };

      img.onerror = reject;
      img.src = reader.result;
    };

    reader.readAsDataURL(file);
  });
}

function renderGallery() {
  const grid = $("gallery");

  grid.innerHTML = "";

  if (!galleryItems.length) {
    const p = document.createElement("p");

    p.textContent =
      language === "te"
        ? "వధూవరుల ఫోటోలు ఇక్కడ కనిపిస్తాయి."
        : "Couple photographs will appear here.";

    grid.appendChild(p);
    return;
  }

  galleryItems.forEach((src, index) => {
    const img = document.createElement("img");

    img.src = src;
    img.alt = `Couple memory ${index + 1}`;
    img.loading = "lazy";

    img.addEventListener("click", () => {
      openLightbox(index);
    });

    grid.appendChild(img);
  });
}

$("galleryUpload").addEventListener("change", async event => {
  const files = [...event.target.files]
    .filter(file => file.type.startsWith("image/"));

  for (const file of files) {
    galleryItems.push(await compressImage(file));
  }

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(galleryItems)
    );

    renderGallery();

    showToast(
      language === "te"
        ? "ఫోటోలు జోడించబడ్డాయి."
        : "Photos added on this browser."
    );
  } catch {
    showToast(
      language === "te"
        ? "బ్రౌజర్ నిల్వ నిండిపోయింది. తక్కువ ఫోటోలు ఎంచుకోండి."
        : "Browser storage is full. Please choose fewer photos."
    );
  }

  event.target.value = "";
});


/* Gallery lightbox */

function openLightbox(index) {
  activePhoto = index;

  $("lightboxImage").src = galleryItems[index];

  $("lightboxCount").textContent =
    `${index + 1} / ${galleryItems.length}`;

  $("lightbox").hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  $("lightbox").hidden = true;
  document.body.style.overflow = "";
}

function movePhoto(direction) {
  if (!galleryItems.length) return;

  activePhoto =
    (activePhoto + direction + galleryItems.length) %
    galleryItems.length;

  $("lightboxImage").src = galleryItems[activePhoto];

  $("lightboxCount").textContent =
    `${activePhoto + 1} / ${galleryItems.length}`;
}

$("lightboxClose").addEventListener("click", closeLightbox);

$("lightbox").addEventListener("click", event => {
  if (event.target === $("lightbox")) {
    closeLightbox();
  }
});

$("prevPhoto").addEventListener("click", () => {
  movePhoto(-1);
});

$("nextPhoto").addEventListener("click", () => {
  movePhoto(1);
});

document.addEventListener("keydown", event => {
  if ($("lightbox").hidden) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") movePhoto(-1);
  if (event.key === "ArrowRight") movePhoto(1);
});

try {
  galleryItems = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
  );

  if (!Array.isArray(galleryItems)) {
    galleryItems = [];
  }
} catch {
  galleryItems = [];
}

renderGallery();


/* WhatsApp sharing and copy invitation link */

$("whatsappShare").addEventListener("click", () => {
  const message = language === "te"
    ? `శుభ వివాహ ఆహ్వానం 💐
మా వివాహ వేడుకకు మీరు మరియు మీ కుటుంబ సభ్యులు విచ్చేసి ఆశీర్వదించండి.
${location.href}`
    : `Wedding Invitation 💐
You and your family are warmly invited to celebrate with us.
${location.href}`;

  window.open(
    "https://wa.me/?text=" + encodeURIComponent(message),
    "_blank",
    "noopener"
  );
});

$("copyLink").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);

    $("shareStatus").textContent = TEXT[language].copied;
  } catch {
    $("shareStatus").textContent = location.href;
  }
});


/* Background music
   Music starts only after the visitor taps the button.
   There is only one click handler.
*/

const music = $("weddingMusic");
const musicToggle = $("musicToggle");

function updateMusicLabel() {
  $("musicLabel").textContent = music.paused
    ? (language === "te" ? "సంగీతం వినండి" : "Play Music")
    : (language === "te" ? "సంగీతం ఆపండి" : "Pause Music");
}

music.volume = 0.4;

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      updateMusicLabel();
    } catch (error) {
      console.error("Music playback error:", error);

      showToast(
        language === "te"
          ? "సంగీతం ప్లే కాలేదు. MP3 ఫైల్‌ను తనిఖీ చేయండి."
          : "Music could not play. Please check the MP3 file."
      );
    }
  } else {
    music.pause();
    updateMusicLabel();
  }
});

music.addEventListener("play", updateMusicLabel);
music.addEventListener("pause", updateMusicLabel);
