/*
  CUSTOMIZE YOUR INVITATION HERE.
  Replace the sample names, date, venue and address below.
*/
const WEDDING = {
  bride: "Bride's Name",
  groom: "Groom's Name",
  family: "Together with our families",
  date: "Sunday, 18 January 2027 • Muhurtham: 10:30 AM",
  venue: "Sri Lakshmi Venkateswara Function Hall",
  address: "Add full venue address, city, Telangana, India",
  mapQuery: "Sri Lakshmi Venkateswara Function Hall, Hyderabad, Telangana, India"
};

const TEXT = {
  en: {
    child: "Come, come! Please join our wedding celebration!\\nOur dear sister and brother are getting married.\\nDo come and bless the happy couple!\\nYour presence will make our day special.",
    childCaption: "మా పెళ్లికి మీరందరూ రావాలి!",
    doorOne: "Knock, knock… Who is there?",
    doorTwo: "Our little hosts are here to welcome you!",
    parrot: "Our wedding day is {date}.\\nVenue: {venue}\\nWe can't wait to celebrate with you!",
    bell: "శుభమస్తు! May this celebration be filled with joy, love and blessings.",
    lotus: "A beautiful new journey begins…\\n{bride} ♥ {groom}"
  },
  te: {
    child: "రండి రండి! మా పెళ్లి వేడుకకు రండి!\\nమా అక్కయ్య, అన్నయ్యల పెళ్లి పండుగకు\\nమీరందరూ తప్పకుండా విచ్చేయాలి!\\nవధూవరులను ఆశీర్వదించి మా ఆనందాన్ని రెట్టింపు చేయండి!",
    childCaption: "రండి రండి… మా పెళ్లికి రండి!",
    doorOne: "టక్ టక్… ఎవరూ ఉన్నారా?",
    doorTwo: "మిమ్మల్ని ఆహ్వానించడానికి మా చిన్నారులు వచ్చేశారు!",
    parrot: "వివాహ తేదీ: {date}\\nవేదిక: {venue}\\nమీ రాక కోసం ఎదురుచూస్తున్నాము!",
    bell: "శుభమస్తు! మీ అందరి ఆశీస్సులతో ఈ వేడుక ఆనందంగా జరగాలని కోరుకుంటున్నాము.",
    lotus: "ఒక అందమైన కొత్త ప్రయాణానికి శ్రీకారం…\\n{bride} ♥ {groom}"
  }
};

let language = "en";
let doorStage = 0;
let galleryItems = [];
let activePhoto = 0;

const $ = (id) => document.getElementById(id);
const safe = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function applyWeddingDetails() {
  $("brideName").textContent = WEDDING.bride;
  $("groomName").textContent = WEDDING.groom;
  $("familyLine").textContent = WEDDING.family;
  $("weddingDate").textContent = WEDDING.date;
  $("venueName").textContent = WEDDING.venue;
  $("venueAddress").textContent = WEDDING.address;
  $("mapLink").href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(WEDDING.mapQuery || WEDDING.address)}`;
}
applyWeddingDetails();

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next === "te" ? "te" : "en";
  document.querySelectorAll("[data-en][data-te]").forEach(el => {
    const value = el.dataset[next];
    if (value !== undefined) el.innerHTML = value;
  });
  document.querySelectorAll(".language-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.language === next));
  if (doorStage >= 2) showChildrenMessage(false);
  if (!$("parrotReveal").hidden) revealParrot();
  if (!$("bellReveal").hidden) revealBell();
  if (!$("lotusReveal").hidden) revealLotus();
}
document.querySelectorAll(".language-btn").forEach(btn => btn.addEventListener("click", () => setLanguage(btn.dataset.language)));

function speak(text) {
  if (!("speechSynthesis" in window)) {
    showToast(language === "te" ? "ఈ బ్రౌజర్‌లో వాయిస్ సపోర్ట్ లేదు. సందేశాన్ని చదవండి." : "Voice is not supported in this browser. Please read the message.");
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text.replace(/\n/g, ". "));
  utterance.lang = language === "te" ? "te-IN" : "en-IN";
  utterance.rate = language === "te" ? 0.82 : 0.9;
  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(v => v.lang.toLowerCase().startsWith(language === "te" ? "te" : "en-in")) ||
                    voices.find(v => v.lang.toLowerCase().startsWith(language === "te" ? "te" : "en"));
  if (preferred) utterance.voice = preferred;
  window.speechSynthesis.speak(utterance);
}
function showToast(message) {
  const toast = $("toast"); toast.textContent = message; toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}
function showChildrenMessage(shouldSpeak = true) {
  const message = TEXT[language].child.replace(/\\n/g, "\n");
  $("spokenMessage").textContent = message;
  $("childrenCaption").textContent = TEXT[language].childCaption;
  $("doorInstruction").textContent = TEXT[language].doorTwo;
  $("replayChildren").hidden = false;
  if (shouldSpeak) speak(message);
}
$("doorButton").addEventListener("click", () => {
  doorStage++;
  if (doorStage === 1) {
    $("doorButton").classList.add("knock");
    $("doorInstruction").textContent = TEXT[language].doorOne;
    $("doorButton").animate([{transform:"translateX(0)"},{transform:"translateX(-4px)"},{transform:"translateX(4px)"},{transform:"translateX(0)"}],{duration:450});
    showToast(language === "te" ? "టక్… టక్…!" : "Knock… knock…!");
  } else {
    $("doorButton").classList.add("open");
    $("children").classList.add("show");
    showChildrenMessage(true);
  }
});
$("replayChildren").addEventListener("click", () => showChildrenMessage(true));

function revealParrot() {
  const template = TEXT[language].parrot;
  $("parrotReveal").textContent = template
    .replace("{date}", WEDDING.date).replace("{venue}", WEDDING.venue + " — " + WEDDING.address);
  $("parrotReveal").hidden = false;
}
$("parrotButton").addEventListener("click", () => {
  revealParrot();
  $("parrotButton").animate([{transform:"translateY(0) rotate(0)"},{transform:"translateY(-20px) rotate(-12deg)"},{transform:"translateY(0) rotate(0)"}],{duration:650});
  speak(language === "te" ? "చిలుక తెచ్చిన శుభవార్త! " + $("parrotReveal").textContent : "A message from our parrot! " + $("parrotReveal").textContent);
});
function revealBell() {
  $("bellReveal").textContent = TEXT[language].bell;
  $("bellReveal").hidden = false;
}
$("bellButton").addEventListener("click", () => {
  $("bellButton").classList.remove("ring"); void $("bellButton").offsetWidth; $("bellButton").classList.add("ring");
  revealBell(); speak(TEXT[language].bell);
});
function revealLotus() {
  $("lotusReveal").textContent = TEXT[language].lotus.replace("{bride}", WEDDING.bride).replace("{groom}", WEDDING.groom);
  $("lotusReveal").hidden = false;
}
$("lotusButton").addEventListener("click", () => {
  $("lotusButton").classList.remove("bloom"); void $("lotusButton").offsetWidth; $("lotusButton").classList.add("bloom");
  revealLotus(); speak($("lotusReveal").textContent);
});

// Photo gallery: images selected here are stored in this browser using localStorage.
// For a public link, put the image files in assets/gallery and use the README's public-gallery method.
const STORAGE_KEY = "teluguWeddingGallery_v1";
function loadStoredPhotos() {
  try { galleryItems = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch { galleryItems = []; }
  renderGallery();
  const cover = localStorage.getItem("teluguWeddingCover_v1");
  if (cover) setCover(cover);
}
function setCover(src) {
  $("coverImage").src = src; $("coverImage").hidden = false; $("coverPlaceholder").hidden = true;
}
$("coverUpload").addEventListener("change", async (event) => {
  const file = event.target.files[0]; if (!file) return;
  const data = await compressImage(file, 1500, .82);
  try { localStorage.setItem("teluguWeddingCover_v1", data); setCover(data); showToast("Cover photo added on this device."); }
  catch { showToast("Image is too large for browser storage. Use the public gallery method in README."); }
  event.target.value = "";
});
$("galleryUpload").addEventListener("change", async (event) => {
  const files = [...event.target.files];
  for (const file of files) {
    if (!file.type.startsWith("image/")) continue;
    galleryItems.push(await compressImage(file, 1200, .78));
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(galleryItems));
    renderGallery(); showToast("Photos added to this browser.");
  } catch {
    galleryItems = galleryItems.slice(0, Math.max(0, galleryItems.length - files.length));
    showToast("Browser storage is full. Use smaller images or the public gallery method in README.");
  }
  event.target.value = "";
});
function compressImage(file, maxWidth, quality) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale); canvas.height = Math.round(img.height * scale);
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject; img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
function renderGallery() {
  const grid = $("galleryGrid"); grid.innerHTML = "";
  if (!galleryItems.length) {
    const empty = document.createElement("div"); empty.className = "gallery-empty";
    empty.textContent = language === "te" ? "మీరు జోడించిన ఫోటోలు ఇక్కడ కనిపిస్తాయి." : "Your uploaded pictures will appear here. Tap any picture to view it larger.";
    grid.appendChild(empty); return;
  }
  galleryItems.forEach((src, index) => {
    const img = document.createElement("img"); img.src = src; img.alt = `Couple memory ${index + 1}`;
    img.loading = "lazy"; img.addEventListener("click", () => openLightbox(index)); grid.appendChild(img);
  });
}
function openLightbox(index) {
  activePhoto = index; updateLightbox(); $("lightbox").hidden = false; document.body.style.overflow = "hidden";
}
function updateLightbox() {
  $("lightboxImage").src = galleryItems[activePhoto];
  $("lightboxCount").textContent = `${activePhoto + 1} / ${galleryItems.length}`;
}
function closeLightbox() { $("lightbox").hidden = true; document.body.style.overflow = ""; }
$("lightboxClose").addEventListener("click", closeLightbox);
$("lightbox").addEventListener("click", e => { if (e.target === $("lightbox")) closeLightbox(); });
$("lightboxPrev").addEventListener("click", () => { activePhoto = (activePhoto - 1 + galleryItems.length) % galleryItems.length; updateLightbox(); });
$("lightboxNext").addEventListener("click", () => { activePhoto = (activePhoto + 1) % galleryItems.length; updateLightbox(); });
document.addEventListener("keydown", e => {
  if ($("lightbox").hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") $("lightboxPrev").click();
  if (e.key === "ArrowRight") $("lightboxNext").click();
});
loadStoredPhotos();
