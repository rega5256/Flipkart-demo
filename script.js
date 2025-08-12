const products = [
  {id:1, title:"Wireless Bluetooth Headphones", price:1199, cat:"Electronics", rating:4.3, img:"https://picsum.photos/seed/head1/600/400"},
  {id:2, title:"Men's Casual Sneakers", price:2499, cat:"Fashion", rating:4.5, img:"https://picsum.photos/seed/shoe1/600/400"},
  {id:3, title:"Smart LED TV 43 inch", price:25999, cat:"Electronics", rating:4.2, img:"https://picsum.photos/seed/tv1/600/400"},
  {id:4, title:"Women Floral Summer Dress", price:999, cat:"Fashion", rating:4.6, img:"https://picsum.photos/seed/dress1/600/400"},
  {id:5, title:"Gaming Keyboard Mechanical", price:3499, cat:"Electronics", rating:4.4, img:"https://picsum.photos/seed/keyboard1/600/400"},
  {id:6, title:"Stainless Steel Water Bottle", price:499, cat:"Home & Kitchen", rating:4.7, img:"https://picsum.photos/seed/bottle1/600/400"}
  
];

let state = {
  products: [...products],
  activeCategory: null,
  sort: null,
  cart: {}
};

document.addEventListener('DOMContentLoaded', () => {
  populateCategories();
  renderProducts();
  updateCartBadge();
});

function populateCategories(){
  const cats = Array.from(new Set(products.map(p=>p.cat)));
  const container = document.getElementById('categoryList');
  container.innerHTML = '';
  const allBtn = document.createElement('button');
  allBtn.textContent = 'All';
  allBtn.onclick = () => { state.activeCategory = null; applyFilters(); };
  container.appendChild(allBtn);
  cats.forEach(c=>{
    const btn = document.createElement('button');
    btn.textContent = c;
    btn.onclick = () => { state.activeCategory = c; applyFilters(); };
    container.appendChild(btn);
  });
}

function renderProducts(){
  const grid = document.getElementById('productGrid');
  const filtered = getFilteredProducts();
  grid.innerHTML = '';
  document.getElementById('resultsText').textContent = `Showing ${filtered.length} products`;
  if(filtered.length === 0){
    grid.innerHTML = `<div style="padding:20px;background:white;border-radius:12px">No products found</div>`;
    return;
  }
  filtered.forEach(p=>{
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}" />
      <div class="meta">
        <div>
          <div class="name">${p.title}</div>
          <div class="rating">⭐ ${p.rating} • ${p.cat}</div>
        </div>
        <div class="price">₹${p.price}</div>
      </div>
      <div class="actions-row">
        <button class="add" onclick="addToCart(${p.id})">Add to cart</button>
        <button class="wish">♡ Wishlist</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function getFilteredProducts(){
  let list = [...state.products];
  
  // Filter by category
  if(state.activeCategory) list = list.filter(p => p.cat === state.activeCategory);
  
  // Filter by search text
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  if(q){
    list = list.filter(p => (p.title + ' ' + p.cat).toLowerCase().includes(q));
  }
  
  // Sorting
  if(state.sort === 'low') list.sort((a,b)=>a.price-b.price);
  if(state.sort === 'high') list.sort((a,b)=>b.price-a.price);
  if(state.sort === 'popular') list.sort((a,b)=>b.rating-a.rating);
  
  return list;
}

function applyFilters(){
  renderProducts();
}

function sortBy(mode){
  state.sort = mode;
  renderProducts();
}

function addToCart(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  if(!state.cart[id]) state.cart[id] = {product:p, qty:0};
  state.cart[id].qty += 1;
  updateCartBadge();
}

function updateCartBadge(){
  const count = Object.values(state.cart).reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartBadge').textContent = count;
}

function toggleCart(){
  document.getElementById('cartModal').style.display = 'block';
}

function checkout(){
  alert('Checkout not implemented');
}

function resetAll(){
  document.getElementById('searchInput').value = '';
  state.activeCategory = null;
  state.sort = null;
  renderProducts();
}
