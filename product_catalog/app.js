const products = [
    { id: 1, name: "iPhone 16", price: 25990000, category: "phone", image: "https://placehold.co/300x200", rating: 4.5, inStock: true },
    { id: 2, name: "MacBook Pro", price: 45990000, category: "laptop", image: "https://placehold.co/300x200", rating: 4.8, inStock: true },
    { id: 3, name: "AirPods Pro", price: 6990000, category: "accessory", image: "https://placehold.co/300x200", rating: 4.3, inStock: true },
    { id: 4, name: "iPad Air", price: 16990000, category: "tablet", image: "https://placehold.co/300x200", rating: 4.6, inStock: false },
    { id: 5, name: "Samsung S24", price: 22990000, category: "phone", image: "https://placehold.co/300x200", rating: 4.4, inStock: true },
    { id: 6, name: "Dell XPS 15", price: 35990000, category: "laptop", image: "https://placehold.co/300x200", rating: 4.7, inStock: true },
    { id: 7, name: "Galaxy Buds", price: 3490000, category: "accessory", image: "https://placehold.co/300x200", rating: 4.1, inStock: true },
    { id: 8, name: "Xiaomi Pad 6", price: 7990000, category: "tablet", image: "https://placehold.co/300x200", rating: 4.2, inStock: true },
    { id: 9, name: "Pixel 9", price: 19990000, category: "phone", image: "https://placehold.co/300x200", rating: 4.6, inStock: true },
    { id: 10, name: "ThinkPad X1", price: 32990000, category: "laptop", image: "https://placehold.co/300x200", rating: 4.5, inStock: false },
    { id: 11, name: "Logitech MX", price: 2990000, category: "accessory", image: "https://placehold.co/300x200", rating: 4.4, inStock: true },
    { id: 12, name: "Galaxy Tab S9", price: 21990000, category: "tablet", image: "https://placehold.co/300x200", rating: 4.7, inStock: true }
];

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const categoryBar = document.getElementById("categoryBar");
const cartBadge = document.getElementById("cartBadge");
const darkToggle = document.getElementById("darkToggle");
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

let cartCount = 0;
let currentCategory = "all";
let currentSort = "default";

const categories = ["all", ...new Set(products.map(p => p.category))];

function formatMoney(value) {
    return value.toLocaleString("vi-VN") + "d";
}

function renderCategories() {
    categoryBar.innerHTML = "";
    categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = "category-btn" + (cat === currentCategory ? " active" : "");
        btn.textContent = cat;
        btn.dataset.category = cat;
        categoryBar.appendChild(btn);
    });
}

function applyFilters(list) {
    let filtered = list;
    const keyword = searchInput.value.trim().toLowerCase();
    if (keyword) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(keyword));
    }
    if (currentCategory !== "all") {
        filtered = filtered.filter(p => p.category === currentCategory);
    }
    if (currentSort === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
    if (currentSort === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
    if (currentSort === "name-asc") filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    if (currentSort === "rating-desc") filtered = [...filtered].sort((a, b) => b.rating - a.rating);
    return filtered;
}

function renderProducts(list) {
    grid.innerHTML = "";
    list.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";
        card.dataset.id = product.id;

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;

        const name = document.createElement("h3");
        name.textContent = product.name;

        const info = document.createElement("p");
        info.textContent = product.category + " | Rating " + product.rating;

        const price = document.createElement("strong");
        price.textContent = formatMoney(product.price);

        const button = document.createElement("button");
        button.textContent = "Them gio";
        button.addEventListener("click", (e) => {
            e.stopPropagation();
            cartCount += 1;
            cartBadge.textContent = String(cartCount);
        });

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(info);
        card.appendChild(price);
        card.appendChild(button);

        card.addEventListener("click", () => openModal(product));
        grid.appendChild(card);
    });
}

function openModal(product) {
    modalBody.innerHTML = "";
    const title = document.createElement("h2");
    title.textContent = product.name;
    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    img.style.width = "100%";
    img.style.borderRadius = "8px";
    const desc = document.createElement("p");
    desc.textContent = "Category: " + product.category + " | Rating: " + product.rating;
    const price = document.createElement("strong");
    price.textContent = formatMoney(product.price);

    modalBody.appendChild(title);
    modalBody.appendChild(img);
    modalBody.appendChild(desc);
    modalBody.appendChild(price);
    modal.classList.remove("hidden");
}

function closeModal() {
    modal.classList.add("hidden");
}

categoryBar.addEventListener("click", (e) => {
    if (e.target.classList.contains("category-btn")) {
        currentCategory = e.target.dataset.category;
        renderCategories();
        renderProducts(applyFilters(products));
    }
});

searchInput.addEventListener("input", () => {
    renderProducts(applyFilters(products));
});

sortSelect.addEventListener("change", () => {
    currentSort = sortSelect.value;
    renderProducts(applyFilters(products));
});

darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
});

renderCategories();
renderProducts(products);
