# Telugu Traditional Wedding Invitation

A mobile-first bilingual (English / Telugu) wedding invitation website with:
- Telugu traditional maroon, antique-gold and cream visual theme
- English / తెలుగు language CTAs
- Interactive door: tap once to knock, tap again to reveal the children
- Telugu voice narration using the browser's speech synthesis (voice availability depends on the visitor's device/browser)
- Clickable parrot to reveal date and venue
- Temple bell blessing and lotus name reveal
- Combined couple photo gallery with full-screen viewer
- Google Maps directions link
- Responsive layout and reduced-motion support

## 1. Personalize the invitation

Open `script.js` and edit the `WEDDING` object near the top:

```js
const WEDDING = {
  bride: "Bride's Name",
  groom: "Groom's Name",
  family: "Together with our families",
  date: "Sunday, 18 January 2027 • Muhurtham: 10:30 AM",
  venue: "Sri Lakshmi Venkateswara Function Hall",
  address: "Full venue address, city, Telangana, India",
  mapQuery: "Venue name, city, Telangana, India"
};
```

Replace every sample value with the confirmed details. The sample date and venue are placeholders; do not publish them without changing them.

To customize the Telugu/English children's invitation wording, edit `TEXT.en.child` and `TEXT.te.child` in the same file.

## 2. Add the couple's photographs

### Quick preview on your own device
1. Open `index.html` in a modern browser.
2. Use **Add cover photo** and **Add photos**.
3. The website stores these photos in that browser on that device.

**Important:** Browser uploads are local to that device. They do not automatically become visible to people opening your public GitHub Pages link. Use the public gallery method below before sharing the link.

### Publish photos so everyone can see them
1. Create a folder named `assets/gallery`.
2. Copy optimized JPG/WebP photos into it, for example:
   - `assets/gallery/couple-cover.jpg`
   - `assets/gallery/couple-01.jpg`
   - `assets/gallery/couple-02.jpg`
3. In `index.html`, replace the cover placeholder with:
   ```html
   <img id="coverImage" src="assets/gallery/couple-cover.jpg" alt="Bride and groom">
   ```
   and remove the `hidden` attribute from that image. You can keep the placeholder hidden.
4. In `script.js`, add the following after the `galleryItems` declaration:
   ```js
   const PUBLIC_GALLERY = [
     "assets/gallery/couple-01.jpg",
     "assets/gallery/couple-02.jpg",
     "assets/gallery/couple-03.jpg"
   ];
   ```
5. Replace the existing `loadStoredPhotos()` function with:
   ```js
   function loadStoredPhotos() {
     galleryItems = PUBLIC_GALLERY;
     renderGallery();
     const cover = $("coverImage");
     cover.src = "assets/gallery/couple-cover.jpg";
     cover.hidden = false;
     $("coverPlaceholder").hidden = true;
   }
   ```
   Keep the existing `renderGallery()` and lightbox functions.
6. Add the image files and updated code to GitHub and publish. The images will then be available to all visitors.

Use compressed copies of photos (ideally around 200–500 KB each) so the invitation loads quickly on mobile. Get permission from the couple before publishing personal photographs.

## 3. Preview locally

You can double-click `index.html` to preview. For a more reliable local preview, use VS Code:
1. Open this folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.

## 4. Publish free with GitHub Pages

1. Sign in or create an account at https://github.com.
2. Click **New repository**.
3. Name it `wedding-invitation`.
4. Set it to **Public** and create the repository.
5. Upload `index.html`, `styles.css`, `script.js`, `README.md` and the `assets` folder. Keep the folder structure unchanged.
6. Open the repository's **Settings**.
7. Select **Pages** from the left menu.
8. Under **Build and deployment**, choose **Deploy from a branch**.
9. Select branch `main` and folder `/ (root)`, then click **Save**.
10. Wait for the Pages deployment to finish. GitHub will show the public website URL, usually:
    `https://YOUR-USERNAME.github.io/wedding-invitation/`
11. Open the URL on a phone using mobile data to verify it. Share that link through WhatsApp.

GitHub Pages is public hosting: anyone with the URL can view the invitation, and the repository's source files may also be publicly accessible. Do not upload private documents or sensitive information.

## 5. Telugu voice narration notes

The website uses the browser's built-in `speechSynthesis` voice. Telugu voice support varies by device, browser and installed language voices. Test on a few Android and iPhone devices. If a device has no Telugu voice, the Telugu invitation text still appears on screen. For consistent voice quality on every device, record a Telugu narration as an MP3 and host it in the `assets` folder.

## 6. Before sharing checklist

- [ ] Replace bride and groom names
- [ ] Confirm the wedding date and muhurtham
- [ ] Confirm venue name, full address and Maps search
- [ ] Add the public couple photographs
- [ ] Review Telugu wording with family
- [ ] Test English and Telugu buttons
- [ ] Test door, parrot, bell and lotus on a phone
- [ ] Test map link and gallery
- [ ] Check the public link on mobile data
