const PAGES=['home','managed-services','solutions','industries','hummingbird','case-studies','simulator','about','contact'];
let simMounted=false;

function show(n){
  PAGES.forEach(p=>{
    const el=document.getElementById('page-'+p);
    if(el)el.classList.remove('active');
  });
  document.querySelectorAll('.np').forEach(b=>b.classList.remove('active'));
  document.body.dataset.page=n;
  const page=document.getElementById('page-'+n);
  if(page){page.classList.add('active');window.scrollTo(0,0);injectFooter(page);}
  const pill=document.querySelector(`.np[data-page="${n}"]`);
  if(pill)pill.classList.add('active');
  // Mount estimator on first visit
  if(n==='simulator'&&!simMounted){
    simMounted=true;
    setTimeout(()=>{
      if(window.ReactDOM&&window.EstimatorApp){
        ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(EstimatorApp));
      }
    },100);
  }
}

function injectFooter(page){
  page.querySelectorAll('[id^="ft-"]').forEach(slot=>{
    if(!slot.innerHTML.trim()){
      slot.appendChild(document.getElementById('ft-tmpl').content.cloneNode(true));
    }
  });
}
function partnerTrackHtml(){
  const tmpl=document.getElementById('partner-track-tmpl');
  if(!tmpl)return '';
  const logos=tmpl.innerHTML.trim();
  return logos+logos;
}
function fillPartnerTracks(){
  const html=partnerTrackHtml();
  if(!html)return;
  document.querySelectorAll('.marquee-track').forEach(track=>{
    if(!track.innerHTML.trim())track.innerHTML=html;
  });
}
function upgradePartnerStrips(){
  const html=partnerTrackHtml();
  if(!html)return;
  document.querySelectorAll('.ps-logos').forEach(el=>{
    const ps=el.closest('.ps');
    if(!ps||ps.querySelector('.marquee-wrap'))return;
    ps.classList.add('ps-marquee');
    const lab=ps.querySelector('.ps-lab');
    if(lab)ps.insertBefore(lab,ps.firstChild);
    const wrap=document.createElement('div');
    wrap.className='marquee-wrap';
    const track=document.createElement('div');
    track.className='marquee-track';
    track.innerHTML=html;
    wrap.appendChild(track);
    el.replaceWith(wrap);
  });
}
const BAND_COLORS=['bl','pu','or','gr','pk','te','ye'];
function clearBandClasses(sec){
  sec.classList.remove('sec-band-w','sec-band-bl','sec-band-pu','sec-band-or','sec-band-gr','sec-band-pk','sec-band-te','sec-band-ye');
}
function applySectionBands(){
  document.querySelectorAll('.page').forEach(page=>{
    const secs=[...page.querySelectorAll(':scope > .sec')].filter(s=>!s.classList.contains('sec-band-fixed'));
    let ci=0,i=0;
    while(i<secs.length){
      const remaining=secs.length-i;
      const whiteCount=remaining>=3?2:1;
      for(let w=0;w<whiteCount&&i<secs.length;w++,i++){
        clearBandClasses(secs[i]);
        secs[i].classList.add('sec-band-w');
      }
      if(i>=secs.length)break;
      clearBandClasses(secs[i]);
      secs[i].classList.add('sec-band-'+BAND_COLORS[ci%BAND_COLORS.length]);
      ci++;i++;
    }
  });
}
window.addEventListener('DOMContentLoaded',()=>{
  injectFooter(document.getElementById('page-home'));
  fillPartnerTracks();
  upgradePartnerStrips();
  applySectionBands();
});

// CAROUSEL
let cur=0;const tot=4;
function goSlide(n){cur=n;updC();}
function nxt(){cur=(cur+1)%tot;updC();}
function prv(){cur=(cur-1+tot)%tot;updC();}
function updC(){
  const t=document.getElementById('ct');if(t)t.style.transform=`translateX(-${cur*100}%)`;
  document.querySelectorAll('.cdot').forEach((d,i)=>d.classList.toggle('active',i===cur));
  const cc=document.getElementById('cc');if(cc)cc.textContent=`${cur+1} / ${tot}`;
}

// TABS
function swTab(id,el){
  document.querySelectorAll('.tc').forEach(t=>t.classList.remove('active'));
  document.querySelectorAll('.hb-bar-tab,.tbn').forEach(b=>{
    b.classList.remove('active');
    b.setAttribute('aria-selected','false');
  });
  const t=document.getElementById('tab-'+id);if(t)t.classList.add('active');
  el.classList.add('active');
  el.setAttribute('aria-selected','true');
}

function openHbUseCase(id){
  document.querySelectorAll('.hb-usecase-card').forEach(c=>c.classList.remove('active'));
  const cardEl=document.getElementById('hb-logo-'+id);
  if(cardEl)cardEl.classList.add('active');
  document.querySelectorAll('.hb-usecase-panel').forEach(p=>p.classList.remove('active'));
  const panelEl=document.getElementById('hb-panel-'+id);
  if(panelEl){
    panelEl.classList.add('active');
    panelEl.scrollIntoView({behavior:'smooth',block:'start'});
  }
}

function openCase(id){
  document.querySelectorAll('.cs-logo-card').forEach(c=>c.classList.remove('active'));
  const logoEl=document.getElementById('logo-'+id);
  if(logoEl)logoEl.classList.add('active');
  document.querySelectorAll('.cs-panel').forEach(p=>p.classList.remove('active'));
  const panelEl=document.getElementById('cs-'+id);
  if(panelEl){
    panelEl.classList.add('active');
    panelEl.scrollIntoView({behavior:'smooth',block:'start'});
  }
}
