/* =========================================================
   LUXORA — Application Script
   Sections: DATA, STORAGE, HELPERS, ROUTER, RENDERERS,
   CART/WISHLIST, AUTH, CHECKOUT, ACCOUNT, ADMIN, INIT
========================================================= */

/* ============ SAMPLE PRODUCT DATA ============ */
const IMG = {
  women1:"https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
  women2:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
  women3:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
  women4:"https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=80",
  women5:"https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=800&q=80",
  women6:"https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=80",
  men1:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
  men2:"https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=800&q=80",
  men3:"https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=800&q=80",
  men4:"https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=800&q=80",
  shoes1:"https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80",
  shoes2:"https://images.unsplash.com/photo-1560343090-f0409e92791a?auto=format&fit=crop&w=800&q=80",
  shoes3:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
  shoes4:"https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
  bags1:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
  bags2:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80",
  bags3:"https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=800&q=80",
  bags4:"https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80",
  watch1:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=800&q=80",
  watch2:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80",
  watch3:"https://images.unsplash.com/photo-1519374260233-3136ee34cc9a?auto=format&fit=crop&w=800&q=80",
  jewel1:"https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
  jewel2:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80",
  jewel3:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
};

const PRODUCTS = [
  {id:1,name:"Silk Wrap Midi Dress",category:"Women",price:420,oldPrice:null,images:[IMG.women1,IMG.women3],colors:["#0B0B0A","#B8935B"],sizes:["XS","S","M","L"],rating:4.8,reviewsCount:34,stock:12,desc:"Cut from mulberry silk, this wrap dress falls in a soft bias drape and ties at the waist. A quiet-luxury staple for evenings that ask for ease over effort.",bestSeller:true,newArrival:false,date:"2026-06-01"},
  {id:2,name:"Cashmere Wide-Leg Trousers",category:"Women",price:390,oldPrice:null,images:[IMG.women2,IMG.women4],colors:["#EDE6D6","#1C1A17"],sizes:["XS","S","M","L","XL"],rating:4.6,reviewsCount:21,stock:8,desc:"A fluid, floor-grazing trouser in double-faced cashmere, finished with a hidden hook closure and a single pressed pleat.",bestSeller:false,newArrival:true,date:"2026-07-10"},
  {id:3,name:"Tailored Wool Blazer",category:"Women",price:560,oldPrice:680,images:[IMG.women3,IMG.women5],colors:["#0B0B0A","#6b6459"],sizes:["XS","S","M","L"],rating:4.9,reviewsCount:52,stock:5,desc:"Sharp-shouldered and fully canvassed, this blazer is built the way a bespoke jacket is — with a soft roll lapel and horn buttons.",bestSeller:true,newArrival:false,date:"2026-05-14"},
  {id:4,name:"Ivory Silk Blouse",category:"Women",price:280,oldPrice:null,images:[IMG.women4,IMG.women6],colors:["#F6F1E7"],sizes:["XS","S","M","L"],rating:4.5,reviewsCount:18,stock:15,desc:"A weightless silk blouse with a French seam finish and mother-of-pearl buttons, designed to layer under tailoring or wear alone.",bestSeller:false,newArrival:true,date:"2026-07-18"},
  {id:5,name:"Belted Wool Coat",category:"Women",price:890,oldPrice:null,images:[IMG.women5,IMG.women1],colors:["#1C1A17","#B8935B"],sizes:["S","M","L"],rating:4.9,reviewsCount:40,stock:6,desc:"An investment coat in double-faced wool with a self-belt and dropped shoulder, cut long enough to layer over everything you own.",bestSeller:true,newArrival:false,date:"2026-04-22"},
  {id:6,name:"Pleated Satin Skirt",category:"Women",price:310,oldPrice:370,images:[IMG.women6,IMG.women2],colors:["#0B0B0A"],sizes:["XS","S","M"],rating:4.4,reviewsCount:12,stock:9,desc:"Knife-pleated satin that catches the light with every step, finished at a considered midi length.",bestSeller:false,newArrival:false,date:"2026-03-02"},

  {id:7,name:"Merino Crew Sweater",category:"Men",price:260,oldPrice:null,images:[IMG.men1,IMG.men3],colors:["#1C1A17","#6b6459","#F6F1E7"],sizes:["S","M","L","XL"],rating:4.7,reviewsCount:29,stock:20,desc:"Fine-gauge merino knit in a classic crew, engineered to layer under tailoring without adding bulk.",bestSeller:true,newArrival:false,date:"2026-05-30"},
  {id:8,name:"Two-Piece Wool Suit",category:"Men",price:980,oldPrice:null,images:[IMG.men2,IMG.men4],colors:["#0B0B0A","#1C1A17"],sizes:["S","M","L","XL"],rating:4.9,reviewsCount:47,stock:7,desc:"A half-canvas suit in Italian wool with a soft natural shoulder — the kind of tailoring that disappears into the way you move.",bestSeller:true,newArrival:false,date:"2026-02-10"},
  {id:9,name:"Oxford Cotton Shirt",category:"Men",price:180,oldPrice:220,images:[IMG.men3,IMG.men1],colors:["#F6F1E7","#B8935B"],sizes:["S","M","L","XL"],rating:4.5,reviewsCount:22,stock:25,desc:"A classic Oxford weave shirt with a soft button-down collar and single-needle stitching throughout.",bestSeller:false,newArrival:true,date:"2026-07-05"},
  {id:10,name:"Leather Bomber Jacket",category:"Men",price:750,oldPrice:null,images:[IMG.men4,IMG.men2],colors:["#0B0B0A"],sizes:["M","L","XL"],rating:4.8,reviewsCount:33,stock:6,desc:"Supple lambskin bomber with ribbed cuffs and hem, lined in bemberg for a clean, weightless drape.",bestSeller:false,newArrival:true,date:"2026-07-22"},

  {id:11,name:"Pointed Leather Pumps",category:"Shoes",price:420,oldPrice:null,images:[IMG.shoes1,IMG.shoes3],colors:["#0B0B0A","#B8935B"],sizes:["36","37","38","39","40"],rating:4.6,reviewsCount:38,stock:14,desc:"A sculpted pointed-toe pump in nappa leather with a 90mm heel, balanced for all-day wear.",bestSeller:true,newArrival:false,date:"2026-04-18"},
  {id:12,name:"Suede Chelsea Boots",category:"Shoes",price:480,oldPrice:560,images:[IMG.shoes2,IMG.shoes4],colors:["#1C1A17","#6b6459"],sizes:["39","40","41","42","43"],rating:4.7,reviewsCount:26,stock:10,desc:"Elastic-sided Chelsea boots in brushed suede, built on a leather sole with a stacked block heel.",bestSeller:false,newArrival:false,date:"2026-01-20"},
  {id:13,name:"Minimalist Leather Sneakers",category:"Shoes",price:340,oldPrice:null,images:[IMG.shoes3,IMG.shoes1],colors:["#F6F1E7","#0B0B0A"],sizes:["38","39","40","41","42","43"],rating:4.8,reviewsCount:61,stock:30,desc:"Clean-lined court sneakers in full-grain leather with a cupsole construction that only gets better with age.",bestSeller:true,newArrival:true,date:"2026-07-01"},
  {id:14,name:"Strappy Satin Sandals",category:"Shoes",price:290,oldPrice:null,images:[IMG.shoes4,IMG.shoes2],colors:["#B8935B"],sizes:["36","37","38","39"],rating:4.3,reviewsCount:15,stock:11,desc:"Fine satin straps meet a sculpted 75mm heel — an evening sandal built for standing all night.",bestSeller:false,newArrival:true,date:"2026-06-25"},

  {id:15,name:"Structured Top-Handle Bag",category:"Bags",price:1250,oldPrice:null,images:[IMG.bags1,IMG.bags3],colors:["#0B0B0A","#6b6459"],sizes:["One Size"],rating:4.9,reviewsCount:44,stock:5,desc:"A boxy top-handle silhouette in saffiano leather with a detachable strap and hand-painted edges.",bestSeller:true,newArrival:false,date:"2026-03-15"},
  {id:16,name:"Quilted Chain Shoulder Bag",category:"Bags",price:980,oldPrice:1150,images:[IMG.bags2,IMG.bags4],colors:["#1C1A17","#B8935B"],sizes:["One Size"],rating:4.8,reviewsCount:37,stock:8,desc:"Diamond-quilted lambskin on a polished chain strap — the kind of bag that outlives every trend cycle.",bestSeller:true,newArrival:false,date:"2026-02-28"},
  {id:17,name:"Woven Leather Tote",category:"Bags",price:690,oldPrice:null,images:[IMG.bags3,IMG.bags1],colors:["#F6F1E7"],sizes:["One Size"],rating:4.5,reviewsCount:19,stock:12,desc:"Hand-woven leather strips form an open tote large enough for a laptop, finished with a magnetic snap closure.",bestSeller:false,newArrival:true,date:"2026-07-12"},
  {id:18,name:"Mini Crossbody Bag",category:"Bags",price:520,oldPrice:null,images:[IMG.bags4,IMG.bags2],colors:["#0B0B0A","#B8935B","#F6F1E7"],sizes:["One Size"],rating:4.6,reviewsCount:28,stock:16,desc:"A pared-back mini crossbody in grained calfskin with an adjustable strap and card slot lining.",bestSeller:false,newArrival:false,date:"2026-01-08"},

  {id:19,name:"Automatic Steel Watch",category:"Watches",price:2400,oldPrice:null,images:[IMG.watch1,IMG.watch3],colors:["#6b6459"],sizes:["One Size"],rating:4.9,reviewsCount:51,stock:4,desc:"A Swiss automatic movement housed in a brushed steel case with a sapphire crystal and integrated bracelet.",bestSeller:true,newArrival:false,date:"2026-02-02"},
  {id:20,name:"Rose Gold Dress Watch",category:"Watches",price:3200,oldPrice:3600,images:[IMG.watch2,IMG.watch1],colors:["#B8935B"],sizes:["One Size"],rating:4.8,reviewsCount:23,stock:3,desc:"An ultra-thin dress watch in 18k rose gold plating with a hand-stitched alligator-embossed strap.",bestSeller:false,newArrival:false,date:"2025-12-10"},
  {id:21,name:"Minimalist Leather Strap Watch",category:"Watches",price:640,oldPrice:null,images:[IMG.watch3,IMG.watch2],colors:["#0B0B0A","#F6F1E7"],sizes:["One Size"],rating:4.5,reviewsCount:17,stock:20,desc:"A clean three-hand watch on a vegetable-tanned leather strap — quiet enough for boardrooms, sharp enough for evenings.",bestSeller:false,newArrival:true,date:"2026-07-15"},

  {id:22,name:"Pearl Drop Earrings",category:"Jewellery",price:340,oldPrice:null,images:[IMG.jewel1,IMG.jewel3],colors:["#F6F1E7"],sizes:["One Size"],rating:4.7,reviewsCount:31,stock:18,desc:"Freshwater pearls suspended from 18k gold-vermeil hooks — an heirloom-in-waiting for every ear.",bestSeller:true,newArrival:false,date:"2026-04-05"},
  {id:23,name:"Layered Gold Necklace",category:"Jewellery",price:480,oldPrice:560,images:[IMG.jewel2,IMG.jewel1],colors:["#B8935B"],sizes:["One Size"],rating:4.8,reviewsCount:26,stock:14,desc:"Three fine chains layered to a single clasp, plated in 18k gold over sterling silver.",bestSeller:false,newArrival:true,date:"2026-06-30"},
  {id:24,name:"Signet Ring, 18k Gold Vermeil",category:"Jewellery",price:210,oldPrice:null,images:[IMG.jewel3,IMG.jewel2],colors:["#B8935B"],sizes:["5","6","7","8"],rating:4.6,reviewsCount:20,stock:22,desc:"A weighty, hand-finished signet ring with a brushed face — designed to be worn every day, indefinitely.",bestSeller:false,newArrival:false,date:"2026-01-25"},
];

/* Sale items = anything with oldPrice */
function isOnSale(p){ return !!p.oldPrice; }

/* ============ STORAGE HELPERS ============ */
const DB = {
  get(key, fallback){ try{ const v = JSON.parse(localStorage.getItem(key)); return v===null||v===undefined? fallback : v; }catch(e){ return fallback; } },
  set(key, val){ localStorage.setItem(key, JSON.stringify(val)); }
};

function getProducts(){ return DB.get('luxora_products', PRODUCTS); }
function saveProducts(list){ DB.set('luxora_products', list); }
function getCart(){ return DB.get('luxora_cart', []); }
function saveCart(c){ DB.set('luxora_cart', c); renderHeaderCounts(); }
function getWishlist(){ return DB.get('luxora_wishlist', []); }
function saveWishlist(w){ DB.set('luxora_wishlist', w); renderHeaderCounts(); }
function getUsers(){ return DB.get('luxora_users', []); }
function saveUsers(u){ DB.set('luxora_users', u); }
function getOrders(){ return DB.get('luxora_orders', []); }
function saveOrders(o){ DB.set('luxora_orders', o); }
function getCurrentUser(){ return DB.get('luxora_currentUser', null); }
function setCurrentUser(u){ DB.set('luxora_currentUser', u); }

function seedData(){
  if(!localStorage.getItem('luxora_products')) saveProducts(PRODUCTS);
  let users = getUsers();
  if(!users.find(u=>u.email==='admin@luxora.com')){
    users.push({name:"House Admin", email:"admin@luxora.com", phone:"000-000-0000", password:"admin123", isAdmin:true});
    saveUsers(users);
  }
  if(!localStorage.getItem('luxora_orders')){
    // seed one sample order for the demo admin account so dashboards aren't empty
    saveOrders([{
      id:"LX10021", userEmail:"admin@luxora.com", date:new Date(Date.now()-86400000*3).toISOString(),
      items:[{productId:1,qty:1,size:"S",color:"#0B0B0A",price:420,name:"Silk Wrap Midi Dress",image:IMG.women1}],
      subtotal:420, discount:0, shipping:0, total:420, status:"Shipped",
      customer:{fullName:"House Admin", email:"admin@luxora.com", phone:"000-000-0000"},
      address:{address:"1 Maison Ave", city:"Paris", postal:"75008", country:"France"}, payment:"Card"
    }]);
  }
}

/* ============ HELPERS ============ */
function money(n){ return "$" + Number(n).toFixed(2); }
function qs(sel, el=document){ return el.querySelector(sel); }
function qsa(sel, el=document){ return [...el.querySelectorAll(sel)]; }
function toast(msg){
  const t = qs('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._timer); toast._timer = setTimeout(()=>t.classList.remove('show'), 2400);
}
function getQueryParams(hash){
  const qIndex = hash.indexOf('?');
  const params = {};
  if(qIndex === -1) return params;
  new URLSearchParams(hash.slice(qIndex+1)).forEach((v,k)=> params[k]=v);
  return params;
}
function stars(rating){
  const full = Math.round(rating);
  return "★".repeat(full) + "☆".repeat(5-full);
}
function findProduct(id){ return getProducts().find(p=>p.id===Number(id)); }

/* ============ HEADER: counts, search, mobile drawer ============ */
function renderHeaderCounts(){
  qs('#cartCount').textContent = getCart().reduce((s,i)=>s+i.qty,0);
  qs('#wishlistCount').textContent = getWishlist().length;
}

function initHeaderInteractions(){
  qs('#menuToggle').addEventListener('click', ()=>{
    qs('#mobileDrawer').classList.add('active'); qs('#drawerBackdrop').classList.add('active');
  });
  qs('#drawerClose').addEventListener('click', closeDrawer);
  qs('#drawerBackdrop').addEventListener('click', closeDrawer);
  qsa('#mobileDrawer a').forEach(a=> a.addEventListener('click', closeDrawer));
  function closeDrawer(){ qs('#mobileDrawer').classList.remove('active'); qs('#drawerBackdrop').classList.remove('active'); }

  qs('#searchToggle').addEventListener('click', ()=>{
    qs('#searchOverlay').classList.add('active'); qs('#searchInput').focus();
  });
  qs('#searchClose').addEventListener('click', ()=> qs('#searchOverlay').classList.remove('active'));
  qs('#searchInput').addEventListener('input', e=>{
    const term = e.target.value.trim().toLowerCase();
    const results = qs('#searchResults'); results.innerHTML='';
    if(term.length < 1) return;
    const matches = getProducts().filter(p=> p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)).slice(0,8);
    matches.forEach(p=>{
      const div = document.createElement('div');
      div.className='search-result-item';
      div.innerHTML = `<img src="${p.images[0]}" alt=""><div><p class="srname">${p.name}</p><p class="srcat">${p.category} · ${money(p.price)}</p></div>`;
      div.addEventListener('click', ()=>{ qs('#searchOverlay').classList.remove('active'); location.hash = `#/product?id=${p.id}`; });
      results.appendChild(div);
    });
    if(matches.length===0) results.innerHTML = '<p style="color:rgba(246,241,231,.6)">No pieces found.</p>';
  });
}

/* ============ PRODUCT CARD RENDERER ============ */
function productCardHTML(p){
  const wished = getWishlist().includes(p.id);
  const img2 = p.images[1] || p.images[0];
  return `
  <article class="product-card" data-id="${p.id}">
    <div class="product-media" onclick="location.hash='#/product?id=${p.id}'" style="cursor:pointer;">
      <img class="img-main" src="${p.images[0]}" alt="${p.name}">
      <img class="img-alt" src="${img2}" alt="${p.name}">
      ${p.newArrival ? '<span class="product-badge">New</span>' : ''}
      ${isOnSale(p) ? '<span class="product-badge sale">Sale</span>' : ''}
      <button class="wishlist-toggle ${wished?'active':''}" onclick="event.stopPropagation(); toggleWishlist(${p.id})" aria-label="Add to wishlist">
        <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.7-10-9.3C.4 8.2 2 4.5 5.7 4c2-.3 3.8.7 4.3 2.2C10.5 4.7 12.3 3.7 14.3 4c3.7.5 5.3 4.2 3.7 7.7C15.5 16.3 12 21 12 21z"/></svg>
      </button>
      <button class="quick-add" onclick="event.stopPropagation(); quickAdd(${p.id})">Add to Bag</button>
    </div>
    <div class="product-info">
      <p class="product-cat">${p.category}</p>
      <h3 class="product-name" onclick="location.hash='#/product?id=${p.id}'">${p.name}</h3>
      <div class="product-price">
        ${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}</span>`:''}
        <span class="price-now ${p.oldPrice?'on-sale':''}">${money(p.price)}</span>
      </div>
      <p class="product-rating">${stars(p.rating)} <span style="color:var(--text-soft)">(${p.reviewsCount})</span></p>
    </div>
  </article>`;
}

function quickAdd(id){
  const p = findProduct(id);
  addToCart(id, 1, p.sizes[0], p.colors[0]);
}

/* ============ CART / WISHLIST LOGIC ============ */
function addToCart(productId, qty, size, color){
  const cart = getCart();
  const existing = cart.find(i=> i.productId===productId && i.size===size && i.color===color);
  if(existing){ existing.qty += qty; } else { cart.push({productId, qty, size, color}); }
  saveCart(cart);
  toast("Added to your bag");
}
function updateCartQty(productId, size, color, delta){
  const cart = getCart();
  const item = cart.find(i=> i.productId===productId && i.size===size && i.color===color);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){ removeFromCart(productId, size, color); return; }
  saveCart(cart); renderCartPage();
}
function removeFromCart(productId, size, color){
  let cart = getCart().filter(i=> !(i.productId===productId && i.size===size && i.color===color));
  saveCart(cart); renderCartPage();
  toast("Removed from bag");
}
function toggleWishlist(id){
  let w = getWishlist();
  if(w.includes(id)){ w = w.filter(x=>x!==id); toast("Removed from wishlist"); }
  else{ w.push(id); toast("Saved to wishlist"); }
  saveWishlist(w);
  // refresh any visible product grids
  refreshCurrentPage();
}
function refreshCurrentPage(){
  const page = location.hash.split('?')[0].replace('#/','') || 'home';
  if(page==='home') renderHomeDynamic();
  if(page==='shop') renderShopGrid();
  if(page==='wishlist') renderWishlistPage();
  if(page==='product') renderProductDetail();
}

let activePromo = null;
function cartTotals(){
  const cart = getCart();
  const products = getProducts();
  let subtotal = 0;
  cart.forEach(i=>{ const p = products.find(pp=>pp.id===i.productId); if(p) subtotal += p.price * i.qty; });
  let discount = 0;
  if(activePromo === 'LUXORA10') discount = subtotal * 0.10;
  if(activePromo === 'WELCOME15') discount = subtotal * 0.15;
  const shipping = subtotal===0 ? 0 : (subtotal >= 300 ? 0 : 25);
  const total = Math.max(subtotal - discount + shipping, 0);
  return {subtotal, discount, shipping, total};
}

/* ============ ROUTER ============ */
function router(){
  const hash = location.hash || '#/home';
  const [pathPart] = hash.split('?');
  const page = pathPart.replace('#/','') || 'home';
  const validPages = ['home','shop','product','cart','checkout','confirmation','login','register','account','wishlist','admin','notfound'];
  const target = validPages.includes(page) ? page : 'notfound';

  // guard admin/account
  const user = getCurrentUser();
  if(target === 'admin' && (!user || !user.isAdmin)){ location.hash = '#/login'; return; }
  if(target === 'account' && !user){ location.hash = '#/login'; return; }

  qsa('.page').forEach(p=> p.classList.remove('active'));
  qs('#page-'+target).classList.add('active');
  window.scrollTo({top:0, behavior:'instant' in window ? 'instant':'auto'});

  const params = getQueryParams(hash);
  if(target==='home') renderHomeDynamic();
  if(target==='shop') renderShopPage(params);
  if(target==='product') renderProductDetail(params);
  if(target==='cart') renderCartPage();
  if(target==='checkout') renderCheckoutPage();
  if(target==='account') renderAccountPage(params);
  if(target==='wishlist') renderWishlistPage();
  if(target==='admin') renderAdminPage(params);

  closeMobileUI();
}
function closeMobileUI(){
  qs('#mobileDrawer').classList.remove('active');
  qs('#drawerBackdrop').classList.remove('active');
  qs('#searchOverlay').classList.remove('active');
}

/* ============ HOME PAGE ============ */
const CATEGORY_IMAGES = {
  Women:IMG.women2, Men:IMG.men2, Shoes:IMG.shoes1, Bags:IMG.bags2, Watches:IMG.watch1, Jewellery:IMG.jewel1, Sale:IMG.women6
};
const TESTIMONIALS = [
  {name:"Amara O.", role:"Verified Buyer", quote:"The coat arrived exactly as photographed — heavier, better finished than anything I've bought at three times the price."},
  {name:"Julien R.", role:"Verified Buyer", quote:"My suit fits like it was cut for me. The fabric, the buttons, the lining — every detail says someone cared."},
  {name:"Priya K.", role:"Verified Buyer", quote:"LUXORA's edit is small on purpose. I trust every piece I buy here to still feel right in five years."},
];

function renderHomeDynamic(){
  const catGrid = qs('#categoryGrid');
  if(catGrid && !catGrid.dataset.done){
    catGrid.dataset.done = '1';
    catGrid.innerHTML = Object.keys(CATEGORY_IMAGES).map(cat=>`
      <a class="category-card" href="#/shop?cat=${cat}">
        <img src="${CATEGORY_IMAGES[cat]}" alt="${cat}">
        <span>${cat}</span>
      </a>`).join('');
  }
  const products = getProducts();
  qs('#newArrivalsGrid').innerHTML = products.filter(p=>p.newArrival).slice(0,4).map(productCardHTML).join('');
  qs('#bestSellersGrid').innerHTML = products.filter(p=>p.bestSeller).slice(0,4).map(productCardHTML).join('');

  const tt = qs('#testimonialTrack');
  if(tt && !tt.dataset.done){
    tt.dataset.done = '1';
    tt.innerHTML = TESTIMONIALS.map(t=>`
      <div class="testimonial-card">
        <p class="stars">★★★★★</p>
        <p class="quote">"${t.quote}"</p>
        <p class="who">${t.name} — ${t.role}</p>
      </div>`).join('');
  }
}

/* ============ SHOP / LISTING PAGE ============ */
let shopState = { cat:'All', search:'', maxPrice:5000, size:null, sort:'featured', filter:null };

function renderShopPage(params){
  shopState = { cat: params.cat || 'All', search:'', maxPrice:5000, size:null, sort:'featured', filter: params.filter || null };
  qs('#shopTitle').textContent = shopState.filter ? (shopState.filter==='new' ? 'New Arrivals' : 'Best Sellers') : (shopState.cat==='All' ? 'Shop All' : shopState.cat);
  qs('#shopBreadcrumb').textContent = 'Home / Shop' + (shopState.cat!=='All' ? ' / '+shopState.cat : '');
  qs('#shopSearchInput').value = '';
  qs('#priceRange').value = 5000; qs('#priceRangeVal').textContent = '5000';
  qs('#sortSelect').value = 'featured';

  // category chips
  const cats = ['All','Women','Men','Shoes','Bags','Watches','Jewellery','Sale'];
  qs('#filterCategory').innerHTML = cats.map(c=> `<button class="filter-chip ${c===shopState.cat?'active':''}" data-cat="${c}">${c}</button>`).join('');
  qsa('#filterCategory .filter-chip').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      shopState.cat = btn.dataset.cat; shopState.filter=null;
      qsa('#filterCategory .filter-chip').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      qs('#shopTitle').textContent = shopState.cat==='All' ? 'Shop All' : shopState.cat;
      renderShopGrid();
    });
  });

  // sizes
  const allSizes = [...new Set(getProducts().flatMap(p=>p.sizes))].sort();
  qs('#filterSize').innerHTML = allSizes.map(s=> `<button class="filter-chip" data-size="${s}">${s}</button>`).join('');
  qsa('#filterSize .filter-chip').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const isActive = btn.classList.contains('active');
      qsa('#filterSize .filter-chip').forEach(b=>b.classList.remove('active'));
      if(!isActive){ btn.classList.add('active'); shopState.size = btn.dataset.size; } else { shopState.size = null; }
      renderShopGrid();
    });
  });

  qs('#shopSearchInput').oninput = e=>{ shopState.search = e.target.value.toLowerCase(); renderShopGrid(); };
  qs('#priceRange').oninput = e=>{ shopState.maxPrice = Number(e.target.value); qs('#priceRangeVal').textContent = e.target.value; renderShopGrid(); };
  qs('#sortSelect').onchange = e=>{ shopState.sort = e.target.value; renderShopGrid(); };
  qs('#clearFilters').onclick = ()=> renderShopPage({});

  renderShopGrid();
}

function renderShopGrid(){
  let list = getProducts();
  if(shopState.filter==='new') list = list.filter(p=>p.newArrival);
  if(shopState.filter==='bestseller') list = list.filter(p=>p.bestSeller);
  if(shopState.cat==='Sale') list = list.filter(isOnSale);
  else if(shopState.cat!=='All') list = list.filter(p=>p.category===shopState.cat);
  if(shopState.search) list = list.filter(p=>p.name.toLowerCase().includes(shopState.search));
  if(shopState.maxPrice) list = list.filter(p=>p.price<=shopState.maxPrice);
  if(shopState.size) list = list.filter(p=>p.sizes.includes(shopState.size));

  if(shopState.sort==='price-asc') list = [...list].sort((a,b)=>a.price-b.price);
  if(shopState.sort==='price-desc') list = [...list].sort((a,b)=>b.price-a.price);
  if(shopState.sort==='newest') list = [...list].sort((a,b)=> new Date(b.date)-new Date(a.date));
  if(shopState.sort==='rating') list = [...list].sort((a,b)=>b.rating-a.rating);

  qs('#resultCount').textContent = `${list.length} result${list.length!==1?'s':''}`;
  qs('#shopGrid').innerHTML = list.map(productCardHTML).join('');
  qs('#shopEmpty').style.display = list.length ? 'none' : 'block';
}

/* ============ PRODUCT DETAIL PAGE ============ */
let pdState = { size:null, color:null, qty:1, imgIndex:0 };
const SAMPLE_REVIEWS = [
  {name:"Elena V.", rating:5, text:"Exceeded expectations — the construction is genuinely couture-level."},
  {name:"Marcus T.", rating:4, text:"Beautiful piece, runs slightly large so consider sizing down."},
  {name:"Sofia N.", rating:5, text:"This is my third purchase from LUXORA and the quality is consistent every time."},
];

function renderProductDetail(params){
  params = params || getQueryParams(location.hash);
  const p = findProduct(params.id);
  if(!p){ location.hash = '#/notfound'; return; }
  pdState = { size:p.sizes[0], color:p.colors[0], qty:1, imgIndex:0 };
  const wished = getWishlist().includes(p.id);

  qs('#productDetailWrap').innerHTML = `
    <div class="pd-gallery">
      <div class="pd-gallery-main"><img id="pdMainImg" src="${p.images[0]}" alt="${p.name}"></div>
      <div class="pd-thumbs">
        ${p.images.map((img,i)=>`<div class="pd-thumb ${i===0?'active':''}" data-i="${i}"><img src="${img}" alt=""></div>`).join('')}
      </div>
    </div>
    <div class="pd-info">
      <p class="product-cat">${p.category}</p>
      <h1>${p.name}</h1>
      <div class="pd-price">
        ${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}</span>`:''}
        <span class="price-now ${p.oldPrice?'on-sale':''}">${money(p.price)}</span>
      </div>
      <p class="pd-rating">${stars(p.rating)} ${p.rating} · ${p.reviewsCount} reviews</p>
      <p class="pd-desc">${p.desc}</p>

      <div class="pd-option">
        <label>Colour</label>
        <div class="pd-swatches" id="pdColors">
          ${p.colors.map((c,i)=>`<span class="pd-color-swatch ${i===0?'active':''}" data-c="${c}" style="background:${c}"></span>`).join('')}
        </div>
      </div>
      <div class="pd-option">
        <label>Size</label>
        <div class="pd-swatches" id="pdSizes">
          ${p.sizes.map((s,i)=>`<button class="pd-size-btn ${i===0?'active':''}" data-s="${s}">${s}</button>`).join('')}
        </div>
      </div>
      <div class="pd-option">
        <label>Quantity</label>
        <div class="pd-qty">
          <button id="pdQtyMinus">−</button><span id="pdQtyVal">1</span><button id="pdQtyPlus">+</button>
        </div>
      </div>

      <div class="pd-actions">
        <button class="btn btn-gold" id="pdAddToCart">Add to Bag — ${money(p.price)}</button>
        <button class="wishlist-toggle ${wished?'active':''}" id="pdWishlistBtn" aria-label="wishlist">
          <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.7-10-9.3C.4 8.2 2 4.5 5.7 4c2-.3 3.8.7 4.3 2.2C10.5 4.7 12.3 3.7 14.3 4c3.7.5 5.3 4.2 3.7 7.7C15.5 16.3 12 21 12 21z"/></svg>
        </button>
      </div>

      <div class="pd-meta">
        <p class="pd-stock">${p.stock>0 ? `In Stock — ${p.stock} left`:'Currently Out of Stock'}</p>
        <p>Complimentary shipping on orders over $300</p>
        <p>Free returns within 30 days</p>
      </div>

      <div class="pd-tabs">
        <button class="pd-tab-btn active" data-t="desc">Description</button>
        <button class="pd-tab-btn" data-t="reviews">Reviews (${p.reviewsCount})</button>
        <button class="pd-tab-btn" data-t="shipping">Shipping & Returns</button>
      </div>
      <div class="pd-tab-panel active" id="tab-desc"><p>${p.desc}</p><p style="margin-top:12px;">Composition and care instructions are included with every piece. Model wears size S / EU 38.</p></div>
      <div class="pd-tab-panel" id="tab-reviews">
        ${SAMPLE_REVIEWS.map(r=>`<div class="review-item"><p class="stars">${stars(r.rating)}</p><p>${r.text}</p><p class="rname">${r.name}</p></div>`).join('')}
      </div>
      <div class="pd-tab-panel" id="tab-shipping"><p>Standard delivery in 3–5 business days. Complimentary on orders over $300, otherwise a flat $25 applies. Unworn pieces may be returned within 30 days for a full refund.</p></div>
    </div>
  `;

  // gallery thumb swap
  qsa('.pd-thumb').forEach(t=> t.addEventListener('click', ()=>{
    qsa('.pd-thumb').forEach(x=>x.classList.remove('active')); t.classList.add('active');
    qs('#pdMainImg').src = p.images[t.dataset.i];
  }));
  // color swatch
  qsa('#pdColors .pd-color-swatch').forEach(sw=> sw.addEventListener('click', ()=>{
    qsa('#pdColors .pd-color-swatch').forEach(x=>x.classList.remove('active')); sw.classList.add('active');
    pdState.color = sw.dataset.c;
  }));
  // size
  qsa('#pdSizes .pd-size-btn').forEach(sb=> sb.addEventListener('click', ()=>{
    qsa('#pdSizes .pd-size-btn').forEach(x=>x.classList.remove('active')); sb.classList.add('active');
    pdState.size = sb.dataset.s;
  }));
  // qty
  qs('#pdQtyMinus').addEventListener('click', ()=>{ pdState.qty = Math.max(1, pdState.qty-1); qs('#pdQtyVal').textContent = pdState.qty; });
  qs('#pdQtyPlus').addEventListener('click', ()=>{ pdState.qty = Math.min(p.stock||10, pdState.qty+1); qs('#pdQtyVal').textContent = pdState.qty; });
  // add to cart
  qs('#pdAddToCart').addEventListener('click', ()=>{ addToCart(p.id, pdState.qty, pdState.size, pdState.color); });
  // wishlist
  qs('#pdWishlistBtn').addEventListener('click', ()=>{ toggleWishlist(p.id); qs('#pdWishlistBtn').classList.toggle('active'); });
  // tabs
  qsa('.pd-tab-btn').forEach(tb=> tb.addEventListener('click', ()=>{
    qsa('.pd-tab-btn').forEach(x=>x.classList.remove('active')); tb.classList.add('active');
    qsa('.pd-tab-panel').forEach(x=>x.classList.remove('active'));
    qs('#tab-'+tb.dataset.t).classList.add('active');
  }));

  // related
  const related = getProducts().filter(rp=> rp.category===p.category && rp.id!==p.id).slice(0,4);
  qs('#relatedGrid').innerHTML = related.map(productCardHTML).join('');
}

/* ============ CART PAGE ============ */
function renderCartPage(){
  const cart = getCart();
  const products = getProducts();
  const wrap = qs('#cartItemsList');
  if(cart.length===0){
    wrap.innerHTML=''; qs('.cart-layout').style.display='none'; qs('#cartEmpty').style.display='block';
    return;
  }
  qs('.cart-layout').style.display='grid'; qs('#cartEmpty').style.display='none';

  wrap.innerHTML = cart.map(item=>{
    const p = products.find(pp=>pp.id===item.productId);
    if(!p) return '';
    return `
    <div class="cart-item">
      <img src="${p.images[0]}" alt="${p.name}">
      <div>
        <p class="cart-item-name">${p.name}</p>
        <p class="cart-item-meta">Size: ${item.size} · Colour: <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${item.color};vertical-align:middle;"></span></p>
        <div class="cart-item-qty">
          <button onclick="updateCartQty(${item.productId}, '${item.size}', '${item.color}', -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateCartQty(${item.productId}, '${item.size}', '${item.color}', 1)">+</button>
        </div>
      </div>
      <div class="cart-item-right">
        <span class="cart-item-price">${money(p.price*item.qty)}</span>
        <button class="remove-item" onclick="removeFromCart(${item.productId}, '${item.size}', '${item.color}')">Remove</button>
      </div>
    </div>`;
  }).join('');

  qs('#applyPromo').onclick = ()=>{
    const code = qs('#promoInput').value.trim().toUpperCase();
    if(code==='LUXORA10' || code==='WELCOME15'){ activePromo = code; qs('#promoMsg').textContent = 'Promo code applied — enjoy your discount.'; qs('#promoMsg').style.color = 'var(--gold-dark)'; }
    else { activePromo = null; qs('#promoMsg').textContent = 'That code is not valid.'; qs('#promoMsg').style.color = '#a13030'; }
    updateCartTotalsUI();
  };
  updateCartTotalsUI();
}
function updateCartTotalsUI(){
  const t = cartTotals();
  qs('#cartSubtotal').textContent = money(t.subtotal);
  qs('#cartShipping').textContent = t.shipping===0 ? 'Free' : money(t.shipping);
  qs('#cartTotal').textContent = money(t.total);
  if(t.discount>0){ qs('#discountLine').style.display='flex'; qs('#cartDiscount').textContent = '-'+money(t.discount); }
  else { qs('#discountLine').style.display='none'; }
}

/* ============ CHECKOUT ============ */
function renderCheckoutPage(){
  const cart = getCart();
  if(cart.length===0){ location.hash = '#/cart'; return; }
  const products = getProducts();
  qs('#checkoutItemsPreview').innerHTML = cart.map(i=>{
    const p = products.find(pp=>pp.id===i.productId);
    return `<div class="co-preview-item"><span>${p.name} × ${i.qty}</span><span>${money(p.price*i.qty)}</span></div>`;
  }).join('');
  const t = cartTotals();
  qs('#checkoutSubtotal').textContent = money(t.subtotal);
  qs('#checkoutShipping').textContent = t.shipping===0 ? 'Free' : money(t.shipping);
  qs('#checkoutTotal').textContent = money(t.total);

  const user = getCurrentUser();
  const form = qs('#checkoutForm');
  if(user){ form.fullName.value = user.name || ''; form.email.value = user.email || ''; form.phone.value = user.phone || ''; }

  qsa('input[name="payment"]').forEach(r=> r.addEventListener('change', e=>{
    qs('#cardFields').style.display = e.target.value==='Card' ? 'grid' : 'none';
  }));

  form.onsubmit = e=>{
    e.preventDefault();
    const fd = new FormData(form);
    const totals = cartTotals();
    const order = {
      id: 'LX' + Math.floor(10000 + Math.random()*89999),
      userEmail: (getCurrentUser()||{}).email || fd.get('email'),
      date: new Date().toISOString(),
      items: cart.map(i=>{ const p = products.find(pp=>pp.id===i.productId); return {productId:i.productId, qty:i.qty, size:i.size, color:i.color, price:p.price, name:p.name, image:p.images[0]}; }),
      subtotal: totals.subtotal, discount: totals.discount, shipping: totals.shipping, total: totals.total,
      status: "Processing",
      customer: {fullName:fd.get('fullName'), email:fd.get('email'), phone:fd.get('phone')},
      address: {address:fd.get('address'), city:fd.get('city'), postal:fd.get('postal'), country:fd.get('country')},
      payment: fd.get('payment')
    };
    // reduce stock
    const allProducts = getProducts();
    order.items.forEach(it=>{ const p = allProducts.find(pp=>pp.id===it.productId); if(p) p.stock = Math.max(0, p.stock - it.qty); });
    saveProducts(allProducts);

    const orders = getOrders(); orders.push(order); saveOrders(orders);
    saveCart([]); activePromo = null;
    qs('#confirmationText').textContent = `Order #${order.id} has been placed successfully. A confirmation has been sent to ${order.customer.email}.`;
    location.hash = '#/confirmation';
  };
}

/* ============ AUTH ============ */
function initAuthForms(){
  qs('#loginForm').addEventListener('submit', e=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const email = fd.get('email').trim().toLowerCase();
    const pass = fd.get('password');
    const user = getUsers().find(u=> u.email.toLowerCase()===email && u.password===pass);
    if(!user){ qs('#loginMsg').style.color='#a13030'; qs('#loginMsg').textContent = 'Incorrect email or password.'; return; }
    setCurrentUser({name:user.name, email:user.email, phone:user.phone, isAdmin:!!user.isAdmin});
    toast(`Welcome back, ${user.name.split(' ')[0]}`);
    location.hash = user.isAdmin ? '#/admin' : '#/account';
  });

  qs('#registerForm').addEventListener('submit', e=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const email = fd.get('email').trim().toLowerCase();
    const users = getUsers();
    if(users.find(u=>u.email.toLowerCase()===email)){
      qs('#registerMsg').style.color='#a13030'; qs('#registerMsg').textContent = 'An account with this email already exists.'; return;
    }
    const newUser = {name:fd.get('name'), email, phone:fd.get('phone'), password:fd.get('password'), isAdmin:false};
    users.push(newUser); saveUsers(users);
    setCurrentUser({name:newUser.name, email:newUser.email, phone:newUser.phone, isAdmin:false});
    toast('Account created — welcome to LUXORA');
    location.hash = '#/account';
  });

  qs('#newsletterForm').addEventListener('submit', e=>{
    e.preventDefault();
    qs('#newsletterMsg').textContent = "You're on the list — welcome to the house.";
    e.target.reset();
  });
}

/* ============ ACCOUNT DASHBOARD ============ */
function renderAccountPage(params){
  const user = getCurrentUser();
  qs('#dashboardUser').innerHTML = `<p class="eyebrow">Signed in as</p><h4>${user.name}</h4><p style="font-size:.8rem;color:var(--text-soft);margin-top:4px;">${user.email}</p>`;
  const tab = (params && params.tab) || 'profile';
  setAccountTab(tab);

  qsa('#accountNav .dash-tab[data-tab]').forEach(btn=>{
    btn.addEventListener('click', ()=> setAccountTab(btn.dataset.tab));
  });
  qs('#logoutBtn').onclick = ()=>{ setCurrentUser(null); toast('Signed out'); location.hash = '#/home'; };
}

function setAccountTab(tab){
  qsa('#accountNav .dash-tab[data-tab]').forEach(b=> b.classList.toggle('active', b.dataset.tab===tab));
  const user = getCurrentUser();
  const content = qs('#accountContent');

  if(tab==='profile'){
    content.innerHTML = `
      <h3>Profile Details</h3>
      <form id="profileForm" style="display:grid;gap:14px;max-width:420px;">
        <input type="text" name="name" value="${user.name}" placeholder="Full Name" required>
        <input type="email" value="${user.email}" disabled style="background:#f1ede3;">
        <input type="tel" name="phone" value="${user.phone||''}" placeholder="Phone Number">
        <button class="btn btn-gold" type="submit" style="width:fit-content;">Save Changes</button>
      </form>
      <p class="form-msg" id="profileMsg"></p>`;
    qs('#profileForm').addEventListener('submit', e=>{
      e.preventDefault();
      const fd = new FormData(e.target);
      const users = getUsers().map(u=> u.email===user.email ? {...u, name:fd.get('name'), phone:fd.get('phone')} : u);
      saveUsers(users);
      const updated = {...user, name:fd.get('name'), phone:fd.get('phone')};
      setCurrentUser(updated);
      qs('#profileMsg').style.color='var(--gold-dark)';
      qs('#profileMsg').textContent = 'Profile updated successfully.';
      qs('#dashboardUser h4').textContent = updated.name;
    });
  }

  if(tab==='orders'){
    const orders = getOrders().filter(o=>o.userEmail===user.email).reverse();
    content.innerHTML = `<h3>Order History</h3>` + (orders.length ? `
      <div class="table-scroll"><table class="data-table">
        <thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
        <tbody>${orders.map(o=>`<tr><td>#${o.id}</td><td>${new Date(o.date).toLocaleDateString()}</td><td>${o.items.reduce((s,i)=>s+i.qty,0)}</td><td>${money(o.total)}</td><td><span class="status-pill status-${o.status}">${o.status}</span></td></tr>`).join('')}</tbody>
      </table></div>` : `<p style="color:var(--text-soft);">No orders yet. <a href="#/shop" style="color:var(--gold-dark);">Start shopping →</a></p>`);
  }

  if(tab==='tracking'){
    const orders = getOrders().filter(o=>o.userEmail===user.email).reverse();
    content.innerHTML = `<h3>Track Order</h3>
      <div style="display:flex;gap:10px;margin-bottom:24px;max-width:420px;">
        <input type="text" id="trackInput" placeholder="Enter order number e.g. LX10021" style="flex:1;padding:11px 14px;border:1px solid var(--line);">
        <button class="btn btn-outline-dark" id="trackBtn">Track</button>
      </div>
      <div id="trackResult"></div>
      ${orders.length ? `<p style="color:var(--text-soft);font-size:.82rem;margin-top:10px;">Your recent order numbers: ${orders.map(o=>'#'+o.id).join(', ')}</p>`:''}`;
    const stages = ['Processing','Shipped','Delivered'];
    qs('#trackBtn').onclick = ()=>{
      const id = qs('#trackInput').value.trim().replace('#','').toUpperCase();
      const order = getOrders().find(o=> o.id.toUpperCase()===id);
      const res = qs('#trackResult');
      if(!order){ res.innerHTML = `<p style="color:#a13030;">No order found with that number.</p>`; return; }
      const stageIndex = order.status==='Cancelled' ? -1 : stages.indexOf(order.status);
      res.innerHTML = `
        <div style="border:1px solid var(--line);padding:24px;">
          <p style="margin-bottom:16px;">Order <strong>#${order.id}</strong> — placed ${new Date(order.date).toLocaleDateString()}</p>
          ${order.status==='Cancelled' ? `<p class="status-pill status-Cancelled">Cancelled</p>` : `
          <div style="display:flex;gap:8px;align-items:center;">
            ${stages.map((s,i)=>`
              <div style="flex:1;text-align:center;">
                <div style="width:26px;height:26px;border-radius:50%;margin:0 auto 8px;display:flex;align-items:center;justify-content:center;font-size:.7rem;
                  background:${i<=stageIndex?'var(--gold-dark)':'#e6dfcf'};color:${i<=stageIndex?'#fff':'#999'};">${i+1}</div>
                <p style="font-size:.72rem;letter-spacing:.05em;text-transform:uppercase;color:${i<=stageIndex?'var(--black)':'var(--text-soft)'};">${s}</p>
              </div>`).join('<div style="flex:0.3;height:1px;background:var(--line);margin-bottom:26px;"></div>')}
          </div>`}
        </div>`;
    };
  }

  if(tab==='wishlist'){
    const items = getProducts().filter(p=> getWishlist().includes(p.id));
    content.innerHTML = `<h3>Your Wishlist</h3><div class="product-grid" id="accountWishlistGrid"></div>` + (items.length? '' : `<p style="color:var(--text-soft);">No saved items yet.</p>`);
    if(items.length) qs('#accountWishlistGrid').innerHTML = items.map(productCardHTML).join('');
  }
}

/* ============ WISHLIST PAGE ============ */
function renderWishlistPage(){
  const items = getProducts().filter(p=> getWishlist().includes(p.id));
  qs('#wishlistGrid').innerHTML = items.map(productCardHTML).join('');
  qs('#wishlistGrid').style.display = items.length ? 'grid' : 'none';
  qs('#wishlistEmpty').style.display = items.length ? 'none' : 'block';
}

/* ============ ADMIN DASHBOARD ============ */
function renderAdminPage(){
  setAdminTab('overview');
  qsa('#adminNav .dash-tab[data-tab]').forEach(btn=> btn.addEventListener('click', ()=> setAdminTab(btn.dataset.tab)));
  qs('#adminLogoutBtn').onclick = ()=>{ setCurrentUser(null); toast('Signed out'); location.hash = '#/home'; };
}

function setAdminTab(tab){
  qsa('#adminNav .dash-tab[data-tab]').forEach(b=> b.classList.toggle('active', b.dataset.tab===tab));
  const content = qs('#adminContent');

  if(tab==='overview'){
    const orders = getOrders();
    const revenue = orders.reduce((s,o)=>s+o.total,0);
    const products = getProducts();
    const lowStock = products.filter(p=>p.stock<8).length;
    const byCat = {};
    products.forEach(p=> byCat[p.category] = (byCat[p.category]||0) + orders.filter(o=>o.items.some(i=>i.productId===p.id)).reduce((s,o)=>s+o.items.filter(i=>i.productId===p.id).reduce((a,i)=>a+i.qty,0),0));
    const maxVal = Math.max(...Object.values(byCat), 1);
    content.innerHTML = `
      <h3>Sales Overview</h3>
      <div class="stat-grid">
        <div class="stat-card"><p class="eyebrow">Total Revenue</p><p class="stat-num">${money(revenue)}</p></div>
        <div class="stat-card"><p class="eyebrow">Total Orders</p><p class="stat-num">${orders.length}</p></div>
        <div class="stat-card"><p class="eyebrow">Customers</p><p class="stat-num">${getUsers().filter(u=>!u.isAdmin).length}</p></div>
        <div class="stat-card"><p class="eyebrow">Low Stock Alerts</p><p class="stat-num">${lowStock}</p></div>
      </div>
      <h3>Units Sold by Category</h3>
      <div class="bar-chart">
        ${Object.keys(byCat).map(cat=>`
          <div class="bar-col">
            <div class="bar" style="height:${(byCat[cat]/maxVal*140)||2}px;"></div>
            <p class="bar-label">${cat}</p>
          </div>`).join('') || '<p style="color:var(--text-soft);">No sales data yet.</p>'}
      </div>`;
  }

  if(tab==='products'){
    renderAdminProducts();
  }

  if(tab==='orders'){
    const orders = getOrders().slice().reverse();
    content.innerHTML = `<h3>All Orders</h3>
      <div class="table-scroll"><table class="data-table">
        <thead><tr><th>Order</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th><th>Update</th></tr></thead>
        <tbody>${orders.map(o=>`
          <tr>
            <td>#${o.id}</td>
            <td>${o.customer.fullName}<br><span style="color:var(--text-soft);font-size:.72rem;">${o.customer.email}</span></td>
            <td>${new Date(o.date).toLocaleDateString()}</td>
            <td>${money(o.total)}</td>
            <td><span class="status-pill status-${o.status}">${o.status}</span></td>
            <td>
              <select onchange="updateOrderStatus('${o.id}', this.value)">
                ${['Processing','Shipped','Delivered','Cancelled'].map(s=>`<option value="${s}" ${s===o.status?'selected':''}>${s}</option>`).join('')}
              </select>
            </td>
          </tr>`).join('') || `<tr><td colspan="6" style="color:var(--text-soft);">No orders placed yet.</td></tr>`}
        </tbody>
      </table></div>`;
  }

  if(tab==='customers'){
    const customers = getUsers().filter(u=>!u.isAdmin);
    content.innerHTML = `<h3>Customers</h3>
      <div class="table-scroll"><table class="data-table">
        <thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Orders</th></tr></thead>
        <tbody>${customers.map(c=>`<tr><td>${c.name}</td><td>${c.email}</td><td>${c.phone||'—'}</td><td>${getOrders().filter(o=>o.userEmail===c.email).length}</td></tr>`).join('') || `<tr><td colspan="4" style="color:var(--text-soft);">No registered customers yet.</td></tr>`}</tbody>
      </table></div>`;
  }

  if(tab==='stock'){
    const products = getProducts();
    content.innerHTML = `<h3>Stock Management</h3>
      <div class="table-scroll"><table class="data-table">
        <thead><tr><th>Product</th><th>Category</th><th>Stock</th><th>Update</th></tr></thead>
        <tbody>${products.map(p=>`
          <tr>
            <td><img class="thumb-sm" src="${p.images[0]}" style="margin-right:8px;vertical-align:middle;">${p.name}</td>
            <td>${p.category}</td>
            <td><span style="color:${p.stock<8?'#a13030':'inherit'};">${p.stock}</span></td>
            <td>
              <button class="icon-action" onclick="adjustStock(${p.id}, -1)">−</button>
              <button class="icon-action" onclick="adjustStock(${p.id}, 1)">+</button>
            </td>
          </tr>`).join('')}</tbody>
      </table></div>`;
  }
}

function updateOrderStatus(id, status){
  const orders = getOrders().map(o=> o.id===id ? {...o, status} : o);
  saveOrders(orders);
  toast(`Order #${id} marked as ${status}`);
}
function adjustStock(id, delta){
  const products = getProducts().map(p=> p.id===id ? {...p, stock: Math.max(0, p.stock+delta)} : p);
  saveProducts(products);
  setAdminTab('stock');
}

function renderAdminProducts(){
  const content = qs('#adminContent');
  const products = getProducts();
  content.innerHTML = `
    <div class="admin-toolbar">
      <h3 style="margin:0;">Products (${products.length})</h3>
      <button class="btn btn-gold btn-sm" id="addProductBtn">+ Add Product</button>
    </div>
    <div class="table-scroll"><table class="data-table">
      <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
      <tbody>${products.map(p=>`
        <tr>
          <td><img class="thumb-sm" src="${p.images[0]}"></td>
          <td>${p.name}</td>
          <td>${p.category}</td>
          <td>${money(p.price)}</td>
          <td>${p.stock}</td>
          <td>
            <button class="icon-action" onclick="openProductModal(${p.id})">Edit</button>
            <button class="icon-action danger" onclick="deleteProduct(${p.id})">Delete</button>
          </td>
        </tr>`).join('')}</tbody>
    </table></div>`;
  qs('#addProductBtn').onclick = ()=> openProductModal(null);
}

function deleteProduct(id){
  if(!confirm('Remove this product from the catalogue?')) return;
  saveProducts(getProducts().filter(p=>p.id!==id));
  renderAdminProducts();
  toast('Product deleted');
}

function openProductModal(id){
  const isEdit = id!==null;
  const p = isEdit ? findProduct(id) : {name:'',category:'Women',price:'',oldPrice:'',stock:10,images:[''],colors:['#0B0B0A'],sizes:['S','M','L'],desc:'',rating:4.5,reviewsCount:0,bestSeller:false,newArrival:true,date:new Date().toISOString()};
  qs('#modalBox').innerHTML = `
    <button class="modal-close" id="modalCloseBtn">&times;</button>
    <h3>${isEdit?'Edit Product':'Add New Product'}</h3>
    <form id="productForm">
      <input type="text" name="name" placeholder="Product Name" value="${p.name}" required>
      <div class="form-row">
        <select name="category">
          ${['Women','Men','Shoes','Bags','Watches','Jewellery'].map(c=>`<option ${c===p.category?'selected':''}>${c}</option>`).join('')}
        </select>
        <input type="number" name="stock" placeholder="Stock Qty" value="${p.stock}" required>
      </div>
      <div class="form-row">
        <input type="number" name="price" placeholder="Price" value="${p.price}" required>
        <input type="number" name="oldPrice" placeholder="Old Price (optional, for sale)" value="${p.oldPrice||''}">
      </div>
      <input type="text" name="image" placeholder="Image URL" value="${p.images[0]}" required>
      <input type="text" name="sizes" placeholder="Sizes (comma separated)" value="${p.sizes.join(', ')}">
      <textarea name="desc" placeholder="Description" rows="3">${p.desc}</textarea>
      <button type="submit" class="btn btn-gold" style="width:100%;">${isEdit?'Save Changes':'Add Product'}</button>
    </form>`;
  qs('#modalBackdrop').classList.add('active');
  qs('#modalCloseBtn').onclick = closeModal;
  qs('#productForm').onsubmit = e=>{
    e.preventDefault();
    const fd = new FormData(e.target);
    const products = getProducts();
    const sizesArr = fd.get('sizes').split(',').map(s=>s.trim()).filter(Boolean);
    if(isEdit){
      const idx = products.findIndex(pp=>pp.id===id);
      products[idx] = {...products[idx], name:fd.get('name'), category:fd.get('category'), stock:Number(fd.get('stock')), price:Number(fd.get('price')), oldPrice: fd.get('oldPrice')?Number(fd.get('oldPrice')):null, images:[fd.get('image'), products[idx].images[1]||fd.get('image')], sizes:sizesArr.length?sizesArr:products[idx].sizes, desc:fd.get('desc')};
    } else {
      const newId = Math.max(...products.map(pp=>pp.id), 0) + 1;
      products.push({id:newId, name:fd.get('name'), category:fd.get('category'), price:Number(fd.get('price')), oldPrice: fd.get('oldPrice')?Number(fd.get('oldPrice')):null, images:[fd.get('image'), fd.get('image')], colors:['#0B0B0A'], sizes: sizesArr.length?sizesArr:['One Size'], rating:4.5, reviewsCount:0, stock:Number(fd.get('stock')), desc:fd.get('desc'), bestSeller:false, newArrival:true, date:new Date().toISOString()});
    }
    saveProducts(products);
    closeModal();
    renderAdminProducts();
    toast(isEdit ? 'Product updated' : 'Product added');
  };
}
function closeModal(){ qs('#modalBackdrop').classList.remove('active'); }

/* ============ INIT ============ */
function init(){
  seedData();
  initHeaderInteractions();
  initAuthForms();
  qs('#modalBackdrop').addEventListener('click', e=>{ if(e.target.id==='modalBackdrop') closeModal(); });
  renderHeaderCounts();
  window.addEventListener('hashchange', router);
  router();

  // header shrink shadow on scroll
  window.addEventListener('scroll', ()=>{
    qs('#siteHeader').style.boxShadow = window.scrollY>10 ? '0 2px 14px rgba(11,11,10,.08)' : 'none';
  });

  setTimeout(()=>{ const pl = qs('#preloader'); if(pl) pl.remove(); }, 1700);
}

document.addEventListener('DOMContentLoaded', init);