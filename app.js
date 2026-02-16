
const grid = document.querySelector(".grid");
const sortSelect = document.querySelector(".sort select");

const page = document.getElementById("page");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalClose = document.getElementById("modalClose");

function openModal(src, alt = "") {
  modalImg.src = src;
  modalImg.alt = alt || "Preview";
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  page.classList.add("is-blurred");
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  page.classList.remove("is-blurred");

  modalImg.src = "";
  modalImg.alt = "";
}

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

grid.addEventListener("click", (e) => {
  const img = e.target.closest(".card__img img");
  if (!img) return;
  openModal(img.src, img.alt);
});


function renderProducts(items) {
  grid.innerHTML = "";

  items.forEach(product => {
    const card = document.createElement("article");
    card.className = "card";

    card.innerHTML = `
      <div class="card__img">
        <img src="${product.image}" alt="${product.name}">
      </div>

      <div class="card__info">
        <div class="card__name">${product.name}</div>

        <div class="card__meta">
          <span class="muted">${product.type}</span>
          <span class="price">$${product.price}</span>
        </div>

        <div class="card__colors muted">
          ${product.colors} colors
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}


sortSelect.addEventListener("change", () => {
  let sorted = [...products];

  if (sortSelect.value === "Price: Low to High") {
    sorted.sort((a, b) => a.price - b.price);
  }

  if (sortSelect.value === "Price: High to Low") {
    sorted.sort((a, b) => b.price - a.price);
  }

  if (sortSelect.value === "Newest") {
    sorted.reverse();
  }

  renderProducts(sorted);
});


renderProducts(products);
