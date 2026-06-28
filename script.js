// ============ DATA ============
const CATS={floral:{label:'Floral',icon:'fa-seedling'},woody:{label:'Woody & Oud',icon:'fa-tree'},oriental:{label:'Oriental',icon:'fa-moon'},fresh:{label:'Fresh & Citrus',icon:'fa-droplet'},musk:{label:'Musk',icon:'fa-circle-half-stroke'},gourmand:{label:'Gourmand',icon:'fa-jar'}};
const PRODS=[
  {id:1,name:'La Rose Éternelle',cat:'floral',price:129,old:159,rating:5,reviews:84,tag:'disc',img:'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'A luminous bouquet of May rose from Grasse intertwined with white peony and soft musk. An iconic feminine fragrance of timeless elegance.',tags:['Rose','Peony','Soft Musk','EDP'],unit:'50ml'},
  {id:2,name:'Jasmine Nocturne',cat:'floral',price:148,old:null,rating:5,reviews:61,tag:'new',img:'https://images.unsplash.com/photo-1595425959632-34f2822322ce?q=80&w=1098&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Midnight jasmine, warm ylang-ylang, and a whisper of sandalwood. A sensuous floral for those who love the night.',tags:['Jasmine','Ylang-Ylang','Sandalwood','EDP'],unit:'75ml'},
  {id:3,name:'Iris de Lumière',cat:'floral',price:175,old:null,rating:4,reviews:38,tag:null,img:'https://images.unsplash.com/photo-1613521076081-2820f9746a2d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Powdery Florentine iris rooted in warm vetiver and a touch of violet. Sophisticated, delicate, and deeply refined.',tags:['Iris','Violet','Vetiver','EDP'],unit:'50ml'},
  {id:4,name:'Bouquet Blanc',cat:'floral',price:112,old:135,rating:4,reviews:47,tag:'disc',img:'https://images.unsplash.com/photo-1622618991746-fe6004db3a47?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'A fresh blend of tuberose, gardenia, and light musks. Effortlessly chic, perfect for everyday wear.',tags:['Tuberose','Gardenia','Musk','EDT'],unit:'100ml'},
  {id:5,name:'Oud Royal',cat:'woody',price:285,old:320,rating:5,reviews:112,tag:'disc',img:'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400&h=400&fit=crop',desc:'Rare Cambodian agarwood layered with rose absolute, saffron, and amber. A majestic fragrance commanding respect.',tags:['Oud','Rose','Saffron','Extrait'],unit:'30ml'},
  {id:6,name:'Cèdre & Fumée',cat:'woody',price:155,old:null,rating:5,reviews:79,tag:'new',img:'https://images.unsplash.com/photo-1590736704728-f4730bb30770?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Atlas cedarwood, smoky incense, and a dry vetiver base. Masculine, powerful, and undeniably charismatic.',tags:['Cedar','Incense','Vetiver','EDP'],unit:'50ml'},
  {id:7,name:'Bois Sauvage',cat:'woody',price:168,old:null,rating:4,reviews:53,tag:null,img:'https://images.unsplash.com/photo-1615108395437-df128ad79e80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Patchouli, sandalwood, and oakmoss create a primal, earthy fragrance. Rich and grounding.',tags:['Patchouli','Sandalwood','Oakmoss','EDP'],unit:'75ml'},
  {id:8,name:'Oud Noir Extrême',cat:'woody',price:340,old:400,rating:5,reviews:66,tag:'disc',img:'https://images.unsplash.com/photo-1636503461005-4f7dd6081d27?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'The darkest oud expression. Black pepper, dark rose, and smoky leather envelop pure Hindi oud.',tags:['Dark Oud','Rose','Leather','Extrait'],unit:'30ml'},
  {id:9,name:'Ambre Sultan',cat:'oriental',price:135,old:165,rating:5,reviews:99,tag:'disc',img:'https://images.unsplash.com/photo-1599342166997-58552e91d9f5?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Warm benzoin resin, cardamom, and smooth vanilla amber. An enveloping, hypnotic fragrance.',tags:['Amber','Vanilla','Cardamom','EDP'],unit:'75ml'},
  {id:10,name:'Safran & Or',cat:'oriental',price:195,old:null,rating:4,reviews:44,tag:'new',img:'https://images.unsplash.com/photo-1593487568720-92097fb460fb?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Iranian saffron, black rose, and a golden musk base. Opulent and theatrical.',tags:['Saffron','Rose','Golden Musk','EDP'],unit:'50ml'},
  {id:11,name:'Épices du Soir',cat:'oriental',price:145,old:null,rating:4,reviews:37,tag:null,img:'https://images.unsplash.com/photo-1705338670422-01133208eab9?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Cinnamon, clove, and nutmeg over a base of labdanum and musk. A complex aromatic oriental.',tags:['Cinnamon','Clove','Labdanum','EDP'],unit:'75ml'},
  {id:12,name:'Vanille Tahitienne',cat:'oriental',price:118,old:140,rating:5,reviews:73,tag:'disc',img:'https://images.unsplash.com/photo-1557170334-a9632e77c6e4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Tahitian vanilla warmed by tonka bean and caramelized musk. Irresistibly delicious.',tags:['Vanilla','Tonka','Caramel Musk','EDP'],unit:'100ml'},
  {id:13,name:'Citrus Soleil',cat:'fresh',price:98,old:null,rating:4,reviews:55,tag:null,img:'https://images.unsplash.com/photo-1613521140785-e85e427f8002?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Bergamot, lemon, and grapefruit on a clean musk base. Bright and energising.',tags:['Bergamot','Lemon','Musk','EDT'],unit:'100ml'},
  {id:14,name:'Vague Marine',cat:'fresh',price:108,old:128,rating:4,reviews:41,tag:'disc',img:'https://images.unsplash.com/photo-1589820832207-788d969e5bc4?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Sea salt, calone, and driftwood accord. A refreshing aquatic fragrance.',tags:['Marine','Sea Salt','Driftwood','EDT'],unit:'75ml'},
  {id:15,name:'Musc Sacré',cat:'musk',price:125,old:null,rating:5,reviews:68,tag:'new',img:'https://images.unsplash.com/photo-1672848700906-2b8ca62639e4?q=80&w=1203&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Pure white musk, velvety cashmere, and warm skin notes. An intimate, second-skin fragrance.',tags:['White Musk','Cashmere','Skin Musk','EDP'],unit:'50ml'},
  {id:16,name:'Nuit Dorée',cat:'musk',price:142,old:170,rating:4,reviews:49,tag:'disc',img:'https://plus.unsplash.com/premium_photo-1738860331028-9103e025522d?q=80&w=717&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Golden musk over warm benzoin, iris, and a powdery skin accord. Romantic and intimate.',tags:['Golden Musk','Benzoin','Iris','EDP'],unit:'50ml'},
  {id:17,name:'Praline Noir',cat:'gourmand',price:105,old:null,rating:5,reviews:82,tag:'new',img:'https://images.unsplash.com/photo-1724157073080-fcffb8d6c956?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Dark chocolate, hazelnut praline, and coffee absolute over sandalwood. Addictive and opulent.',tags:['Chocolate','Coffee','Praline','EDP'],unit:'75ml'},
  {id:18,name:'Miel & Safran',cat:'gourmand',price:115,old:135,rating:4,reviews:36,tag:'disc',img:'https://images.unsplash.com/photo-1700522360590-a913ff2a3d9f?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',desc:'Raw honey, saffron, and beeswax over a warm amber base. A golden, sweet oriental.',tags:['Honey','Saffron','Beeswax','EDP'],unit:'50ml'},
];

// ============ STATE ============
let currentPage='home',pageHistory=[],shopFilter='all',shopSort='default',shopQuery='',detailId=null,detailQty=1,selectedPayment='card';
const gc=()=>JSON.parse(localStorage.getItem('ml_cart')||'[]');
const sc=c=>localStorage.setItem('ml_cart',JSON.stringify(c));
const gw=()=>JSON.parse(localStorage.getItem('ml_wish')||'[]');
const sw=w=>localStorage.setItem('ml_wish',JSON.stringify(w));
const gu=()=>JSON.parse(localStorage.getItem('ml_user')||'null');
const su=u=>localStorage.setItem('ml_user',JSON.stringify(u));

// ============ TOAST ============
function toast(msg,type='info'){
  const c=document.getElementById('toastContainer');
  const el=document.createElement('div');
  el.className='toast-item';
  const ic={info:'fa-spray-can-sparkles',success:'fa-check-circle',warn:'fa-triangle-exclamation'};
  el.innerHTML=`<i class="fa-solid ${ic[type]||ic.info} text-gold-light text-sm flex-shrink-0"></i><span>${msg}</span>`;
  c.appendChild(el);
  setTimeout(()=>{el.style.opacity='0';el.style.transition='opacity .4s';setTimeout(()=>el.remove(),400);},2800);
}

// ============ STARS ============
function stars(r){let s='';for(let i=1;i<=5;i++)s+=`<i class="fa-${i<=r?'solid':'regular'} fa-star text-[#C9A84C] text-xs"></i>`;return s;}

// ============ MOBILE MENU ============
function openMobileMenu(){document.getElementById('mobileMenu').classList.add('open');document.getElementById('menuOverlay').classList.add('open');renderMobileAuth();}
function closeMobileMenu(){document.getElementById('mobileMenu').classList.remove('open');document.getElementById('menuOverlay').classList.remove('open');}
function renderMobileAuth(){
  const u=gu(),a=document.getElementById('mobileAuthArea');
  a.innerHTML=u
    ?`<button onclick="askLogout();closeMobileMenu()" class="w-full flex items-center gap-2 bg-[#FDF6E3] text-[#5a3d0a] px-4 py-2.5 rounded text-xs font-bold border border-[#e0c97a]"><i class="fa-solid fa-user text-gold"></i>${u.name} <span class="ml-auto text-muted font-normal">Sign out</span></button>`
    :`<button onclick="openAuth();closeMobileMenu()" class="w-full bg-gold text-white px-4 py-2.5 rounded text-xs font-bold uppercase tracking-widest hover:bg-gold-dark transition-colors"><i class="fa-solid fa-right-to-bracket mr-2"></i>Sign In</button>`;
}

// ============ NAVIGATION ============
function _goInternal(page,arg){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const el=document.getElementById('page-'+page);
  if(!el){document.getElementById('page-404').classList.add('active');return;}
  el.classList.add('active');currentPage=page;
  document.querySelectorAll('.nav-link').forEach(a=>a.classList.toggle('active',a.dataset.page===page));
  if(page==='home') renderHome();
  else if(page==='shop'){shopFilter=arg||shopFilter;renderShop();}
  else if(page==='detail'&&arg){detailId=arg;detailQty=1;renderDetail(arg);}
  else if(page==='wishlist') renderWishlist();
  else if(page==='cartpage') renderCartPage();
  else if(page==='orders') renderOrders();
  window.scrollTo(0,0);updateBackBtn();
}
function go(page,arg){
  if(currentPage) pageHistory.push({page:currentPage,arg:shopFilter});
  _goInternal(page,arg);
}
function goBack(){if(pageHistory.length){const h=pageHistory.pop();_goInternal(h.page,h.arg);}updateBackBtn();}
function updateBackBtn(){const b=document.getElementById('backBtn');b.style.display=pageHistory.length&&currentPage!=='home'?'flex':'none';}

// ============ CARD HTML ============
function cardHTML(p){
  const cat=CATS[p.cat],w=gw();
  const disc=p.old?Math.round((1-p.price/p.old)*100):0;
  return `<div class="prod-card bg-white rounded border border-[#ede5d4] overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-300 flex flex-col" onclick="go('detail',${p.id})">
    <div class="relative overflow-hidden bg-[#f9f5ec]" style="padding-top:75%">
      <img src="${p.img}" alt="${p.name}" class="card-img absolute inset-0 w-full h-full object-cover" loading="lazy">
      ${p.tag==='disc'?`<div class="absolute top-2 left-2 bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded tracking-wider">-${disc}%</div>`:p.tag==='new'?'<div class="absolute top-2 left-2 bg-gold text-white text-[9px] font-bold px-2 py-0.5 rounded tracking-wider">NEW</div>':''}
      <button class="wish-btn absolute top-2 right-2 w-7 h-7 bg-white rounded-full flex items-center justify-center text-xs shadow-md hover:scale-110 transition-all text-[#bbb]${w.includes(p.id)?' on':''}" onclick="event.stopPropagation();twish(${p.id},this)">
        <i class="fa-${w.includes(p.id)?'solid':'regular'} fa-heart${w.includes(p.id)?'':' text-[#bbb]'}"></i>
      </button>
    </div>
    <div class="p-3 sm:p-4 flex flex-col flex-1">
      <div class="text-[9px] text-gold-light font-bold uppercase tracking-[1.5px] mb-1"><i class="fa-solid ${cat?cat.icon:'fa-sparkles'} mr-1"></i>${cat?cat.label:p.cat}</div>
      <h3 class="font-serif text-sm sm:text-[15px] font-light tracking-wide mb-1 leading-snug flex-1">${p.name}</h3>
      <div class="flex items-center gap-1 mb-2">${stars(p.rating)}<span class="text-[10px] text-muted ml-1 hidden sm:inline">(${p.reviews})</span></div>
      <div class="flex items-center justify-between mt-auto">
        <div class="text-sm sm:text-base font-bold text-gold">$${p.price}<span class="text-[10px] text-muted font-normal hidden sm:inline">/${p.unit}</span></div>
        <button class="bg-gold text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-widest px-2 sm:px-3 py-1.5 rounded hover:bg-gold-dark transition-colors" onclick="event.stopPropagation();atc(${p.id})"><i class="fa-solid fa-plus mr-0.5 sm:mr-1"></i><span class="hidden sm:inline">Add</span></button>
      </div>
    </div>
  </div>`;
}

function renderHome(){
  const bc=cat=>PRODS.filter(p=>p.cat===cat);
  document.getElementById('homeFloral').innerHTML=bc('floral').slice(0,4).map(cardHTML).join('');
  document.getElementById('homeWoody').innerHTML=bc('woody').slice(0,4).map(cardHTML).join('');
  document.getElementById('homeOriental').innerHTML=bc('oriental').slice(0,4).map(cardHTML).join('');
}
function renderShop(){
  let list=[...PRODS];
  if(shopFilter!=='all') list=list.filter(p=>p.cat===shopFilter);
  if(shopQuery) list=list.filter(p=>p.name.toLowerCase().includes(shopQuery)||p.cat.includes(shopQuery)||(p.tags&&p.tags.some(t=>t.toLowerCase().includes(shopQuery))));
  if(shopSort==='price-asc') list.sort((a,b)=>a.price-b.price);
  else if(shopSort==='price-desc') list.sort((a,b)=>b.price-a.price);
  else if(shopSort==='name') list.sort((a,b)=>a.name.localeCompare(b.name));
  else if(shopSort==='rating') list.sort((a,b)=>b.rating-a.rating);
  document.getElementById('shopGrid').innerHTML=list.length?list.map(cardHTML).join(''):'<div class="col-span-4 text-center py-16 text-muted"><i class="fa-solid fa-magnifying-glass text-3xl mb-3 block text-[#ddd]"></i><p class="font-serif text-lg font-light">No fragrances found</p></div>';
  const cat=CATS[shopFilter];
  document.getElementById('shopTitle').textContent=cat?cat.label:'All Fragrances';
  document.getElementById('shopCount').textContent=list.length+' products found';
}
function filterShop(cat,btn){
  document.querySelectorAll('#shopCats .scat').forEach(b=>{b.classList.remove('active','bg-gold','text-white','border-gold');b.classList.add('text-muted','border-[#ede5d4]');});
  btn.classList.add('active','bg-gold','text-white','border-gold');btn.classList.remove('text-muted','border-[#ede5d4]');
  shopFilter=cat;renderShop();
}
function sortShop(v){shopSort=v;renderShop();}
function shopSearchFn(){shopQuery=document.getElementById('shopSearch').value.trim().toLowerCase();renderShop();}
function heroSearch(){
  const q=document.getElementById('hs').value.trim().toLowerCase();if(!q)return;
  shopFilter='all';shopSort='default';shopQuery=q;go('shop','all');
  setTimeout(()=>{
    const res=PRODS.filter(p=>p.name.toLowerCase().includes(q)||p.cat.includes(q)||(p.tags&&p.tags.some(t=>t.toLowerCase().includes(q))));
    document.getElementById('shopGrid').innerHTML=res.length?res.map(cardHTML).join(''):'<div class="col-span-4 text-center py-16 text-muted"><i class="fa-solid fa-magnifying-glass text-3xl mb-3 block text-[#ddd]"></i><p class="font-serif text-lg font-light">No results found</p></div>';
    document.getElementById('shopTitle').textContent=`Search: "${q}"`;
    document.getElementById('shopCount').textContent=res.length+' results';
    document.getElementById('shopSearch').value=q;
  },60);
}
function renderDetail(id){
  const p=PRODS.find(x=>x.id===id);if(!p)return;
  document.getElementById('detailBc').textContent=p.name;
  document.getElementById('dImg').src=p.img;document.getElementById('dImg').alt=p.name;
  const cat=CATS[p.cat];
  document.getElementById('dCat').innerHTML=`<i class="fa-solid ${cat?cat.icon:'fa-sparkles'} mr-1.5"></i>${cat?cat.label.toUpperCase():p.cat.toUpperCase()}`;
  document.getElementById('dName').textContent=p.name;
  document.getElementById('dStars').innerHTML=stars(p.rating);
  document.getElementById('dRev').textContent=p.reviews+' customer reviews';
  document.getElementById('dPrice').innerHTML=`$${p.price}<span class="text-sm text-muted font-light">/${p.unit}</span>`;
  const orig=document.getElementById('dOrig');orig.textContent=p.old?`Was $${p.old}`:'';orig.classList.toggle('hidden',!p.old);
  document.getElementById('dDesc').textContent=p.desc;
  document.getElementById('dTags').innerHTML=p.tags.map(t=>`<span class="bg-[#FDF6E3] text-[#5a3d0a] text-[10px] font-bold px-3 py-1 rounded uppercase tracking-wide">${t}</span>`).join('');
  document.getElementById('dQty').textContent=1;detailQty=1;
  const w=gw(),wb=document.getElementById('dWish');
  wb.className=`wish-btn${w.includes(id)?' on':''} bg-white border-[1.5px] border-[#ede5d4] px-4 py-3 rounded text-base cursor-pointer transition-all`;
  wb.innerHTML=`<i class="fa-${w.includes(id)?'solid':'regular'} fa-heart${w.includes(id)?'':' text-[#bbb]'}"></i>`;
  document.getElementById('relatedGrid').innerHTML=PRODS.filter(x=>x.id!==id&&x.cat===p.cat).slice(0,4).map(cardHTML).join('');
}
function chDQ(d){detailQty=Math.max(1,detailQty+d);document.getElementById('dQty').textContent=detailQty;}
function addDetailToCart(){const p=PRODS.find(x=>x.id===detailId);if(!p)return;let c=gc();const ex=c.find(x=>x.id===detailId);if(ex)ex.qty+=detailQty;else c.push({...p,qty:detailQty});sc(c);updateBadges();toast(`${p.name} added to cart`,'success');}
function toggleDetailWish(){
  let w=gw();const wb=document.getElementById('dWish');
  if(w.includes(detailId)){w=w.filter(x=>x!==detailId);wb.className='wish-btn bg-white border-[1.5px] border-[#ede5d4] px-4 py-3 rounded text-base cursor-pointer transition-all';wb.innerHTML='<i class="fa-regular fa-heart text-[#bbb]"></i>';toast('Removed from wishlist');}
  else{w.push(detailId);wb.className='wish-btn on bg-white border-[1.5px] border-[#ede5d4] px-4 py-3 rounded text-base cursor-pointer transition-all';wb.innerHTML='<i class="fa-solid fa-heart"></i>';toast('Saved to wishlist','success');}
  sw(w);updateBadges();
}
function atc(id){const p=PRODS.find(x=>x.id===id);let c=gc();const ex=c.find(x=>x.id===id);if(ex)ex.qty++;else c.push({...p,qty:1});sc(c);updateBadges();toast(`${p.name} added to cart`,'success');}
function twish(id,btn){
  let w=gw();
  if(w.includes(id)){w=w.filter(x=>x!==id);btn.className='wish-btn w-7 h-7 bg-white rounded-full flex items-center justify-center text-xs shadow-md hover:scale-110 transition-all text-[#bbb]';btn.innerHTML='<i class="fa-regular fa-heart text-[#bbb]"></i>';toast('Removed from wishlist');}
  else{w.push(id);btn.className='wish-btn on w-7 h-7 bg-white rounded-full flex items-center justify-center text-xs shadow-md hover:scale-110 transition-all';btn.innerHTML='<i class="fa-solid fa-heart"></i>';toast('Saved to wishlist','success');}
  sw(w);updateBadges();if(currentPage==='wishlist')renderWishlist();
}
function renderWishlist(){
  const w=gw(),prods=PRODS.filter(p=>w.includes(p.id));
  document.getElementById('wishGrid').innerHTML=prods.map(cardHTML).join('');
  document.getElementById('wishEmpty').classList.toggle('hidden',prods.length>0);
}
function clearWish(){sw([]);updateBadges();renderWishlist();toast('Wishlist cleared');}
function renderCartPage(){
  const c=gc(),el=document.getElementById('cartPgContent');
  if(!c.length){el.innerHTML=`<div class="text-center py-20 text-muted"><i class="fa-solid fa-bag-shopping text-5xl text-[#ddd] mb-4 block"></i><p class="font-serif text-xl font-light mb-4">Your cart is empty</p><button onclick="go('shop','all')" class="bg-gold text-white px-7 py-3 rounded text-xs font-bold uppercase tracking-widest hover:bg-gold-dark transition-colors">Browse Collection</button></div>`;return;}
  const sub=c.reduce((a,x)=>a+x.price*x.qty,0),ship=sub>=120?0:12,total=sub+ship;
  el.innerHTML=`<div class="flex flex-col lg:flex-row gap-5">
    <div class="flex-1 min-w-0">
      <div class="bg-white rounded border border-[#ede5d4] overflow-hidden mb-4">
        <div class="hidden sm:grid grid-cols-[3fr_1fr_auto_1fr_auto] bg-surface px-5 py-2.5 text-[10px] font-bold text-muted uppercase tracking-widest border-b border-[#f5edd8]"><span>Fragrance</span><span>Price</span><span>Qty</span><span>Total</span><span></span></div>
        ${c.map(x=>`<div class="flex sm:grid sm:grid-cols-[3fr_1fr_auto_1fr_auto] items-center px-3 sm:px-5 py-3 border-t border-[#f5edd8] gap-3 flex-wrap">
          <div class="flex items-center gap-3 min-w-0"><img src="${x.img}" alt="${x.name}" class="w-12 h-12 rounded object-cover cursor-pointer flex-shrink-0 hover:opacity-90" onclick="go('detail',${x.id})"><div class="min-w-0"><div class="font-serif text-sm sm:text-[15px] font-light truncate">${x.name}</div><div class="text-[10px] text-muted hidden sm:block">${CATS[x.cat]?CATS[x.cat].label:x.cat} · ${x.unit}</div></div></div>
          <div class="text-sm font-medium hidden sm:block">$${x.price}</div>
          <div class="flex items-center gap-1"><button class="qty-btn !w-6 !h-6 text-sm" onclick="cpQty(${x.id},-1)">−</button><span class="text-sm font-semibold w-5 text-center">${x.qty}</span><button class="qty-btn !w-6 !h-6 text-sm" onclick="cpQty(${x.id},1)">+</button></div>
          <div class="text-sm font-bold text-gold">$${x.price*x.qty}</div>
          <button onclick="cpDel(${x.id})" class="text-red-400 hover:text-red-600 transition-colors"><i class="fa-solid fa-trash text-sm"></i></button>
        </div>`).join('')}
      </div>
    </div>
    <div class="w-full lg:w-72 flex-shrink-0">
      <div class="bg-white rounded border border-[#ede5d4] p-5 lg:sticky lg:top-20">
        <h3 class="font-serif text-lg font-light tracking-wide mb-4">Order Summary</h3>
        <div class="flex justify-between py-2 text-sm border-b border-[#f5edd8]"><span>Subtotal</span><span>$${sub}</span></div>
        <div class="flex justify-between py-2 text-sm border-b border-[#f5edd8]"><span>Shipping</span><span>${ship===0?'<span class="text-gold font-semibold">FREE</span>':'$'+ship}</span></div>
        ${ship>0?`<p class="text-[11px] text-muted py-2"><i class="fa-solid fa-circle-info text-gold mr-1"></i>Add $${120-sub} more for free shipping</p>`:`<p class="text-[11px] text-gold py-2"><i class="fa-solid fa-check mr-1"></i>You qualify for free shipping!</p>`}
        <div class="flex justify-between pt-3 text-base font-bold text-gold"><span>Total</span><span>$${total}</span></div>
        <button onclick="openCheckout(${total},${sub},${ship})" class="w-full bg-gold-light text-[#1a0f00] text-xs font-bold uppercase tracking-widest py-3 rounded mt-4 hover:bg-gold hover:text-white transition-colors"><i class="fa-solid fa-lock mr-1.5"></i>Checkout</button>
        <button onclick="go('shop','all')" class="w-full border border-[#ede5d4] text-muted text-xs font-bold uppercase tracking-widest py-2.5 rounded mt-2 hover:border-muted transition-colors"><i class="fa-solid fa-arrow-left mr-1"></i>Continue Shopping</button>
      </div>
    </div>
  </div>`;
}
function cpQty(id,d){let c=gc();const i=c.find(x=>x.id===id);if(!i)return;i.qty+=d;if(i.qty<=0)c=c.filter(x=>x.id!==id);sc(c);updateBadges();renderCartPage();}
function cpDel(id){sc(gc().filter(x=>x.id!==id));updateBadges();renderCartPage();toast('Item removed');}

// ============ ORDERS ============
function renderOrders(){
  const u=gu(),el=document.getElementById('ordersContent');
  if(!u){el.innerHTML=`<div class="text-center py-12 bg-white rounded border border-[#ede5d4] p-8"><i class="fa-solid fa-user text-4xl text-[#ddd] mb-4 block"></i><p class="font-serif text-lg font-light mb-4">Please sign in to view your orders</p><button onclick="openAuth()" class="bg-gold text-white px-7 py-3 rounded text-xs font-bold uppercase tracking-widest hover:bg-gold-dark transition-colors">Sign In</button></div>`;return;}
  const orders=JSON.parse(localStorage.getItem('ml_orders_'+u.email)||'[]');
  if(!orders.length){el.innerHTML=`<div class="text-center py-12 bg-white rounded border border-[#ede5d4] p-8"><i class="fa-solid fa-box-open text-4xl text-[#ddd] mb-4 block"></i><p class="font-serif text-lg font-light mb-4">No orders yet</p><button onclick="go('shop','all')" class="bg-gold text-white px-7 py-3 rounded text-xs font-bold uppercase tracking-widest hover:bg-gold-dark transition-colors">Start Shopping</button></div>`;return;}
  el.innerHTML=orders.reverse().map(o=>`<div class="bg-white rounded border border-[#ede5d4] p-5 mb-4"><div class="flex justify-between items-start mb-3 flex-wrap gap-2"><div><div class="font-bold text-sm">${o.id}</div><div class="text-xs text-muted">${o.date}</div></div><span class="bg-[#FDF6E3] text-gold text-[10px] font-bold px-3 py-1 rounded uppercase tracking-wide border border-[#e0c97a]">Confirmed</span></div><div class="text-sm text-muted border-t border-[#f5edd8] pt-3 flex justify-between"><span>Total: <strong class="text-gold">$${o.total}</strong></span><span>via ${o.payment}</span></div></div>`).join('');
}

// ============ CHECKOUT ============
let _coTotal=0,_coSub=0,_coShip=0;
function openCheckout(total,sub,ship){
  const u=gu();if(!u){toast('Please sign in to checkout','warn');openAuth();return;}
  _coTotal=total;_coSub=sub;_coShip=ship;
  if(u) document.getElementById('coEmail').value=u.email||'';
  coStep(1);openModal('checkoutModal');
}
function coStep(n){
  [1,2,3].forEach(i=>{
    document.getElementById('coPage'+i).classList.toggle('hidden',i!==n);
    const t=document.getElementById('coTab'+i);
    t.classList.toggle('text-gold',i===n);t.classList.toggle('border-gold',i===n);t.classList.toggle('bg-[#fdfbf7]',i===n);
    t.classList.toggle('text-muted',i!==n);t.classList.toggle('border-transparent',i!==n);
  });
  if(n===3){
    const c=gc();
    document.getElementById('coSummary').innerHTML=`<div class="font-serif text-base font-light tracking-wide mb-3">Order Items</div>${c.map(x=>`<div class="flex justify-between text-xs text-muted py-1.5 border-b border-[#f5edd8]"><span>${x.name} <span class="text-[#aaa]">× ${x.qty}</span></span><span class="font-semibold text-ink">$${x.price*x.qty}</span></div>`).join('')}<div class="flex justify-between text-xs text-muted py-1.5"><span>Shipping</span><span>${_coShip===0?'<span class="text-gold font-semibold">FREE</span>':'$'+_coShip}</span></div><div class="flex justify-between text-sm font-bold text-ink pt-2 border-t border-[#ede5d4]"><span>Total</span><span class="text-gold">$${_coTotal}</span></div>`;
  }
}
function selectPay(m){
  selectedPayment=m;
  ['card','cod','jazzcash','easypaisa'].forEach(id=>document.getElementById('pm-'+id).classList.toggle('selected',id===m));
  document.getElementById('cardFields').classList.toggle('hidden',m!=='card');
  document.getElementById('jazzFields').classList.toggle('hidden',m!=='jazzcash');
  document.getElementById('easyFields').classList.toggle('hidden',m!=='easypaisa');
  document.getElementById('codFields').classList.toggle('hidden',m!=='cod');
}
function placeOrder(){
  const fn=document.getElementById('coFname').value.trim(),ln=document.getElementById('coLname').value.trim();
  const em=document.getElementById('coEmail').value.trim(),ph=document.getElementById('coPhone').value.trim();
  const ad=document.getElementById('coAddr').value.trim(),ci=document.getElementById('coCity').value.trim();
  if(!fn||!ln||!em||!ph||!ad||!ci){toast('Please fill all required delivery fields','warn');coStep(1);return;}
  if(selectedPayment==='card'){
    if(!document.getElementById('coCardNum').value.trim()||!document.getElementById('coExpiry').value.trim()||!document.getElementById('coCvv').value.trim()||!document.getElementById('coCardName').value.trim()){toast('Please fill all card details','warn');coStep(2);return;}
  } else if(selectedPayment==='jazzcash'&&!document.getElementById('coJazz').value.trim()){toast('Enter your JazzCash number','warn');coStep(2);return;}
  else if(selectedPayment==='easypaisa'&&!document.getElementById('coEasy').value.trim()){toast('Enter your EasyPaisa number','warn');coStep(2);return;}
  closeModal('checkoutModal');
  window._oName=fn+' '+ln;window._oCity=ci;
  openModal('orderConfirmModal');
}
function confirmOrder(){
  closeModal('orderConfirmModal');
  const id='ML-'+Math.floor(100000+Math.random()*900000);
  const payL={card:'Credit/Debit Card',cod:'Cash on Delivery',jazzcash:'JazzCash',easypaisa:'EasyPaisa'};
  const u=gu();
  if(u){
    const orders=JSON.parse(localStorage.getItem('ml_orders_'+u.email)||'[]');
    orders.push({id,date:new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}),total:_coTotal,payment:payL[selectedPayment],city:window._oCity});
    localStorage.setItem('ml_orders_'+u.email,JSON.stringify(orders));
  }
  document.getElementById('osMsg').innerHTML=`Dear <strong>${window._oName||'Valued Client'}</strong>, your order is confirmed for delivery to <strong>${window._oCity||''}</strong>. Payment: <strong>${payL[selectedPayment]}</strong>.`;
  document.getElementById('osOrder').textContent='Order '+id;
  sc([]);updateBadges();renderCartPage();
  openModal('orderSuccessModal');
}
function orderDone(){closeModal('orderSuccessModal');go('home');toast('Thank you for your order! ✨','success');}

// ============ MODALS ============
function openModal(id){document.getElementById(id).classList.add('open');}
function closeModal(id){document.getElementById(id).classList.remove('open');}

// ============ AUTH ============
function openAuth(){openModal('authModal');}
function closeAuth(){closeModal('authModal');}
function showReg(){document.getElementById('lf').classList.add('hidden');document.getElementById('rf').classList.remove('hidden');}
function showLog(){document.getElementById('rf').classList.add('hidden');document.getElementById('lf').classList.remove('hidden');}
function showMsg(id,msg,ok){const el=document.getElementById(id);el.textContent=msg;el.className=`text-xs mt-2 px-3 py-2 rounded text-center ${ok?'bg-[#FDF6E3] text-gold':'bg-red-50 text-red-500'}`;}
function doLogin(){
  const e=document.getElementById('le').value.trim(),p=document.getElementById('lp').value;
  const u=JSON.parse(localStorage.getItem('ml_users')||'[]').find(x=>x.email===e&&x.pass===p);
  if(!u){showMsg('lm','Wrong email or password.',false);return;}
  su(u);showMsg('lm',`Bienvenue, ${u.name}!`,true);setTimeout(()=>{closeAuth();renderAuth();},800);
}
function doReg(){
  const n=document.getElementById('rn').value.trim(),e=document.getElementById('re').value.trim(),p=document.getElementById('rp').value;
  if(!n||!e||p.length<6){showMsg('rm','Please fill all fields (min 6 char password).',false);return;}
  let users=JSON.parse(localStorage.getItem('ml_users')||'[]');
  if(users.find(u=>u.email===e)){showMsg('rm','Email already registered.',false);return;}
  const u={name:n,email:e,pass:p};users.push(u);localStorage.setItem('ml_users',JSON.stringify(users));
  su(u);showMsg('rm',`Welcome, ${n}!`,true);setTimeout(()=>{closeAuth();renderAuth();},800);
}
function askLogout(){openModal('logoutModal');}
function confirmLogout(){localStorage.removeItem('ml_user');renderAuth();closeModal('logoutModal');toast('Signed out. À bientôt!');}
function renderAuth(){
  const u=gu(),a=document.getElementById('authArea');
  a.innerHTML=u
    ?`<button onclick="askLogout()" class="flex items-center gap-1.5 bg-[#FDF6E3] text-[#5a3d0a] px-3 py-1.5 rounded text-[11px] font-bold border border-[#e0c97a] hover:bg-[#f5edd8] transition-colors max-w-[120px] truncate"><i class="fa-solid fa-user text-gold text-xs flex-shrink-0"></i><span class="truncate">${u.name.split(' ')[0]}</span></button>`
    :`<button onclick="openAuth()" class="bg-gold text-white px-3 sm:px-4 py-2 rounded text-[11px] font-bold uppercase tracking-widest hover:bg-gold-dark transition-colors whitespace-nowrap"><i class="fa-solid fa-right-to-bracket mr-1"></i><span class="hidden sm:inline">Sign In</span></button>`;
}
function sendContact(){
  const n=document.getElementById('cn').value.trim(),e=document.getElementById('ce').value.trim(),m=document.getElementById('cm').value.trim(),msg=document.getElementById('contactMsg');
  if(!n||!e||!m){msg.className='text-xs mt-2 px-3 py-2 rounded text-center bg-red-50 text-red-500';msg.textContent='Please fill all required fields.';return;}
  msg.className='text-xs mt-2 px-3 py-2 rounded text-center bg-[#FDF6E3] text-gold';msg.textContent='✓ Message sent! We will reply within 24 hours.';
  ['cn','ce','cs','cm'].forEach(id=>{document.getElementById(id).value='';});
}
function updateBadges(){
  const c=gc(),w=gw(),cn=c.reduce((a,x)=>a+x.qty,0);
  const cb=document.getElementById('cBadge'),wb=document.getElementById('wBadge');
  cb.textContent=cn;cb.style.display=cn?'flex':'none';
  wb.textContent=w.length;wb.style.display=w.length?'flex':'none';
}

// Card formatting
document.getElementById('coCardNum').addEventListener('input',function(){this.value=this.value.replace(/\D/g,'').replace(/(\d{4})(?=\d)/g,'$1 ').trim().slice(0,19);});
document.getElementById('coExpiry').addEventListener('input',function(){this.value=this.value.replace(/\D/g,'').replace(/(\d{2})(?=\d)/g,'$1 / ').slice(0,7);});

// Modal backdrop click
['authModal','checkoutModal','logoutModal','orderConfirmModal','orderSuccessModal'].forEach(id=>{
  document.getElementById(id).addEventListener('click',function(e){if(e.target===this)closeModal(id);});
});

// Scroll effect
window.addEventListener('scroll',()=>document.getElementById('mainNav').classList.toggle('scrolled',window.scrollY>10));

// ============ FOOTER ============
const footerHTML=`<footer style="background:#0d0a07" class="px-4 sm:px-8 py-10">
  <div class="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mb-8">
    <div class="col-span-2 sm:col-span-1">
      <div class="font-serif text-2xl text-[#c9a84c] mb-2 tracking-wider">Maison <em>Lumière</em></div>
      <p class="text-[#6a5a40] text-xs leading-relaxed mb-4">Handcrafted luxury fragrances since 1924. Each bottle holds a story waiting to be made.</p>
      <div class="flex gap-2">
        <div class="w-8 h-8 border border-[#1a1208] flex items-center justify-center text-[#6a5a40] cursor-pointer rounded hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all text-xs"><i class="fa-brands fa-instagram"></i></div>
        <div class="w-8 h-8 border border-[#1a1208] flex items-center justify-center text-[#6a5a40] cursor-pointer rounded hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all text-xs"><i class="fa-brands fa-facebook"></i></div>
        <div class="w-8 h-8 border border-[#1a1208] flex items-center justify-center text-[#6a5a40] cursor-pointer rounded hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all text-xs"><i class="fa-brands fa-tiktok"></i></div>
        <div class="w-8 h-8 border border-[#1a1208] flex items-center justify-center text-[#6a5a40] cursor-pointer rounded hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all text-xs"><i class="fa-brands fa-pinterest"></i></div>
      </div>
    </div>
    <div>
      <h4 class="text-white text-[10px] font-bold uppercase tracking-widest mb-3">Collections</h4>
      <ul class="space-y-2">
        <li onclick="go('shop','floral')" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-solid fa-seedling text-[#8B6914] mr-2 text-[10px]"></i>Floral</li>
        <li onclick="go('shop','woody')" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-solid fa-tree text-[#8B6914] mr-2 text-[10px]"></i>Woody & Oud</li>
        <li onclick="go('shop','oriental')" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-solid fa-moon text-[#8B6914] mr-2 text-[10px]"></i>Oriental</li>
        <li onclick="go('shop','fresh')" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-solid fa-droplet text-[#8B6914] mr-2 text-[10px]"></i>Fresh</li>
        <li onclick="go('shop','gourmand')" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-solid fa-jar text-[#8B6914] mr-2 text-[10px]"></i>Gourmand</li>
      </ul>
    </div>
    <div>
      <h4 class="text-white text-[10px] font-bold uppercase tracking-widest mb-3">Account</h4>
      <ul class="space-y-2">
        <li onclick="openAuth()" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-solid fa-user text-[#8B6914] mr-2 text-[10px]"></i>My Account</li>
        <li onclick="go('cartpage')" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-solid fa-bag-shopping text-[#8B6914] mr-2 text-[10px]"></i>Cart</li>
        <li onclick="go('wishlist')" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-regular fa-heart text-[#8B6914] mr-2 text-[10px]"></i>Wishlist</li>
        <li onclick="go('orders')" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-solid fa-box text-[#8B6914] mr-2 text-[10px]"></i>Order History</li>
      </ul>
    </div>
    <div>
      <h4 class="text-white text-[10px] font-bold uppercase tracking-widest mb-3">Help</h4>
      <ul class="space-y-2">
        <li onclick="go('contact')" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-solid fa-headset text-[#8B6914] mr-2 text-[10px]"></i>Contact Us</li>
        <li onclick="go('guide')" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-solid fa-book text-[#8B6914] mr-2 text-[10px]"></i>Fragrance Guide</li>
        <li onclick="go('privacy')" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-solid fa-shield text-[#8B6914] mr-2 text-[10px]"></i>Privacy Policy</li>
        <li onclick="go('terms')" class="text-[#6a5a40] text-xs cursor-pointer hover:text-[#c9a84c] transition-colors"><i class="fa-solid fa-file-lines text-[#8B6914] mr-2 text-[10px]"></i>Terms & Conditions</li>
      </ul>
    </div>
  </div>
  <div class="border-t border-[#1a1208] pt-5 flex flex-col sm:flex-row justify-between items-center gap-2">
    <p class="text-[#4a3a20] text-xs tracking-wide">© 2026 Maison Lumière. All rights reserved.</p>
    <p class="text-[#4a3a20] text-xs"><i class="fa-solid fa-heart text-[#8B6914] text-[10px] mx-1"></i>Crafted for fragrance lovers worldwide</p>
  </div>
</footer>`;

['homeFooter','shopFooter','detailFooter','wishFooter','cartFooter','contactFooter','guideFooter','ordersFooter','privacyFooter','termsFooter'].forEach(id=>{
  const el=document.getElementById(id);if(el)el.innerHTML=footerHTML;
});

// ============ INIT ============
_goInternal('home');
updateBackBtn();
renderAuth();
updateBadges();
