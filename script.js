const slides = [
  {
    image: "images/first-light.jpg",
    alt: "Soft morning light over the ocean as waves break along the shore",
    kicker: "BEFORE THE WORLD WAKES",
    title: "Where the day begins",
    description:
      "The first light lands softly. For a little while, the whole shore belongs to the tide.",
  },
  {
    image: "images/open-water.jpg",
    alt: "A deep blue wave rolling beneath a pale open-water horizon",
    kicker: "A LITTLE FARTHER OUT",
    title: "Nothing but blue",
    description:
      "Out past the break, the horizon keeps going. So do we, with nowhere in particular to be.",
  },
  {
    image: "images/cliffside.jpg",
    alt: "A low golden sun setting over calm ocean waves and a quiet beach",
    kicker: "WHEN THE LIGHT TURNS",
    title: "The long way around",
    description:
      "We follow the shoreline until the sky starts keeping its own kind of time.",
  },
  {
    image: "images/last-light.jpg",
    alt: "Warm sunset light spreading across a quiet tropical beach and turquoise water",
    kicker: "SALT ON THE SKIN",
    title: "A place to pause",
    description:
      "The sand holds the warmth of the afternoon. There is no better reason to stay a while.",
  },
  {
    image: "images/coast-road.jpg",
    alt: "The sun sinking behind layers of distant mountains and tree-covered hills",
    kicker: "AND THEN, THE OPEN ROAD",
    title: "Until the sun goes",
    description:
      "We turn inland as evening settles over the hills, already thinking about the way back.",
  },
];

const gallery = document.querySelector("#gallery");
const track = document.querySelector("#gallery-track");
const picker = document.querySelector("#slide-picker");
const title = document.querySelector("#slide-title");
const kicker = document.querySelector("#slide-kicker");
const description = document.querySelector("#slide-description");
const currentSlide = document.querySelector("#current-slide");
const status = document.querySelector("#slide-status");
let activeIndex = 0;

track.replaceChildren(
  ...slides.map((slide, index) => {
    const figure = document.createElement("figure");
    const image = document.createElement("img");
    figure.className = "gallery-slide";
    image.src = slide.image;
    image.alt = slide.alt;
    image.draggable = false;
    if (index > 0) {
      image.loading = "lazy";
    }
    figure.append(image);
    return figure;
  }),
);

const buttons = slides.map((slide, index) => {
  const button = document.createElement("button");
  button.className = "dot-button";
  button.type = "button";
  button.setAttribute("aria-label", `Go to image ${index + 1}: ${slide.title}`);
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => showSlide(index));
  picker.append(button);
  return button;
});

function showSlide(index) {
  activeIndex = (index + slides.length) % slides.length;
  const slide = slides[activeIndex];

  track.style.transform = `translateX(-${activeIndex * 100}%)`;
  kicker.textContent = slide.kicker;
  title.textContent = slide.title;
  description.textContent = slide.description;
  currentSlide.textContent = String(activeIndex + 1).padStart(2, "0");
  status.textContent = `Image ${activeIndex + 1} of ${slides.length}: ${slide.title}`;

  buttons.forEach((button, buttonIndex) => {
    button.setAttribute("aria-pressed", String(buttonIndex === activeIndex));
  });
}

document.querySelector("#previous").addEventListener("click", () => {
  showSlide(activeIndex - 1);
});

document.querySelector("#next").addEventListener("click", () => {
  showSlide(activeIndex + 1);
});

gallery.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showSlide(activeIndex - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showSlide(activeIndex + 1);
  }
});

showSlide(activeIndex);
