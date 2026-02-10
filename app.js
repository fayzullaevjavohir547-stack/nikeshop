

// ===== SELECTORS =====

const grid = document.querySelector(".grid");
const sortSelect = document.querySelector(".sort select");


// ===== RENDER PRODUCTS =====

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


// ===== SORT FUNCTION =====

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


// ===== FIRST LOAD =====

renderProducts(products);
