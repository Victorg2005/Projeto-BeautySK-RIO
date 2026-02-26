const BRL = new Intl.NumberFormat("pt-BR", { style:"currency", currency:"BRL" });

const PRODUCTS = [
  // FEMININOS
  { id:"f1", name:"Sérum Brisa do Mar", gender:"Feminino", category:"Skincare", desc:"Vitamina C + ácido hialurônico. Glow leve e refrescante.", price:79.90, compareAt:99.90, rating:4.8, badge:"Mais vendido" },
  { id:"f2", name:"Lip Balm Coco & Sol", gender:"Feminino", category:"Make", desc:"Hidratação + brilho natural com aroma tropical.", price:29.90, compareAt:39.90, rating:4.9, badge:"Top" },
  { id:"f3", name:"Blush Líquido Samba", gender:"Feminino", category:"Make", desc:"Cor natural e fácil de espalhar.", price:42.90, compareAt:null, rating:4.7, badge:"Queridinho" },
  { id:"f4", name:"Tônico Calmaria", gender:"Feminino", category:"Skincare", desc:"Niacinamida + pantenol. Equilibra e acalma.", price:49.90, compareAt:null, rating:4.6, badge:"Novo" },

  // MASCULINOS
  { id:"m1", name:"Protetor Solar Orla FPS 60", gender:"Masculino", category:"Corpo", desc:"Toque seco e leve. Ideal pro dia a dia.", price:69.90, compareAt:89.90, rating:4.7, badge:"Praia" },
  { id:"m2", name:"Gel Pós-Barba Leme", gender:"Masculino", category:"Skincare", desc:"Acalma e hidrata sem arder. Frescor imediato.", price:46.90, compareAt:null, rating:4.5, badge:"Fresh" },
  { id:"m3", name:"Spray Ondas Cariocas", gender:"Masculino", category:"Cabelo", desc:"Texturiza sem pesar. Proteção térmica leve.", price:57.90, compareAt:74.90, rating:4.4, badge:"Ondas" },
  { id:"m4", name:"Gel de Limpeza Mar Azul", gender:"Masculino", category:"Skincare", desc:"Limpeza suave com sensação refrescante.", price:39.90, compareAt:49.90, rating:4.6, badge:"Diário" },
];

function productCardHTML(p){
  const compare = p.compareAt ? `<span class="strike">${BRL.format(p.compareAt)}</span>` : "";
  return `
    <article class="product">
      <div class="thumb" aria-hidden="true">
        <span class="tag">${p.badge}</span>
        <div class="fakepack"></div>
      </div>
      <div class="body">
        <div class="name">${p.name}</div>
        <div class="small"><strong>${p.gender}</strong> • ${p.category} • ★ ${p.rating.toFixed(1)}</div>
        <div class="desc">${p.desc}</div>
        <div class="meta">
          <div>
            <span class="price">${BRL.format(p.price)}</span>
            ${compare}
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderProducts(list){
  const grid = document.querySelector("[data-products-grid]");
  if(!grid) return;

  if(list.length === 0){
    grid.innerHTML = `<div class="empty">Nenhum produto encontrado com esse filtro/busca.</div>`;
    return;
  }

  grid.innerHTML = list.map(productCardHTML).join("");
}

function setActiveTab(gender){
  document.querySelectorAll("[data-tab]").forEach(btn=>{
    btn.classList.toggle("active", btn.dataset.tab === gender);
  });
}

function initIndexCatalog(){
  const grid = document.querySelector("[data-products-grid]");
  if(!grid) return;

  const searchInput = document.querySelector("[data-search]");
  const tabs = document.querySelectorAll("[data-tab]");

  let activeGender = "Todos";
  let query = "";

  function apply(){
    let list = PRODUCTS.slice();

    if(activeGender !== "Todos"){
      list = list.filter(p => p.gender === activeGender);
    }

    if(query){
      const q = query.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    renderProducts(list);
  }

  tabs.forEach(btn=>{
    btn.addEventListener("click", ()=>{
      activeGender = btn.dataset.tab;
      setActiveTab(activeGender);
      apply();
    });
  });

  if(searchInput){
    searchInput.addEventListener("input", ()=>{
      query = searchInput.value.trim();
      apply();
    });
  }

  setActiveTab(activeGender);
  apply();
}

document.addEventListener("DOMContentLoaded", ()=>{
  initIndexCatalog();

  const y = document.getElementById("year");
  if(y) y.textContent = new Date().getFullYear();
});