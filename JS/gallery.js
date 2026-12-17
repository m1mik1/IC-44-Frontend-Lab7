// Завдання 1. Кожна мініатюра має окремий оригінал і текстовий опис.
const images = [
  {
    preview: "images/misto-small.webp",
    original: "images/misto.webp",
    title: "Місто",
    description: "Вечірнє місто над Дніпром у променях сонця"
  },
  {
    preview: "images/tyhrolovy-small.webp",
    original: "images/tyhrolovy.webp",
    title: "Тигролови",
    description: "Тигр серед густих заростей тайги"
  },
  {
    preview: "images/lisova-small.webp",
    original: "images/lisova.webp",
    title: "Лісова пісня",
    description: "Місяць і вербові гілки над лісовим озером"
  },
  {
    preview: "images/intermezzo-small.webp",
    original: "images/intermezzo.webp",
    title: "Intermezzo",
    description: "Сонце над хвилями золотого збіжжя"
  },
  {
    preview: "images/perehresni-small.webp",
    original: "images/perehresni.webp",
    title: "Перехресні стежки",
    description: "Дві звивисті стежки крізь пагорби"
  },
  {
    preview: "images/tini-small.webp",
    original: "images/tini.webp",
    title: "Тіні забутих предків",
    description: "Смереки на тлі туманних карпатських хребтів"
  },
  {
    preview: "images/more-small.webp",
    original: "images/more.webp",
    title: "На камені",
    description: "Білий вітрильник на темно-синіх хвилях"
  },
  {
    preview: "images/kaidashi-small.webp",
    original: "images/kaidashi.webp",
    title: "Кайдашева сім’я",
    description: "Дозрілі груші на гілках саду"
  },
  {
    preview: "images/zemlia-small.webp",
    original: "images/zemlia.webp",
    title: "Земля",
    description: "Зоране поле під великим червоним сонцем"
  }
];

const gallery = document.querySelector("ul.gallery");
gallery.innerHTML = images.map(({preview, original, title, description}, index) => `
  <li class="gallery-item">
    <a class="gallery-link" href="${original}" data-index="${index}">
      <span class="frame"><img class="gallery-image" src="${preview}"
        data-source="${original}" alt="${description}" width="720" height="480"
        style="height:auto"></span>
      <span class="caption"><small>${String(index + 1).padStart(2, "0")}</small>${title}</span>
    </a>
  </li>`).join("");

// Якщо CDN недоступна, завантажуємо локальну копію тієї самої бібліотеки.
const lightboxReady = new Promise((resolve) => {
  if (window.basicLightbox) return resolve(window.basicLightbox);
  const local = document.createElement("script");
  local.src = "vendor/basicLightbox.min.js";
  local.onload = () => resolve(window.basicLightbox);
  local.onerror = () => resolve(null);
  document.head.append(local);
});

// Один обробник на весь список. Проміжки між ілюстраціями не є посиланнями.
gallery.addEventListener("click", async (event) => {
  const link = event.target.closest("a.gallery-link");
  if (!link || !gallery.contains(link)) return;
  event.preventDefault();
  const { original, title, description } = images[link.dataset.index];
  console.log(link.href);
  const library = await lightboxReady;
  if (!library) {
    location.href = link.href;
    return;
  }
  if (library.visible()) return;

  const modal = library.create(`
    <figure class="light-figure">
      <img src="${original}" alt="${description}">
      <figcaption>«${title}» · ${description}</figcaption>
      <button type="button" aria-label="Закрити">×</button>
    </figure>`, {
    onShow() { document.addEventListener("keydown", handleKey); },
    onClose() {
      document.removeEventListener("keydown", handleKey);
      link.focus({ preventScroll: true });
    }
  });
  const close = modal.element().querySelector("button");
  const dialog = modal.element().querySelector('[role="dialog"]');
  dialog.setAttribute("aria-label", title);
  dialog.setAttribute("aria-modal", "true");
  function handleKey(event) {
    if (event.key === "Escape") modal.close();
    if (event.key === "Tab") {
      event.preventDefault();
      close.focus();
    }
  }
  close.addEventListener("click", () => modal.close());
  modal.show(() => close.focus());
});
