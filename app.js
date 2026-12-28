const $=s=>document.querySelector(s);
const CART_KEY="motion-market-cart-v1",LANG_KEY="motion-market-language";
let cart=loadCart(),language=localStorage.getItem(LANG_KEY)==="en"?"en":"ar";
const panel=$("#cartPanel"),scrim=$("#scrim");
function loadCart(){try{const v=JSON.parse(localStorage.getItem(CART_KEY)||"[]");return Array.isArray(v)?v.filter(x=>x&&x.id==="reels-pack"&&Number.isInteger(x.qty)&&x.qty>0):[]}catch{return []}}
function saveCart(){localStorage.setItem(CART_KEY,JSON.stringify(cart));renderCart()}
function setCart(open){panel.classList.toggle("open",open);scrim.classList.toggle("show",open);panel.setAttribute("aria-hidden",String(!open));panel.inert=!open}
function renderCart(){const qty=cart.reduce((n,x)=>n+x.qty,0);$("#cartCount").textContent=qty;$("#cartEmpty").hidden=qty>0;$("#cartItems").innerHTML=cart.map(x=>'<div class="cart-line"><div><strong>Reels Creator Pack</strong><small>'+ (language==="ar"?"منتج تجريبي":"Demo item")+'</small></div><div class="cart-controls"><button data-action="minus" aria-label="Decrease">−</button><span>'+x.qty+'</span><button data-action="plus" aria-label="Increase">+</button><button class="remove-item" data-action="remove">'+(language==="ar"?"حذف":"Remove")+'</button></div></div>').join("");}
function setLanguage(next){language=next;localStorage.setItem(LANG_KEY,next);document.documentElement.lang=next;document.documentElement.dir=next==="ar"?"rtl":"ltr";$("#languageToggle").textContent=next==="ar"?"EN":"ع";document.querySelectorAll("[data-ar][data-en]").forEach(el=>{el.innerHTML=el.dataset[next]});document.title=next==="ar"?"MOTION MARKET | موارد لصناع المحتوى":"MOTION MARKET | Creator resources";renderCart()}
$("#cartToggle").addEventListener("click",()=>setCart(true));$("#cartClose").addEventListener("click",()=>setCart(false));scrim.addEventListener("click",()=>setCart(false));
$("#addPack").addEventListener("click",()=>{const item=cart.find(x=>x.id==="reels-pack");if(item)item.qty++;else cart.push({id:"reels-pack",qty:1});saveCart();setCart(true)});
$("#cartItems").addEventListener("click",e=>{const b=e.target.closest("button[data-action]");if(!b)return;const item=cart.find(x=>x.id==="reels-pack");if(!item)return;if(b.dataset.action==="plus")item.qty++;if(b.dataset.action==="minus")item.qty--;if(b.dataset.action==="remove"||item.qty<=0)cart=cart.filter(x=>x.id!=="reels-pack");saveCart()});
$("#languageToggle").addEventListener("click",()=>setLanguage(language==="ar"?"en":"ar"));
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav"),open=!nav.classList.contains("open");nav.classList.toggle("open",open);$("#menuToggle").setAttribute("aria-expanded",String(open))});
$("#mainNav").addEventListener("click",e=>{if(e.target.closest("a")){$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false")}});
$("#year").textContent=new Date().getFullYear();setLanguage(language);renderCart();setCart(false);