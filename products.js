const products = [
  { name: "Laptop", category: "tech", price: 1950 },
  { name: "Airpods", category: "tech", price: 1500 },
  { name: "JavaScript Book", category: "books", price: 300 },
  { name: "Python Book", category: "books", price: 450 },
  { name: "Jeans", category: "clothing", price: 60 },
  { name: "T-Shirt", category: "clothing", price: 50 }
];

const categoryEl = document.getElementById("category");
const priceRangeEl = document.getElementById("priceRange");
const priceValueEl = document.getElementById("priceValue");
const sortEl = document.getElementById("sort");
const productListEl = document.getElementById("productList");

function renderProducts(items) {
  productListEl.innerHTML = "";
  if (items.length === 0) {
    const noProdMsg = document.createElement("p");
    noProdMsg.textContent = "No products found";
    noProdMsg.style.color = "#b0e7f9";
    noProdMsg.style.fontWeight = "700";
    noProdMsg.style.textAlign = "center";
    noProdMsg.style.marginTop = "30px";
    productListEl.appendChild(noProdMsg);
    return;
  }

  items.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.tabIndex = 0;  
    card.innerHTML = `
      <h3>${p.name}</h3>
      <p>Category: ${p.category}</p>
      <p>Price: $${p.price}</p>`;
    productListEl.appendChild(card);
  });
}

function applyFilters() {
  let filtered = products.filter(p => 
    (categoryEl.value === "all" || p.category === categoryEl.value) &&
    p.price <= Number(priceRangeEl.value)
  );

  if (sortEl.value === "priceLow") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortEl.value === "priceHigh") {
    filtered.sort((a, b) => b.price - a.price);
  }

  renderProducts(filtered);
}

categoryEl.addEventListener("change", applyFilters);

priceRangeEl.addEventListener("input", () => {
  priceValueEl.textContent = priceRangeEl.value;
  applyFilters();
});

sortEl.addEventListener("change", applyFilters);

window.onload = () => {
  priceValueEl.textContent = priceRangeEl.value;
  renderProducts(products);
};