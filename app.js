let allProducts = [];

// 1. JSON verisini çek
async function loadProducts() {
  try {
    const response = await fetch('./products.json');
    allProducts = await response.json();
    updateStats(allProducts);
    renderCatalog(allProducts);
  } catch (error) {
    console.error("Ürünler yüklenirken hata oluştu:", error);
  }
}

// 2. En ucuz marketi ve fiyatı hesapla
function getCheapestInfo(prices) {
  let cheapestMarket = "";
  let minPrice = Infinity;

  for (const [market, price] of Object.entries(prices)) {
    if (price !== null && price < minPrice) {
      minPrice = price;
      cheapestMarket = market.toUpperCase();
    }
  }
  return { market: cheapestMarket, price: minPrice };
}

// 3. Üst sayaçları güncelle (Ürün Çeşidi, Marka, Kategori)
function updateStats(products) {
  const uniqueBrands = new Set(products.map(p => p.brand));
  const uniqueCategories = new Set(products.map(p => p.category));

  // HTML'deki ilgili sayaç ID'lerine göre güncelleyin
  document.getElementById('stat-products').textContent = products.length;
  document.getElementById('stat-brands').textContent = uniqueBrands.size;
  document.getElementById('stat-categories').textContent = uniqueCategories.size;
}

// 4. Kataloğu ekrana bas
function renderCatalog(products) {
  const container = document.getElementById('catalog-container');
  container.innerHTML = '';

  products.forEach(product => {
    const cheapest = getCheapestInfo(product.prices);
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
      <span class="badge">${product.brand} · ${product.category}</span>
      <h3>${product.name}</h3>
      <p class="price">En Ucuz: <strong>${cheapest.price.toFixed(2)} ₺</strong> (${cheapest.market})</p>
    `;
    container.appendChild(card);
  });
}

// 5. "Bana Bir Şey Öner" fonksiyonu
function suggestRandomProduct() {
  if (allProducts.length === 0) return;
  const randomIndex = Math.floor(Math.random() * allProducts.length);
  const selected = allProducts[randomIndex];
  const cheapest = getCheapestInfo(selected.prices);
  
  alert(`Bugünkü Önerin: ${selected.name} — En ucuz ${cheapest.market}'da (${cheapest.price.toFixed(2)} ₺)`);
}

document.addEventListener('DOMContentLoaded', loadProducts);
