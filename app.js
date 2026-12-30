'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const families=['Light Fittings','Wires & Cables','Switches & Sockets','Circuit Protection','LED Strips & Drivers','Conduits & Fittings','UPS & Power','Smart Controls','Data & USB','Emergency & Safety','Industrial Controls','Lamps & Bulbs'];
const products=[
 [0,'LED Downlight','downlight','A cylindrical surface-mounted light that directs light down onto a counter, display or walkway. The dark housing frames a reflective inner cone.','Share your preferred wattage, beam angle and light colour.'],
 [1,'Power Cable','coil','An insulated multi-core cable with a protective outer jacket. Request cable by length for a new installation or an existing cable run.','Send the core count, conductor size and total length in metres.'],
 [4,'LED Strip Lights','strip','A flexible line of LEDs for shelving, display cabinets and recessed lighting. A matching profile can soften the light and hide individual LEDs.','Include the length, light colour and voltage you need.'],
 [0,'Pendant Light','part-0','A suspended light with a dome shade that directs light onto a table or counter. A warm inner finish gives the shade a soft glow.','Tell us the shade diameter, finish and drop length.'],
 [0,'LED Panel','part-1','A slim square fitting with a broad, diffused face for even illumination in offices, shops and corridors.','Share the ceiling opening size, wattage and light colour.'],
 [0,'Track Spotlight','part-2','An adjustable lamp for a lighting track. Aim it at retail displays, artwork or shelves and reposition it as the layout changes.','Send a photo of the track, along with the finish and wattage.'],
 [1,'Single-core Wire','part-3','One insulated conductor supplied in a coil. Colour and conductor size help identify the wire required for a project.','Specify the wire size, insulation colour and length.'],
 [1,'Flexible Cable','part-4','A flexible sheathed cord with insulated conductors. Available configurations depend on the equipment and intended use.','Send the cable marking, core count and length.'],
 [1,'Cable Connectors','part-5','Compact connectors with individual levers to hold conductors at a wiring junction.','Specify the wire type, conductor size and number of ports.'],
 [2,'Wall Switch','part-6','A flush wall plate with separate rocker switches for controlling multiple lighting groups from one position.','Choose the finish and tell us the gang count and switching type.'],
 [2,'UK Wall Socket','item-2','A switched three-pin wall socket in a square faceplate for UK-style plugs.','Include the socket rating, gang count and finish.'],
 [2,'Dimmer Switch','part-7','A rotary wall control for adjusting the brightness of compatible dimmable lamps.','Include the lamp type, driver model and total wattage.'],
 [2,'Blanking Plate','part-8','A plain faceplate that covers an unused wall box and matches nearby switches and sockets.','Share the box size, fixing centres and finish.'],
 [3,'Miniature Circuit Breaker','item-3','A modular breaker for overload and short-circuit protection in a distribution board. Also known as an MCB.','Send the specified current, trip curve, breaking capacity and poles.'],
 [3,'Residual Current Breaker','part-9','An RCCB detects an imbalance between outgoing and returning current and disconnects the circuit when its trip threshold is reached.','Share the RCCB type, rated current, sensitivity and pole count.'],
 [3,'Distribution Board','part-10','An enclosure that groups circuit protection devices behind a front cover, keeping circuit controls together.','Tell us the number of ways, mounting style and enclosure rating.'],
 [4,'LED Driver','part-11','A power supply for compatible LED lighting. Output type and rating are important when matching a replacement driver.','Send a clear photo of the driver label or its output details.'],
 [4,'Aluminium LED Profile','part-12','A rigid channel for LED tape with a diffuser to soften the light. Useful for clean lines along shelves and cabinetry.','Share the strip width, profile shape and length.'],
 [4,'Strip Connectors','part-13','Small clip-on connectors for joining sections of compatible LED tape or connecting a strip to a lead.','Confirm the width, pin count and connector shape.'],
 [5,'Flexible Conduit','item-5','A flexible protective sleeve for cable routes that change direction around equipment or corners.','Include the diameter, material and length.'],
 [5,'Metal Conduit','item-5','Rigid metal tubing for routing and protecting cables along walls and ceilings.','Include the diameter, finish and total length.'],
 [5,'PVC Conduit','part-14','Lightweight, rigid plastic tubing for organising and enclosing wiring runs.','Share the diameter, wall thickness and required length.'],
 [5,'Conduit Couplings','part-15','Straight fittings for joining two lengths of compatible conduit into a continuous run.','Specify the conduit size, material and connection type.']
].map(([family,name,image,description,tip],id)=>({id,family,name,image:'assets/'+image+'.webp',description,tip}));
// All site assets are relative to the current document, including on project Pages.
const asset = path => window.vvmAsset ? window.vvmAsset(path) : path;
const {brands,types,rows}=window.VVM;
const encodeText=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const normalize=s=>String(s).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,'');
const brandList=Object.entries(brands);
const counts={};
for (const [brand,src,type,title,options,art] of rows) {
  const [family,,description,tip]=types[type];
  const b=brands[brand],name=b.name+' · '+title;
  const rank=counts[brand]||0;
  products.push({id:products.length,brand,name,title,options,family,art,description,tip,source:b.sources[src],rank});
  counts[brand]=rank+1;
}
const labelFor=(p,v)=>v ? p.name+' · '+v : p.name;
const indexByLabel=new Map();
for(const p of products){
  p.options ||= [];
  p.keys=[p.name,...p.options.map(v=>labelFor(p,v))];
  p.keys.forEach(key=>indexByLabel.set(key,p));
  p.tokens=[normalize(p.name),...p.options.map(normalize)];
  p.search=normalize([p.name,families[p.family],...p.options,p.description].join(' '));
}
// The original marks are shown through rectangular viewports on the uploaded card.
function badge(k) {
  const b=brands[k],[x,y,w,h]=b.box;
  return '<svg class="mark" aria-hidden="true" viewBox="'+b.box.join(' ')+'" style="--ratio:'+w/h+'"><image width="1600" height="965" href="'+asset('assets/brand-card.webp')+'"/></svg>';
}
function artwork(p) {
  if(p.art==='-')return badge(p.brand);
  if(typeof p.art==='number'){
    const s=Math.floor(p.art/16),x=(p.art%4)*100/3,y=Math.floor(p.art%16/4)*100/3;
    return '<i class="sprite" aria-hidden="true" style="background-image:url('+asset('assets/catalog-'+s+'.webp')+');background-position:'+x+'% '+y+'%"></i>';
  }
  return '<img loading="lazy" alt="" src="'+asset(p.image||'assets/'+p.art+'.webp')+'">';
}
const hasSelection=p=>p.keys.some(k=>selected.has(k));
const pinArt=['item-0','item-1','item-2','item-3','item-4',32,16,21,19,9,22,1];
const params=new URLSearchParams(window.vvmSearch??location.search);
const initialHash=window.vvmHash??location.hash;
const catalogSections={
 osr:[[0,'General lighting'],[7,'Automotive'],[8,'Inspection lights']],phi:[[1,'All lighting'],[6,'Indoor'],[4,'Outdoor'],[7,'LED lamps'],[9,'LED electronics']],syl:[[0,'Product catalogue'],[1,'Ranges']],
 bar:[[1,'Rigid GI fittings'],[2,'UL fittings'],[3,'Utility boxes']],rr:[[0,'Wires & cables'],[17,'Data & communication']],eat:[[0,'Protection'],[1,'Backup & UPS'],[3,'Controls'],[4,'Safety']],
 leg:[[0,'Product index'],[1,'Distribution'],[2,'Wiring'],[4,'Networks'],[5,'UPS']],mk:[[0,'Wiring devices'],[4,'Cable management']],sch:[[0,'Low voltage'],[2,'Switches & sockets'],[8,'UPS'],[4,'Enclosures']],
 oly:[[0,'Emergency lighting'],[1,'Spot Light'],[2,'Easy Light']],duc:[[0,'Cable catalogue'],[11,'Low voltage'],[12,'Medium voltage'],[13,'High voltage']],dec:[[1,'PVC systems'],[2,'Metal systems']],
 hag:[[0,'Product catalogue'],[1,'Protection'],[2,'Wiring'],[3,'Switchgear']],abb:[[0,'Product index'],[1,'MCBs'],[2,'MCCBs'],[4,'Softstarters']]
};
if($('#brandGrid')){
  $('#brandGrid').innerHTML=brandList.map(([k,b],i)=>'<a class="maker" style="--i:'+i+'" href="products.html?brand='+k+'" aria-label="'+encodeText(b.name)+' — '+counts[k]+' products and ranges"><span class="markBox">'+badge(k)+'</span><span class="markNote">'+counts[k]+' listings <b aria-hidden="true">↗</b></span></a>').join('');
}
// Alternate product families on the unfiltered page while keeping the three featured items.
const featuredOrder=['phi','duc','eat','sch','rr','oly','mk','abb','osr','hag','syl','dec','bar','leg'];
const score=p=>p.brand?3+p.rank*15+featuredOrder.indexOf(p.brand):p.id<3?p.id:17+(p.id-3)*15;
const catalogue=products.slice().sort((a,b)=>score(a)-score(b));

products.find(p=>p.name==='Metal Conduit').art=32;
const quote=$('#quote'),details=$('#details'),dialog=$('#detail');
const selected=new Map();
// Respect the device setting at startup. The visitor can opt in for this tab.
const systemMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const reduce = new EventTarget();
function syncMotion(allow) {
  const before = reduce.matches;
  reduce.matches = systemMotion.matches && !allow;
  document.documentElement.classList.toggle('allowMotion',!!allow);
  if (before !== undefined && before !== reduce.matches) reduce.dispatchEvent(new Event('change'));
}
function setMotionOverride(allow) {
  try {
    if (allow) sessionStorage.setItem('vvmAllowMotion','1');
    else sessionStorage.removeItem('vvmAllowMotion');
  } catch {}
  syncMotion(allow);
}
function readMotion() {
  let allow=false;
  try { allow=sessionStorage.getItem('vvmAllowMotion')==='1'; } catch {}
  syncMotion(allow && systemMotion.matches);
}
readMotion();
window.addEventListener('pageshow', readMotion);
const motionChange = () => setMotionOverride(false);
if (systemMotion.addEventListener) systemMotion.addEventListener('change',motionChange);
else if (systemMotion.addListener) systemMotion.addListener(motionChange);
const getProduct=name=>indexByLabel.get(name);
function loadSelection(){
  try{
    const saved=JSON.parse(sessionStorage.getItem('vvmSelection')||'[]');
    selected.clear();
    for(const [name,n] of saved) if(getProduct(name)&&Number.isInteger(n)&&n>0&&n<=999999)selected.set(name,n);
    details.value=sessionStorage.getItem('vvmNote')||'';
    $('#buyer').value=sessionStorage.getItem('vvmName')||'';
    $('#recipient').value=sessionStorage.getItem('vvmTo')==='971526542779'?'971526542779':'971527328986';
  }catch{}
  updateCount();
}
function updateCount(){
  try{sessionStorage.setItem('vvmSelection',JSON.stringify([...selected]))}catch{}
  $('.count').hidden=!selected.size;
  $('.count').textContent=selected.size;
  all('.product').forEach(card=>card.classList.toggle('picked',hasSelection(products[+card.dataset.detail])));
}
window.addEventListener('pageshow',loadSelection);
$('#quoteForm').addEventListener('input',()=>{
  try{for(const [id,key] of [['details','Note'],['buyer','Name'],['recipient','To']])sessionStorage.setItem('vvm'+key,$('#'+id).value)}catch{}
});
function toggleMenu(show){
  $('#menuButton').setAttribute('aria-expanded',String(show));
  $('#nav').classList.toggle('open',show);
  $('#menuButton use').setAttribute('href',show?'#close':'#menu');
}
$('#menuButton').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
const hero=$('.showcase');
const menu=all('nav a');
function onScroll(){
  $('header').classList.toggle('solid',scrollY>20);
  const maxScroll=document.documentElement.scrollHeight-innerHeight;
  $('.readTrack').style.transform='scaleX('+(maxScroll>0?Math.max(0,Math.min(1,scrollY/maxScroll)):0)+')';
  if(!hero)return;
  document.body.classList.toggle('pastHero',scrollY>Math.min(120,innerHeight*.18));
  let index=0;
  if($('#products').getBoundingClientRect().top<innerHeight*.4)index=1;
  if($('#brands').getBoundingClientRect().top<innerHeight*.4)index=2;
  if($('#about').getBoundingClientRect().top<innerHeight*.4)index=3;
  if($('#contact').getBoundingClientRect().top<innerHeight*.4 ||
    scrollY+innerHeight>=document.documentElement.scrollHeight-3)index=4;
  menu.forEach((el,i)=>el.classList.toggle('current',i===index));
  if(!reduce.matches){
    const y=Math.max(0,Math.min(scrollY,hero.offsetHeight));
    hero.style.setProperty('--travel',y+'px');
    hero.style.setProperty('--progress',y/hero.offsetHeight);
  }
}
if(hero){
  const titles=['LIGHTING','CABLES','LED STRIPS'];
  let slide=0,start;
  const figure=$('.featured'),title=$('h1 text');
  // Fetch the two upcoming images without waiting for the first slide change.
  for (const product of products.slice(1,3)) {
    const image=new Image();
    image.src=asset(product.image);
  }
  const switchSlide=direction=>{
    slide=(slide+direction+3)%3;
    const product=products[slide];
    const last=figure.lastElementChild;
    const next=new Image();
    next.src=asset(product.image);next.alt=product.name;
    figure.append(next);
    const fx={duration:660,easing:'cubic-bezier(.2,.8,.2,1)'};
    if(!reduce.matches && typeof last.animate==='function'){
      last.animate([{opacity:1},{opacity:0,transform:'translateX('+(-direction*70)+'%) scale(.6) rotate(-18deg)'}],{duration:370,fill:'forwards'}).onfinish=()=>last.remove();
      next.animate([{opacity:0,transform:'translateX('+(direction*80)+'%) scale(.65) rotate(18deg)'},{opacity:1,transform:'none'}],fx);
      $('h1 svg').animate([{opacity:0,transform:'translateY(50%)'},{opacity:1,transform:'none'}],fx);
      $('.heroInfo h2').animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],fx);
    }else last.remove();
    title.textContent=titles[slide];
    $('h1').setAttribute('aria-label',titles[slide]);
    $('.heroInfo h2').textContent=product.name;
    figure.setAttribute('aria-label','View '+product.name+' details');
    all('.showcase [data-detail]').forEach(button=>button.dataset.detail=slide);
    $('#number').textContent='0'+(slide+1);

    hero.dataset.slide=slide;
  };
  // Hover is visual only. Keep the timer and progress indicator on the same clock.
  const cycle=$('#cycle');
  const indicator=$('.progress i');
  const interval=5000;
  let playing=!reduce.matches, visible=true, timer, sweep;
  const canRun=()=>playing && visible && !document.hidden &&
    !$('dialog[open]') && !$('#nav').classList.contains('open');

  function reschedule(){
    clearTimeout(timer);
    if (sweep) sweep.cancel();
    sweep=null;
    if (!canRun()) return;
    if (typeof indicator.animate==='function') {
      sweep=indicator.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],
        {duration:interval,easing:'linear',fill:'forwards'});
    }
    timer=setTimeout(()=>{
      if (!canRun()) return;
      switchSlide(1);
      reschedule();
    },interval);
  }
  function setPlaying(value){
    playing=value;
    cycle.classList.toggle('stopped',!value);
    hero.classList.toggle('paused',!value);
    cycle.title=value?'Pause slideshow':(reduce.matches?'Play animations':'Play slideshow');
    cycle.setAttribute('aria-label',cycle.title);
    $('.heroInfo h2').setAttribute('aria-live',value?'off':'polite');
    reschedule();
  }
  cycle.onclick=()=>{
    const shouldPlay=!playing;
    if (systemMotion.matches) setMotionOverride(shouldPlay);
    setPlaying(shouldPlay);
  };
  function step(direction){
    switchSlide(direction);
    // Give each new slide a full interval. Keep an explicit pause in effect.
    reschedule();
  }
  $('#next').onclick=()=>step(1);
  $('#prev').onclick=()=>step(-1);
  if('IntersectionObserver' in window){
    new IntersectionObserver(([entry])=>{
      // Short embedded previews can show much less than a third of the hero.
      visible=entry.isIntersecting;
      hero.classList.toggle('offstage',!visible);
      reschedule();
    },{threshold:0}).observe(hero);
  }
  const gate=new MutationObserver(reschedule);
  all('dialog').forEach(el=>gate.observe(el,{attributes:true,attributeFilter:['open']}));
  gate.observe($('#nav'),{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',reschedule);
  window.addEventListener('pageshow',reschedule);
  // A keyboard visitor reading the product action should keep that product.
  hero.addEventListener('focusin',e=>{
    if(e.target.matches('[data-detail]:focus-visible')) setPlaying(false);
  });
  reduce.addEventListener('change',()=>{
    if(reduce.matches){
      for(const prop of ['--x','--y','--travel','--progress'])hero.style.removeProperty(prop);
    }
    setPlaying(!reduce.matches);
    onScroll();
  });
  setPlaying(playing);
  hero.addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
  hero.addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
  hero.addEventListener('touchend',e=>{
    const end=e.changedTouches[0];
    if(!start)return;
    const dx=start.clientX-end.clientX;
    if(Math.abs(dx)>47&&Math.abs(dx)>Math.abs(start.clientY-end.clientY)*1.5)step(dx>0?1:-1);
    start=null;
  },{passive:true});
  hero.addEventListener('pointermove',e=>{
    if(reduce.matches || !playing || e.pointerType==='touch')return;
    const rect=hero.getBoundingClientRect();
    hero.style.setProperty('--x',(e.clientX/rect.width-.5)*2);
    hero.style.setProperty('--y',((e.clientY-rect.top)/rect.height-.5)*2);
  });
  hero.onpointerleave=()=>{hero.style.setProperty('--x',0);hero.style.setProperty('--y',0)};
  for(let j=0;j<44;j++){
    const mote=document.createElement('b');
    mote.style.cssText='left:'+Math.random()*100+'%;top:'+(20+Math.random()*70)+'%;animation-delay:-'+Math.random()*9+'s;animation-duration:'+(6+Math.random()*7)+'s';
    $('.dust').append(mote);
  }
  families.forEach((name,i)=>{
    const a=document.createElement('a');a.className='tile';
    a.href='products.html?category='+i;
    a.innerHTML='<div>'+artwork({art:pinArt[i]})+'</div><span>'+name+'</span>';
    $('.categories').append(a);
  });

}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',onScroll);
window.addEventListener('load',onScroll);
onScroll();
const query=$('#query');
if(query){
  const picker=$('#category'),brand=$('#maker'),more=$('#loadProducts'),clear=$('#clearFilters');
  const source=$('#brandSource');
  ['All categories',...families].forEach((name,i)=>picker.add(new Option(name,i-1)));
  brand.add(new Option('All brands',''));
  [...brandList].sort((a,b)=>a[1].name.localeCompare(b[1].name)).forEach(([k,b])=>brand.add(new Option(b.name,k)));
  const perPage=24;
  let matches=[],limit=0;
  function appendBatch(focus=false){
    const start=limit;
    limit=Math.min(limit+perPage,matches.length);
    for(let i=start;i<limit;i++){
      const p=matches[i], button=document.createElement('button');
      button.className='product'+(p.id<3||['strip','downlight'].includes(p.art)?' featureCard':'');
      button.dataset.detail=p.id;
      button.style.setProperty('--delay',Math.min(i-start,7)*45+'ms');
      const title=encodeText(p.title||p.name);
      const overline=encodeText(p.brand?brands[p.brand].name:families[p.family]);
      const note=p.options.length>1?'<span class="optionCount">'+p.options.length+' options</span>':'';
      button.innerHTML='<span class="art">'+artwork(p)+'</span><span class="label"><small>'+overline+'</small>'+title+note+'</span><span class="more" aria-hidden="true">+</span>';
      $('#items').append(button);
    }
    more.hidden=limit===matches.length;
    more.textContent='Show '+Math.min(perPage,matches.length-limit)+' more';
    $('#matches').textContent=matches.length?(limit<matches.length?limit+' of ':'')+matches.length+' listing'+(matches.length===1?'':'s'):'No results';
    updateCount();
    onScroll();
    $('#items').dispatchEvent(new Event('catalogchange'));
    if(focus && $('#items').children[start])$('#items').children[start].focus({preventScroll:true});
  }
  function render(save){
    const filter=Number(picker.value),key=brand.value;
    const next=new URLSearchParams();
    if(key)next.set('brand',key);
    if(filter>=0)next.set('category',filter);
    if(query.value)next.set('q',query.value);
    if(save){
      if(window.vvmFilters)window.vvmFilters(next.toString());
      else if(location.protocol!=='file:'){
        try {const u=new URL(location.href);u.hash='';u.search=next.toString();history.replaceState(null,'',u);}catch{}
      }
    }
    clear.disabled=!next.toString();
    source.hidden=!key;
    $('#unknownRequest').textContent=query.value.trim()?'Ask about “'+query.value.trim()+'”':'Ask for a Quote';
    if(key){
      const b=brands[key];
      $('#brandImage').innerHTML=badge(key);
      $('#sourceName').textContent=b.name;
      $('#refList').replaceChildren(...catalogSections[key].map(([idx,label])=>{
        const link=document.createElement('a');
        link.textContent=label+' ↗';link.href=b.sources[idx];link.target='_blank';link.rel='noreferrer noopener';
        return link;
      }));
      $('#brandInfo').textContent=key==='oly'?'Emergency lighting and safety ranges from Olympia Electronics. Please confirm the maker and model with Vyshak.':key==='osr'?'General lighting via LEDVANCE. Vehicle lighting links appear in each product.':'Explore model numbers, specifications and other variants.';
    }
    const terms=query.value.trim().split(/\s+/).map(normalize).filter(Boolean);
    matches=catalogue.filter(p=>(!key||p.brand===key)&&(filter<0||p.family===filter)&&terms.every(w=>p.search.includes(w)));
    // Show a mix of representative items first, then the rest of each range.
    if(key || filter>=0){
      const seen=new Set(),other=[];
      matches=matches.filter(p=>{
        const mark=p.art==='-'?p.brand:p.art??p.image;
        if(seen.has(mark)||p.art==='-'){other.push(p);return false}
        seen.add(mark);return true;
      }).concat(other);
    }
    if(terms.length){
      const rank=p=>terms.reduce((s,w)=>s+(p.tokens.some(v=>v.includes(w))?1:0),0);
      matches.sort((a,b)=>rank(b)-rank(a));
    }
    $('#empty').hidden=!!matches.length;
    $('#items').replaceChildren();
    limit=0;appendBatch();
  }
  if(brandList.some(([k])=>k===params.get('brand')))brand.value=params.get('brand');
  if(families[params.get('category')] && /^\d+$/.test(params.get('category')))picker.value=params.get('category');
  query.value=(params.get('q')||'').slice(0,120);
  more.onclick=e=>appendBatch(e.detail===0);
  brand.onchange=picker.onchange=query.oninput=()=>render(true);
  clear.onclick=$('#reset').onclick=()=>{picker.value='-1';brand.value='';query.value='';render(true);query.focus({preventScroll:true})};
  loadSelection();render(false);
  if(initialHash==='#search-products')query.focus({preventScroll:true});
  $('.actions .icon').onclick=e=>{e.preventDefault();window.scrollTo(0,0);query.focus({preventScroll:true})};
}
let current;
const qty=$('#qty'),variant=$('#variant');
function syncOption(){
  current.name=labelFor(current.item,variant.value);
  qty.value=selected.get(current.name)||1;
  $('#include').textContent=selected.has(current.name)?'Update Quote':'Add to Quote';
}
variant.onchange=syncOption;
function viewProduct(id){
  const p=products[id],{name,family,description,tip,options}=p;
  current={item:p,name};
  $('#productTitle').textContent=p.title||name;
  $('#family').textContent=(p.brand?brands[p.brand].name+' / ':'')+families[family];
  $('#description').textContent=description;
  $('#tip').textContent=tip;
  const source=$('#official');
  source.hidden=!p.source;
  if(p.source)source.href=p.source;
  if(p.brand==='oly')$('#description').textContent+=' Olympia Electronics reference. Confirm the maker and code before ordering.';
  variant.replaceChildren(new Option('Ask for available options',''));
  options.forEach(v=>variant.add(new Option(v,v)));
  const terms=(query?.value||'').split(/\s+/).map(normalize).filter(Boolean);
  const matching=options.filter(v=>terms.some(t=>normalize(v).includes(t)));
  if(options.length===1)variant.value=options[0];
  else if(matching.length===1)variant.value=matching[0];
  else {
    const chosen=options.filter(v=>selected.has(labelFor(p,v)));
    if(chosen.length===1&&!selected.has(name))variant.value=chosen[0];
  }
  $('#optionGroup').hidden=!options.length;
  syncOption();
  $('.stage').innerHTML='<div class="orbit"></div>'+artwork(p)+(p.brand?'<small class="illustration">'+(p.art==='-'?'Brand reference':'Illustrative image')+'</small>':'');
  $('.stage').classList.toggle('premium',id<3||['strip','downlight'].includes(p.art));
  dialog.showModal();
  dialog.scrollTop=0;
}
$('#minus').onclick=()=>qty.value=Math.max(1,Number(qty.value)-1);
$('#plus').onclick=()=>qty.value=Math.min(999999,Number(qty.value)+1);
$('#include').onclick=()=>{
  if(!qty.reportValidity())return;
  selected.set(current.name,qty.valueAsNumber);
  updateCount();dialog.close();showQuote();
};
$('#quick').onclick=()=>{
  if(!qty.reportValidity())return;
  const msg='Hello V.V.M, please confirm the price and availability of '+current.name+' × '+qty.value+'.';
  window.open(whatsAppURL($('#recipient').value,msg),'_blank','noopener,noreferrer');
};
function whatsAppURL(phone, text) {
  const to=Array.from($('#recipient').options).find(o=>o.value===phone) || $('#recipient').options[0];
  return 'https://wa.me/'+to.value+(text.trim()?'?text='+encodeURIComponent(text.trim()):'');
}
function hide(el){
  if(el.id==='waPanel'){
    if(!el.classList.contains('leaving') && !reduce.matches){
      el.classList.add('leaving');
      setTimeout(()=>{el.close();el.classList.remove('leaving')},160);
    }else if(reduce.matches)el.close();
    return;
  }
  if(reduce.matches || typeof el.animate!=='function'){el.close();return}
  el.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(15px) scale(.94)'}],{duration:180,easing:'ease-in'}).onfinish=()=>el.close();
}
all('dialog').forEach(d=>d.oncancel=e=>{e.preventDefault();hide(d)});
document.addEventListener('click',e=>{
  const t=e.target;
  if(!t.closest('#menuButton'))toggleMenu(false);
  const item=t.closest('[data-detail]');
  if(item)viewProduct(Number(item.dataset.detail));
  if(t.closest('[data-quote]')){
    if(t.closest('#unknownRequest')){
      const line=[brands[$('#maker').value]?.name, families[+$('#category').value],query.value.trim()].filter(Boolean).join(' · ');
      if(line&&!details.value.includes(line)){
        details.value=[details.value,line].filter(Boolean).join('\n').slice(0,900);
        details.dispatchEvent(new Event('input',{bubbles:true}));
      }
    }
    showQuote();
  }
  if(t.closest('[data-close]'))hide(t.closest('dialog'));
  if(t.matches('dialog')){
    const r=t.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)hide(t);
  }
});
function showQuote(){
  details.setCustomValidity('');
  const box=$('#chosen');
  box.innerHTML='';
  selected.forEach((quantity,item)=>{
    const row=document.createElement('div');
    row.className='chosenRow';
    row.innerHTML='<strong>'+encodeText(item)+'</strong><input aria-label="Quantity for '+encodeText(item)+'" type="number" min="1" max="999999" required value="'+quantity+'"><button type="button" aria-label="Remove '+item+'" class="icon"><svg><use href="#close"/></svg></button>';
    const input=row.querySelector('input');
    input.oninput=()=>{if(input.validity.valid){selected.set(item,input.valueAsNumber);updateCount()}};
    row.lastElementChild.onclick=()=>{selected.delete(item);row.remove();updateCount()};
    box.append(row);
  });
  quote.showModal();
  quote.querySelector('.modalBody').scrollTop=0;
}
details.oninput=()=>details.setCustomValidity('');
$('#quoteForm').onsubmit=e=>{
  e.preventDefault();
  if(!selected.size&&!details.value.trim()){
    details.setCustomValidity('Enter a product or choose one from the list.');
    details.reportValidity();
    return;
  }
  const name=$('#buyer').value.trim();
  const lines=['Hello V.V.M,'+(name?' this is '+name+'.':''),'Please confirm price and availability for the following items.'];
  selected.forEach((qty,item)=>lines.push('• '+item+' × '+qty));
  if(details.value.trim())lines.push(details.value.trim());
  const url=whatsAppURL($('#recipient').value,lines.join('\n'));
  window.open(url,'_blank','noopener,noreferrer');
};
