
// ==========================================
// WEDDING DETAILS - EDIT THESE VALUES
// ==========================================

const WEDDING = {
  bride: "వధువు పేరు",
  groom: "వరుని పేరు",
  date: "ఆదివారం, 18 జనవరి 2027 • ముహూర్తం: ఉదయం 10:30",
  venue: "శ్రీ లక్ష్మీ వెంకటేశ్వర ఫంక్షన్ హాల్",
  address: "పూర్తి చిరునామా, నగరం, తెలంగాణ",
  mapQuery: "Sri Lakshmi Venkateswara Function Hall, Hyderabad, Telangana"
};


// ==========================================
// TELUGU AND ENGLISH INVITATION MESSAGES
// ==========================================

const WORDS = {
  te: {
    kids: "రండి రండి మా పెళ్లికి రండి!\nమా అక్కయ్య, అన్నయ్యల పెళ్లి పండుగకు\nమీరందరూ తప్పకుండా విచ్చేయాలి!\nవధూవరులను ఆశీర్వదించి మా ఆనందాన్ని రెట్టింపు చేయండి!",
    hint: "మా చిన్నారుల ఆహ్వానాన్ని స్వీకరించండి!",
    parrot: "చిలుక శుభలేఖను తీసుకొస్తోంది…"
  },

  en: {
    kids: "Come, come, join our wedding celebration!\nOur dear sister and brother are getting married.\nPlease come and bless the happy couple!\nYour presence will make our day special.",
    hint: "Our little hosts are delighted to welcome you!",
    parrot: "Our parrot is bringing your auspicious invitation…"
  }
};


// ==========================================
// INITIAL SETTINGS
// ==========================================

let lang = localStorage.getItem("wedding-language") || "te";

let photos = [];
let photoIndex = 0;
let doorOpened = false;
let parrotStarted = false;

const $ = id => document.getElementById(id);


// ==========================================
// LANGUAGE SWITCHING
// ==========================================

function applyLanguage() {

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-te][data-en]").forEach(el => {
    el.innerHTML = el.dataset[lang];
  });

  document.querySelectorAll("[data-language]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.language === lang
    );
  });

}

function changeLanguage(next) {

  if (next === lang) return;

  localStorage.setItem("wedding-language", next);

  // Reload the entire invitation from the beginning
  location.reload();

}

document.querySelectorAll("[data-language]").forEach(button => {

  button.addEventListener("click", () => {
    changeLanguage(button.dataset.language);
  });

});

applyLanguage();

window.scrollTo(0, 0);


// ==========================================
// DISPLAY WEDDING DETAILS
// ==========================================

$("brideName").textContent = WEDDING.bride;

$("groomName").textContent = WEDDING.groom;

$("fortuneDate").textContent = WEDDING.date;

$("fortuneVenue").textContent = WEDDING.venue;

$("fortuneAddress").textContent = WEDDING.address;

$("mapLink").href =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(WEDDING.mapQuery || WEDDING.address);


// ==========================================
// SMOOTH SECTION REVEAL WHILE SCROLLING
// ==========================================

const observer = new IntersectionObserver(

  entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  },

  { threshold: 0.12 }

);

document.querySelectorAll(".reveal").forEach(section => {

  observer.observe(section);

});


// ==========================================
// BACKGROUND MUSIC - CONTINUOUS LOOP
// ==========================================

$("musicToggle").addEventListener("click", async () => {

  const audio = $("weddingMusic");

  try {

    if (audio.paused) {

      await audio.play();

      $("musicToggle").classList.add("playing");

      $("musicLabel").textContent =
        lang === "te"
          ? "సంగీతం ఆన్‌లో ఉంది"
          : "Music playing";

    } else {

      audio.pause();

      $("musicToggle").classList.remove("playing");

      $("musicLabel").textContent =
        lang === "te"
          ? "సంగీతం వినండి"
          : "Play music";

    }

  } catch (error) {

    alert(
      lang === "te"
        ? "assets/wedding-music.mp3 ఫైల్‌ను జోడించండి."
        : "Please add assets/wedding-music.mp3 to your assets folder."
    );

  }

});


// ==========================================
// CHILDREN AND GRAND TEMPLE DOOR
// ==========================================

function openDoors() {

  if (doorOpened) return;

  doorOpened = true;

  // Open both temple doors
  document.querySelectorAll(".door-leaf").forEach(door => {

    door.classList.add("open");

  });

  // Hide the peeking children
  document.querySelector(".peeking-kids").style.opacity = "0";

  // Children welcome guests
  $("kidsReveal").classList.add("show");

  // Display invitation message
  $("doorHint").textContent = WORDS[lang].hint;

  $("kidsMessage").textContent = WORDS[lang].kids;

  // Show replay button
  $("replayKids").hidden = false;

}

$("doorButton").addEventListener("click", openDoors);

$("doorButtonRight").addEventListener("click", openDoors);


// Replay children's invitation
$("replayKids").addEventListener("click", () => {

  $("kidsMessage").textContent = WORDS[lang].kids;

});


// ==========================================
// PARROT ASTROLOGY INTERACTION
// ==========================================

$("cageButton").addEventListener("click", () => {

  if (parrotStarted) return;

  parrotStarted = true;

  // Open the cage
  $("cage").classList.add("open");

  // Display initial message
  $("parrotHint").textContent = WORDS[lang].parrot;

  // Parrot flies towards the invitation card
  setTimeout(() => {

    // Reveal the wedding details
    $("fortuneCard").classList.add("show");

    $("parrotHint").textContent =
      lang === "te"
        ? "మీ శుభ ముహూర్త వివరాలు ఇవిగో!"
        : "Here are your auspicious wedding details!";

  }, 1450);

});


// ==========================================
// COUPLE PHOTO GALLERY
// ==========================================

$("galleryUpload").addEventListener("change", async event => {

  for (const file of [...event.target.files]) {

    if (!file.type.startsWith("image/")) continue;

    photos.push(URL.createObjectURL(file));

  }

  renderGallery();

});


function renderGallery() {

  const gallery = $("gallery");

  gallery.innerHTML = "";

  photos.forEach((src, index) => {

    const image = document.createElement("img");

    image.src = src;

    image.alt = "Couple photograph " + (index + 1);

    image.addEventListener("click", () => {

      openPhoto(index);

    });

    gallery.appendChild(image);

  });

  if (!photos.length) {

    gallery.textContent =
      lang === "te"
        ? "వధూవరుల ఫోటోలు ఇక్కడ కనిపిస్తాయి."
        : "Couple photographs will appear here.";

  }

}


// ==========================================
// FULL SCREEN PHOTO VIEWER
// ==========================================

function openPhoto(index) {

  photoIndex = index;

  $("lightboxImage").src = photos[index];

  $("lightbox").hidden = false;

}


function closePhoto() {

  $("lightbox").hidden = true;

}


$("lightboxClose").addEventListener("click", closePhoto);


$("lightbox").addEventListener("click", event => {

  if (event.target === $("lightbox")) {

    closePhoto();

  }

});


// Previous photograph
$("prevPhoto").addEventListener("click", () => {

  photoIndex =
    (photoIndex - 1 + photos.length) % photos.length;

  $("lightboxImage").src = photos[photoIndex];

});


// Next photograph
$("nextPhoto").addEventListener("click", () => {

  photoIndex =
    (photoIndex + 1) % photos.length;

  $("lightboxImage").src = photos[photoIndex];

});

