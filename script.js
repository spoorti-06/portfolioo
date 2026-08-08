// ---------- Toolkit skills ----------
const skills = [
  { name: "Python", desc: "The everyday language for cleaning, modeling and automating everything the data touches." },
  { name: "SQL", desc: "Querying, joining and shaping raw tables into answers stakeholders can actually use." },
  { name: "Power BI", desc: "Building dashboards that make KPIs easier to understand and act on." },
  { name: "Excel", desc: "The fast lane for quick cuts of data, pivot tables and first-pass exploration." },
  { name: "Pandas", desc: "Wrangling messy datasets into tidy, analysis-ready frames." },
  { name: "NumPy", desc: "The numerical backbone behind every model and calculation." },
  { name: "Scikit-learn", desc: "Turning cleaned data into predictive models that hold up outside the notebook." },
  { name: "MySQL", desc: "Storing and serving structured data behind the projects that need it." },
  { name: "Power Query", desc: "Shaping and transforming data before it ever reaches a dashboard." },
  { name: "DAX", desc: "Writing the measures that turn flat tables into live business logic." },
  { name: "Git", desc: "Keeping every version of every project traceable and recoverable." },
  { name: "TensorFlow", desc: "Training and evaluating deep learning models, like the food freshness classifier." },
  { name: "EDA", desc: "The first conversation with any dataset — patterns, gaps and outliers." },
  { name: "RCA", desc: "Tracing a business symptom back to its actual root cause in the data." },
  { name: "Data Modeling", desc: "Structuring data so relationships hold up under real reporting pressure." },
  { name: "Trend Analysis", desc: "Reading direction and momentum in the numbers over time." },
];

const skillGrid = document.getElementById("skillGrid");
const detailName = document.getElementById("detailName");
const detailDesc = document.getElementById("detailDesc");
const detailIdx = document.getElementById("detailIdx");
const ghostNum = document.getElementById("ghostNum");

function pad(n) { return String(n).padStart(2, "0"); }

function selectSkill(i) {
  document.querySelectorAll(".skill-item").forEach(el => el.classList.remove("active"));
  document.getElementById(`skill-${i}`).classList.add("active");
  detailName.textContent = skills[i].name;
  detailDesc.textContent = skills[i].desc;
  detailIdx.textContent = pad(i + 1);
  ghostNum.textContent = pad(i + 1);
}

skills.forEach((skill, i) => {
  const el = document.createElement("div");
  el.className = "skill-item";
  el.id = `skill-${i}`;
  el.innerHTML = `<span>${skill.name}</span><span class="num">${pad(i + 1)}</span>`;
  el.addEventListener("click", () => selectSkill(i));
  skillGrid.appendChild(el);
});
selectSkill(0);

// ---------- Hero signal grid ----------
const signalGrid = document.getElementById("signalGrid");
const CELL_COUNT = 72;
const cells = [];

for (let i = 0; i < CELL_COUNT; i++) {
  const c = document.createElement("div");
  c.className = "signal-cell";
  signalGrid.appendChild(c);
  cells.push(c);
}

function randomizeSignal() {
  cells.forEach(c => {
    c.classList.toggle("on", Math.random() < 0.16);
  });
}
randomizeSignal();

const signalPanel = document.getElementById("signalPanel");
let signalInterval = null;
signalPanel.addEventListener("mouseenter", () => {
  signalInterval = setInterval(randomizeSignal, 350);
});
signalPanel.addEventListener("mouseleave", () => {
  clearInterval(signalInterval);
});

// ---------- Photo lightbox ----------
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");

let lightboxImages = [];
let lightboxIndex = 0;
let lightboxBaseCaption = "";

function renderLightbox() {
  lightboxImg.src = lightboxImages[lightboxIndex];
  lightboxImg.alt = lightboxBaseCaption;
  const multi = lightboxImages.length > 1;
  lightboxCaption.textContent = multi
    ? `${lightboxBaseCaption} (${lightboxIndex + 1}/${lightboxImages.length})`
    : lightboxBaseCaption;
  lightboxPrev.style.display = multi ? "" : "none";
  lightboxNext.style.display = multi ? "" : "none";
}

function openLightbox(images, caption) {
  lightboxImages = images;
  lightboxIndex = 0;
  lightboxBaseCaption = caption;
  renderLightbox();
  lightbox.classList.add("open");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxImg.src = "";
}

document.querySelectorAll("[data-img]").forEach(card => {
  card.addEventListener("click", () => openLightbox([card.dataset.img], card.dataset.caption));
});
document.querySelectorAll("[data-imgs]").forEach(card => {
  const images = card.dataset.imgs.split(",").map(s => s.trim());
  card.addEventListener("click", () => openLightbox(images, card.dataset.caption));
});

lightboxPrev.addEventListener("click", e => {
  e.stopPropagation();
  lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
  renderLightbox();
});
lightboxNext.addEventListener("click", e => {
  e.stopPropagation();
  lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
  renderLightbox();
});

lightboxClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") lightboxPrev.click();
  if (e.key === "ArrowRight") lightboxNext.click();
});
