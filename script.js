// EDITE ESTA LISTA para cadastrar seus produtos.
// Troque affiliateUrl pelo seu link de afiliado da Shopee e image pela foto do produto.
const products = [
 {name:"Organizador multiuso para cozinha",category:"Cozinha",price:29.90,oldPrice:39.90,discount:"-25%",emoji:"🍽️",image:"",affiliateUrl:"https://shopee.com.br/"},
 {name:"Luminária decorativa para quarto",category:"Decoração",price:34.90,oldPrice:49.90,discount:"-30%",emoji:"💡",image:"",affiliateUrl:"https://shopee.com.br/"},
 {name:"Kit de potes para mantimentos",category:"Cozinha",price:42.90,oldPrice:59.90,discount:"-28%",emoji:"🫙",image:"",affiliateUrl:"https://shopee.com.br/"},
 {name:"Cesto organizador dobrável",category:"Organização",price:24.90,oldPrice:32.90,discount:"-24%",emoji:"🧺",image:"",affiliateUrl:"https://shopee.com.br/"},
 {name:"Almofada decorativa",category:"Decoração",price:27.90,oldPrice:35.90,discount:"-22%",emoji:"🛋️",image:"",affiliateUrl:"https://shopee.com.br/"},
 {name:"Acessórios práticos para limpeza",category:"Limpeza",price:19.90,oldPrice:27.90,discount:"-29%",emoji:"🧽",image:"",affiliateUrl:"https://shopee.com.br/"},
 // CARD TESTE (Mercado Livre). price, oldPrice e discount são opcionais; buttonText troca o texto do botão.
 {name:"Kit 2 Saco Para Lavar Sapatos Na Máquina De Lavar Prático",category:"Limpeza",price:30.00,emoji:"👟",image:"kit-2-saco-lavar-sapatos.webp",buttonText:"Ver no Mercado Livre ↗",affiliateUrl:"https://www.mercadolivre.com.br/kit-2-saco-para-lavar-sapatos-na-maquina-de-lavar-pratico/up/MLBU3869115439?pdp_filters=item_id%3AMLB6544298816&matt_event_ts=1797284096533&matt_d2id=adaccff3-d928-4001-b03e-658addcd4199&matt_tracing_id=52691d53-64ca-47ec-8334-149340151763"}
];
let active="Todos";
const brl=n=>n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
function render(){
 const q=document.getElementById("search").value.toLocaleLowerCase("pt-BR");
 const sort=document.getElementById("sort").value;
 let list=products.filter(p=>(active==="Todos"||p.category===active)&&(p.name+" "+p.category).toLocaleLowerCase("pt-BR").includes(q));
 // Produtos sem preço ficam sempre no final da ordenação por preço.
 if(sort==="price-asc")list.sort((a,b)=>(a.price??Infinity)-(b.price??Infinity)||0);
 if(sort==="price-desc")list.sort((a,b)=>(b.price??-Infinity)-(a.price??-Infinity)||0);
 const grid=document.getElementById("grid");
 grid.innerHTML=list.length?list.map(p=>`<article class="product"><div class="photo">${p.image?`<img src="${p.image}" alt="${p.name}">`:`<div class="placeholder" aria-hidden="true">${p.emoji}</div>`}${p.discount?`<span class="discount">${p.discount}</span>`:""}</div><div class="info"><div class="category">${p.category}</div><h3>${p.name}</h3>${p.price!=null?`<div class="price-row"><span class="price">${brl(p.price)}</span>${p.oldPrice!=null?`<span class="old">${brl(p.oldPrice)}</span>`:""}</div>`:""}<a class="buy" href="${p.affiliateUrl}" target="_blank" rel="noopener noreferrer">${p.buttonText||"Ver na Shopee ↗"}</a></div></article>`).join(""):`<div class="empty">Não encontramos produtos com essa busca. Tente outro termo.</div>`;
}
function categories(){
 const names=["Todos",...new Set(products.map(p=>p.category))];
 document.getElementById("categories").innerHTML=names.map(c=>`<button class="chip ${c===active?"active":""}" data-category="${c}">${c}</button>`).join("");
 document.querySelectorAll(".chip").forEach(b=>b.addEventListener("click",()=>{active=b.dataset.category;categories();render()}));
}
document.getElementById("search").addEventListener("input",render);
document.getElementById("sort").addEventListener("change",render);
categories();render();
