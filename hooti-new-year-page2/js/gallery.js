// Loads images/gallery/photo1, photo2, photo3 ... automatically.
const MAX_PHOTOS = 40;
const TYPES = ["jpg", "jpeg", "png", "JPG"];

const gift = document.getElementById("gift");
const gallery = document.getElementById("gallery");
const viewer = document.getElementById("viewer");
const viewerImage = document.getElementById("viewerImage");

document.getElementById("loveTitle").textContent = LOVE.title;
document.getElementById("message").textContent = LOVE.message;
gift.textContent = LOVE.giftButton;

// Returns the address of a photo, or null if that number doesn't exist
function findPhoto(number, type = 0) {
  if (type === TYPES.length) return Promise.resolve(null);
  return new Promise((resolve) => {
    const test = new Image();
    test.onload = () => resolve(test.src);
    test.onerror = () => resolve(findPhoto(number, type + 1));
    test.src = `images/gallery/photo${number}.${TYPES[type]}`;
  });
}

gift.addEventListener("click", async () => {
  gift.disabled = true;
  const found = await Promise.all(
    Array.from({ length: MAX_PHOTOS }, (_, i) => findPhoto(i + 1))
  );
  const photos = found.filter(Boolean);

  if (photos.length === 0) {
    gallery.textContent = LOVE.noPhotos;
    gift.disabled = false; // can try again
  } else {
    gallery.textContent = "";
    photos.forEach((address, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "photo";
      card.style.animationDelay = i * 0.15 + "s";
      const image = document.createElement("img");
      image.src = address;
      image.alt = "Our memory " + (i + 1);
      card.appendChild(image);
      card.addEventListener("click", () => {
        viewerImage.src = address;
        viewerImage.alt = image.alt;
        viewer.showModal();
      });
      gallery.appendChild(card);
    });
    gift.hidden = true;
  }
  gallery.hidden = false;
  gallery.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// Tapping outside the large photo closes it
viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });
