const products = [
  {id:1,name:"Roti Cokelat",category:"Roti",price:12000,image:"https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80"},
  {id:2,name:"Croissant Butter",category:"Pastry",price:18000,image:"https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=80"},
  {id:3,name:"Donat Glaze",category:"Kue",price:10000,image:"https://images.unsplash.com/photo-1551024506-0bc0c1a4b6d4?auto=format&fit=crop&w=700&q=80"},
  {id:4,name:"Roti Gandum",category:"Roti",price:15000,image:"https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=700&q=80"},
  {id:5,name:"Danish Stroberi",category:"Pastry",price:20000,image:"https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=700&q=80"},
  {id:6,name:"Brownies Cokelat",category:"Kue",price:25000,image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80"},
  {id:7,name:"Roti Keju",category:"Roti",price:14000,image:"https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80"},
  {id:8,name:"Pie Susu",category:"Kue",price:13000,image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=80"}
];
let cart = [];
const rupiah = value => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
const grid = document.getElementById("productGrid");

function renderProducts(category="Semua"){
  const filtered = category==="Semua" ? products : products.filter(p=>p.category===category);
  grid.innerHTML = filtered.map(p=>`
    <article class="product-card">
      <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://placehold.co/600x400/f5e9dd/8b5e45?text=Roti+Manis'"></div>
      <div class="product-content"><span class="product-category">${p.category}</span><h3>${p.name}</h3>
        <div class="product-bottom"><span class="price">${rupiah(p.price)}</span><button class="add-btn" aria-label="Tambah ${p.name}" onclick="addToCart(${p.id})">+</button></div>
      </div>
    </article>`).join("");
}
function addToCart(id){
  const product=products.find(p=>p.id===id);
  cart.push(product);
  document.getElementById("cartCount").textContent=cart.length;
  const total=cart.reduce((sum,item)=>sum+item.price,0);
  document.getElementById("cartInfo").textContent=`${cart.length} produk dipilih · Total sementara ${rupiah(total)}. Untuk pemesanan, hubungi kami melalui WhatsApp.`;
}
document.getElementById("filters").addEventListener("click",e=>{
  if(!e.target.matches(".filter")) return;
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  e.target.classList.add("active");
  renderProducts(e.target.dataset.category);
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("navLinks").classList.toggle("show"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>document.getElementById("navLinks").classList.remove("show")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();
