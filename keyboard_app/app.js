const images = [
    "https://placehold.co/800x500/1e40af/fff?text=1",
    "https://placehold.co/800x500/0f766e/fff?text=2",
    "https://placehold.co/800x500/ea580c/fff?text=3",
    "https://placehold.co/800x500/6b21a8/fff?text=4",
    "https://placehold.co/800x500/9f1239/fff?text=5",
    "https://placehold.co/800x500/15803d/fff?text=6",
    "https://placehold.co/800x500/1f2937/fff?text=7",
    "https://placehold.co/800x500/0f172a/fff?text=8",
    "https://placehold.co/800x500/9333ea/fff?text=9"
];

const commands = [
    "Next image",
    "Previous image",
    "Open modal",
    "Close modal",
    "Toggle slideshow"
];

const mainImage = document.getElementById("mainImage");
const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const thumbs = document.getElementById("thumbs");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const openModalBtn = document.getElementById("openModal");
const closeModalBtn = document.getElementById("closeModal");
const toggleSlideBtn = document.getElementById("toggleSlide");

const palette = document.getElementById("commandPalette");
const commandInput = document.getElementById("commandInput");
const commandList = document.getElementById("commandList");

let currentIndex = 0;
let slideTimer = null;
let commandIndex = 0;

function renderThumbs() {
    thumbs.innerHTML = "";
    images.forEach((src, index) => {
        const img = document.createElement("img");
        img.src = src;
        img.alt = "Thumb " + (index + 1);
        img.className = index === currentIndex ? "active" : "";
        img.addEventListener("click", () => setImage(index));
        thumbs.appendChild(img);
    });
}

function setImage(index) {
    currentIndex = (index + images.length) % images.length;
    mainImage.src = images[currentIndex];
    mainImage.alt = "Image " + (currentIndex + 1);
    renderThumbs();
}

function openModal() {
    modalImage.src = images[currentIndex];
    modal.classList.remove("hidden");
}

function closeModal() {
    modal.classList.add("hidden");
}

function toggleSlideshow() {
    if (slideTimer) {
        clearInterval(slideTimer);
        slideTimer = null;
        toggleSlideBtn.textContent = "Play";
        return;
    }
    slideTimer = setInterval(() => setImage(currentIndex + 1), 1500);
    toggleSlideBtn.textContent = "Pause";
}

function openPalette() {
    palette.classList.remove("hidden");
    commandInput.value = "";
    commandIndex = 0;
    renderCommands();
    commandInput.focus();
}

function closePalette() {
    palette.classList.add("hidden");
}

function renderCommands() {
    const keyword = commandInput.value.trim().toLowerCase();
    const filtered = commands.filter(cmd => cmd.toLowerCase().includes(keyword));
    commandList.innerHTML = "";
    filtered.forEach((cmd, index) => {
        const li = document.createElement("li");
        li.textContent = cmd;
        if (index === commandIndex) li.classList.add("active");
        commandList.appendChild(li);
    });
}

function applyCommand() {
    const items = commandList.querySelectorAll("li");
    const selected = items[commandIndex];
    if (!selected) return;
    const value = selected.textContent;

    if (value === "Next image") setImage(currentIndex + 1);
    if (value === "Previous image") setImage(currentIndex - 1);
    if (value === "Open modal") openModal();
    if (value === "Close modal") closeModal();
    if (value === "Toggle slideshow") toggleSlideshow();
    closePalette();
}

prevBtn.addEventListener("click", () => setImage(currentIndex - 1));
nextBtn.addEventListener("click", () => setImage(currentIndex + 1));
openModalBtn.addEventListener("click", openModal);
closeModalBtn.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
toggleSlideBtn.addEventListener("click", toggleSlideshow);

commandInput.addEventListener("input", () => {
    commandIndex = 0;
    renderCommands();
});

commandInput.addEventListener("keydown", (e) => {
    const items = commandList.querySelectorAll("li");
    if (e.key === "ArrowDown") {
        commandIndex = Math.min(commandIndex + 1, items.length - 1);
        renderCommands();
    }
    if (e.key === "ArrowUp") {
        commandIndex = Math.max(commandIndex - 1, 0);
        renderCommands();
    }
    if (e.key === "Enter") {
        applyCommand();
    }
    if (e.key === "Escape") {
        closePalette();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openPalette();
        return;
    }

    if (!palette.classList.contains("hidden")) return;

    if (e.key === "ArrowLeft") setImage(currentIndex - 1);
    if (e.key === "ArrowRight") setImage(currentIndex + 1);

    if (e.key >= "1" && e.key <= "9") {
        const index = Number(e.key) - 1;
        if (index < images.length) setImage(index);
    }

    if (e.key === " ") toggleSlideshow();
    if (e.key === "Escape") closeModal();
});

setImage(0);
renderCommands();
