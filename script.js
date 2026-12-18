
const productContainer = document.getElementById("products");

function displayProducts(productList) {
  productContainer.innerHTML = "";

  productList.forEach(product => {
    const productCard = document.createElement("div");

    productCard.classList.add("product-card");

    productCard.innerHTML = `
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <p class="price">${product.price} kr</p>
      <button onclick="showProduct(${product.id})">
        Se produkt
      <button onclick="addToCart(${product.id})">
  Legg i handlekurv
</button>
      </button>
    `;

    productContainer.appendChild(productCard);
  });
}

displayProducts(products);

// Handlekurv
let cart = [];

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cartItems");
  const cartCount = document.getElementById("cartCount");
  const cartTotal = document.getElementById("cartTotal");

  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((product, index) => {
    total += product.price;

    cartItems.innerHTML += `
      <p>
        ${product.name} - ${product.price} kr
        <button onclick="removeFromCart(${index})">
          Fjern
        </button>
      </p>
    `;
  });

  cartCount.textContent = cart.length;
  cartTotal.textContent = "Totalt: " + total + " kr";
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCart();
}











function showProduct(id) {
  const product = products.find(p => p.id === id);

  document.getElementById("popupName").textContent = product.name;
  document.getElementById("popupDescription").textContent = product.description;
  document.getElementById("popupPrice").textContent = product.price + " kr";

  document.getElementById("productPopup").style.display = "flex";
}

function closePopup() {
  document.getElementById("productPopup").style.display = "none";
}


// Søker etter produkter når brukeren skriver
function searchProducts() {
  const searchText = document
    .getElementById("searchInput")
    .value.toLowerCase();

  // sjekker hvilke produkter som passer til søket
  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchText)
  );

  // Viser bare produktene som passer til søket
  displayProducts(filteredProducts);
}



// Filtrerer produktene etter valgt kategori
function filterProducts() {
  const category = document.getElementById("categoryFilter").value;

  // Viser alle produkter hvis brukeren velger alle kategorier
  let filteredProducts = products;

  if (category !== "all") {
    filteredProducts = products.filter(product =>
      product.category === category
    );
  }

  // Vis produktene som passer til kategorien
  displayProducts(filteredProducts);
}





// Filtrerer produktene etter valgt kategori
function filterProducts() {
  const category = document.getElementById("categoryFilter").value;

  // Viser alle produkter hvis brukeren velger alle kategorier
  let filteredProducts = products;

  if (category !== "all") {
    filteredProducts = products.filter(product =>
      product.category === category
    );
  }

  // Vis produktene som passer til kategorien
  displayProducts(filteredProducts);
}






// Sorterer produktene etter pris eller navn
function sortProducts() {
  const sortType = document.getElementById("sortFilter").value;

  let sortedProducts = [...products];

  if (sortType === "low") {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortType === "high") {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sortType === "name") {
    sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
  }

  displayProducts(sortedProducts);
}
