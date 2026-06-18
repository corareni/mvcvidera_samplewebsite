const {useState}=React;

const ROOMS=[
  {id:"small",    label:"Meeting Room — Small",   icon:"◉", desc:"2–6 people · Poly X32 + 65\" display",        capex:6848,  raas:177.99,  hw:2542.33, inst:884.70,  ms_s:60,ms_c:6},
  {id:"medium",   label:"Meeting Room — Medium",  icon:"◈", desc:"4–8 people · Poly X52 + 75\" display",        capex:8647,  raas:223.28,  hw:3701.95, inst:1043.10, ms_s:60,ms_c:6},
  {id:"large",    label:"Meeting Room — Large",   icon:"◫", desc:"8–14 people · Poly X72 + 2x 65\" displays",  capex:10780, raas:276.95,  hw:5106.19, inst:1201.50, ms_s:60,ms_c:6},
  {id:"boardroom",label:"Boardroom",              icon:"◎", desc:"8–20 people · Poly X72 + 86\" display",       capex:10980, raas:281.99,  hw:5164.45, inst:1283.40, ms_s:60,ms_c:6},
  {id:"training", label:"Training Room",          icon:"◧", desc:"15–40 people · Poly X52 + 2x 75\" displays", capex:10561, raas:271.46,  hw:4856.95, inst:1229.40, ms_s:60,ms_c:6},
  {id:"signage",  label:"Digital Signage",        icon:"▣", desc:"Lobby/retail · 75\" display + media player",  capex:4674,  raas:124.21,  hw:1155.00, inst:356.55,  ms_s:60,ms_c:6},
];
const TIERS=[
  {id:"none",           label:"None",            sub:"Hardware & install only",  col:"#808285", mpr:0,   ft:["One-off delivery","Standard warranty","No ongoing support"]},
  {id:"remote_basic",   label:"Remote Basic",    sub:"Hummingbird Monitor",      col:"#9ADBEE", mpr:30,  ft:["Remote monitoring & helpdesk","Basic SLA","Proactive alerting","Monthly reporting"]},
  {id:"remote_premium", label:"Remote Premium",  sub:"Hummingbird Operate",      col:"#7A93DC", mpr:60,  ft:["Premium monitoring","RMA management","Proactive alerting","Regular QBRs","Dedicated account manager"]},
  {id:"onsite_basic",   label:"On-site Basic",   sub:"Field + Monitor",          col:"#FF7F41", mpr:105, ft:["Scheduled on-site visits","Remote monitoring","Standard SLA","Preventative maintenance"]},
  {id:"onsite_advanced",label:"On-site Advanced",sub:"Full Managed",             col:"#00C389", mpr:135, ft:["Dedicated field engineer","Advanced SLA","Full incident management","Strategic QBRs"]},
];
const SECTORS=["Corporate / Enterprise","Financial Services","Retail / QSR","Transport & Infrastructure","Defence & Government","Healthcare","Education","Other"];
const REGIONS=["DACH","UK & Ireland","Nordics","Finland","Rest of Europe","Global"];
const STEPS=[{id:"org",lbl:"Organisation",n:"01"},{id:"rooms",lbl:"Rooms",n:"02"},{id:"tier",lbl:"Service Tier",n:"03"},{id:"commercial",lbl:"Commercial",n:"04"},{id:"email",lbl:"Your Estimate",n:"05"}];
const PIN="1234";

const C={
  k:"#000",w:"#fff",gy:"#808285",bd:"#e8e8e8",li:"#f7f7f7",
  gr:"#00C389",pu:"#7A93DC",bl:"#9ADBEE",or:"#FF7F41",hot:"#FF41B2",te:"#2E4D58",ye:"#FFE700",pk:"#FFADE3",
  pastelGr:"#eefbf6",pastelBl:"#eef8fc",pastelPk:"#fff0f8",pastelPu:"#f0f2fb",pastelOr:"#fff4ee",pastelYe:"#fffbeb",
  overlay:"rgba(46,77,88,0.55)",
};
const STEP_TB={org:"est-tb-blue",rooms:"est-tb-green",tier:"est-tb-purple",commercial:"est-tb-orange",email:"est-tb-pink"};
const TIER_TB={none:"est-tb-grey",remote_basic:"est-tb-blue",remote_premium:"est-tb-purple",onsite_basic:"est-tb-orange",onsite_advanced:"est-tb-green"};
const MODEL_TB={capex:"est-tb-grey",raas:"est-tb-orange",both:"est-tb-yellow"};

const eur=n=>new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR",maximumFractionDigits:0}).format(n);
const eur2=n=>new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR",minimumFractionDigits:2,maximumFractionDigits:2}).format(n);

function calc(rooms,tid){
  const t=TIERS.find(x=>x.id===tid)||TIERS[0];
  let cap=0,raas=0,mgd=0,nr=0,cgm=0,mgm=0;
  rooms.forEach(({rid,qty})=>{
    if(!qty)return; const r=ROOMS.find(x=>x.id===rid); if(!r)return;
    cap+=r.capex*qty; raas+=r.raas*qty; mgd+=t.mpr*qty; nr+=qty;
    cgm+=(r.capex-r.hw-r.inst)*qty; mgm+=(t.mpr-r.ms_c)*qty;
  });
  return {cap,raas,mgd,mo:raas+mgd,yr:(raas+mgd)*12,nr,cgm,mgm};
}

function PinModal({ok,cancel}){
  const [pin,setPin]=useState(""); const [err,setErr]=useState(false);
  const tap=d=>{
    if(pin.length>=4)return; const n=pin+d; setPin(n); setErr(false);
    if(n.length===4){if(n===PIN)setTimeout(ok,200);else setTimeout(()=>{setPin("");setErr(true);},400);}
  };
  return (
    <div style={{position:"fixed",inset:0,background:C.overlay,backdropFilter:"blur(8px)",zIndex:200,display:"flex",alignItems:"center",justifyContent:"center"}}>
      <div className="est-tb est-tb-rosa" style={{padding:"40px 36px",width:320,textAlign:"center",boxShadow:"0 32px 80px rgba(0,0,0,0.2)"}}>
        <div style={{fontSize:36,marginBottom:12}}>⚡</div>
        <div style={{fontSize:22,fontWeight:800,color:"#000",marginBottom:6}}>Sales Mode</div>
        <div style={{fontSize:13,color:"#808285",marginBottom:24,lineHeight:1.5}}>Enter your PIN to unlock margin view, skip the email gate, and enable CPQ push.</div>
        <div style={{display:"flex",gap:12,justifyContent:"center",marginBottom:8}}>
          {[0,1,2,3].map(i=><div key={i} style={{width:14,height:14,borderRadius:"50%",border:"2px solid #e8e8e8",background:pin.length>i?(err?"#FF41B2":"#00C389"):"transparent",transition:"all 0.15s"}}/>)}
        </div>
        {err&&<div style={{fontSize:12,color:"#FF41B2",marginBottom:8,fontWeight:600}}>Incorrect PIN — try again</div>}
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,margin:"20px 0 20px"}}>
          {["1","2","3","4","5","6","7","8","9","","0","⌫"].map((k,i)=>(
            <button key={i} disabled={!k} onClick={()=>k==="⌫"?setPin(p=>p.slice(0,-1)):tap(k)}
              style={{border:"1.5px solid #e8e8e8",borderRadius:12,padding:"14px 0",fontSize:18,fontWeight:700,cursor:k?"pointer":"default",opacity:k?1:0,background:k==="⌫"?"#fff0f8":"#f7f7f7",color:k==="⌫"?"#FF41B2":"#000"}}>
              {k}
            </button>
          ))}
        </div>
        <button onClick={cancel} style={{background:"none",border:"none",color:"#808285",fontSize:13,cursor:"pointer",fontWeight:600}}>Cancel</button>
      </div>
    </div>
  );
}

function Sidebar({rooms,tid,est}){
  const t=TIERS.find(x=>x.id===tid);
  return (
    <div className="est-sidebar">
      <div className="est-sidebar-label">Live Estimate</div>
      {est.cap>0?(
        <>
          <div className="est-tb est-tb-grey est-sidebar-card">
            <div className="est-sidebar-card-label">CapEx Total</div>
            <div className="est-sidebar-card-value">{eur(est.cap)}</div>
          </div>
          <div className={`est-tb ${TIER_TB[tid]||"est-tb-purple"} est-sidebar-card`}>
            <div className="est-sidebar-card-label">Monthly RaaS</div>
            <div className="est-sidebar-card-value" style={{color:t?.col||C.k}}>{eur2(est.mo)}<span style={{fontSize:11,color:C.gy}}>/mo</span></div>
            <div style={{fontSize:11,color:C.gy,marginTop:4}}>{eur(est.yr)}/yr · {est.nr} room{est.nr!==1?"s":""}</div>
          </div>
          <div style={{height:1,background:C.li,margin:"10px 0"}}/>
          {rooms.filter(r=>r.qty>0).map((r,i)=>{const rm=ROOMS.find(x=>x.id===r.rid);return<div key={i} style={{fontSize:11,color:C.gy,marginBottom:4}}>{rm?.icon} {rm?.label} x {r.qty}</div>;})}
          {tid!=="none"&&<><div style={{height:1,background:C.li,margin:"10px 0"}}/><div className="est-sidebar-card-label">Tier</div><div style={{color:t?.col,fontWeight:700,fontSize:13}}>{t?.label}</div><div style={{color:C.gy,fontSize:11,marginTop:2}}>+{eur(est.mgd)}/mo</div></>}
        </>
      ):<div style={{color:C.gy,fontSize:12}}>Add rooms in step 2 to see your live estimate.</div>}
      <div className="est-tb est-tb-green est-sidebar-hb">
        <div className="est-sidebar-hb-title">Hummingbird powered</div>
        <div className="est-sidebar-hb-text">Managed service pricing backed by MVC Videra's proprietary monitoring platform.</div>
      </div>
    </div>
  );
}

function Results({org,rooms,tid,model,est,reset,sales}){
  const t=TIERS.find(x=>x.id===tid);
  const [toast,setToast]=useState(null);
  const fire=msg=>{setToast(msg);setTimeout(()=>setToast(null),2600);};
  return (
    <div className="est-results-wrap">
      {toast&&<div style={{position:"fixed",bottom:28,left:"50%",transform:"translateX(-50%)",background:C.k,borderRadius:12,padding:"12px 24px",fontSize:13,color:C.w,zIndex:200,boxShadow:"0 8px 32px rgba(0,0,0,0.2)",whiteSpace:"nowrap"}}>{toast}</div>}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:24}}>
        <div>
          <div style={{fontSize:32,fontWeight:900,color:C.k}}>{org.name||"Your Organisation"}</div>
          <div style={{color:C.gy,fontSize:13,marginTop:6}}>{est.nr} room{est.nr!==1?"s":""} · {t?.label} · {org.region||"Europe"}{org.sector?` · ${org.sector}`:""}</div>
        </div>
        <div className={`est-tb ${TIER_TB[tid]||"est-tb-purple"}`} style={{padding:"6px 14px",fontSize:13,fontWeight:700,color:t?.col}}>{t?.label}</div>
      </div>
      <div className="est-tb est-tb-grey" style={{padding:"16px 20px",marginBottom:20}}>
        <div style={{fontSize:10,color:C.gy,textTransform:"uppercase",letterSpacing:1,fontWeight:700,marginBottom:14}}>Room breakdown</div>
        {rooms.filter(r=>r.qty>0).map((r,i)=>{
          const rm=ROOMS.find(x=>x.id===r.rid);
          const cgm=(rm.capex-rm.hw-rm.inst)*r.qty;
          return(
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:13,padding:"7px 0",borderBottom:i<rooms.filter(x=>x.qty>0).length-1?"1px solid #f7f7f7":"none"}}>
              <span style={{color:"#808285",fontWeight:500}}>{rm?.icon} {rm?.label} x {r.qty}</span>
              <div style={{display:"flex",gap:20,alignItems:"center"}}>
                <span style={{color:"#000",fontFamily:"monospace"}}>CapEx {eur(rm.capex*r.qty)}</span>
                <span style={{color:"#808285",fontSize:12,fontFamily:"monospace"}}>{eur2(rm.raas*r.qty)}/mo</span>
                {sales&&<span style={{fontSize:12,color:"#00C389",fontWeight:700}}>GM {eur(Math.round(cgm))}</span>}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:14,marginBottom:20}}>
        {(model==="capex"||model==="both")&&(
          <div className="est-tb est-tb-grey est-results-metric">
            <div style={{fontSize:11,color:C.gy,marginBottom:10,fontWeight:600}}>CapEx — Project Total</div>
            <div style={{fontSize:26,fontWeight:900,color:C.k,lineHeight:1.2,marginBottom:6}}>{eur(est.cap)}</div>
            <div style={{fontSize:11,color:C.gy}}>Hardware · Install · Cabling · Commissioning</div>
            {sales&&<div style={{marginTop:14,paddingTop:12,borderTop:"1px solid #f7f7f7"}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#808285",marginBottom:4}}><span>Gross margin</span><span style={{color:"#00C389",fontWeight:700}}>{eur(Math.round(est.cgm))}</span></div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#808285"}}><span>GM %</span><span style={{color:"#00C389",fontWeight:700}}>{est.cap>0?(est.cgm/est.cap*100).toFixed(1):0}%</span></div>
            </div>}
          </div>
        )}
        {(model==="raas"||model==="both")&&(
          <div className={`est-tb ${TIER_TB[tid]||"est-tb-orange"} est-results-metric`}>
            <div style={{fontSize:11,color:C.gy,marginBottom:10,fontWeight:600}}>Monthly RaaS — Lease + Managed</div>
            <div style={{fontSize:26,fontWeight:900,color:t?.col,lineHeight:1.2,marginBottom:6}}>{eur2(est.mo)}<span style={{fontSize:14,color:C.gy}}>/mo</span></div>
            <div style={{fontSize:11,color:C.gy}}>PMT lease {eur2(est.raas)} + managed {eur2(est.mgd)}</div>
            {sales&&est.mgd>0&&<div style={{marginTop:14,paddingTop:12,borderTop:"1px solid #f7f7f7"}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#808285",marginBottom:4}}><span>Managed GM/mo</span><span style={{color:"#00C389",fontWeight:700}}>{eur(Math.round(est.mgm))}</span></div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#808285",marginBottom:4}}><span>ARR</span><span style={{color:"#00C389",fontWeight:700}}>{eur(Math.round(est.mgd*12))}</span></div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#808285"}}><span>Managed GM %</span><span style={{color:"#00C389",fontWeight:700}}>90%</span></div>
            </div>}
          </div>
        )}
        {(model==="raas"||model==="both")&&(
          <div className="est-tb est-tb-purple est-results-metric">
            <div style={{fontSize:11,color:C.gy,marginBottom:10,fontWeight:600}}>Annual Contract Value</div>
            <div style={{fontSize:26,fontWeight:900,color:C.pu,lineHeight:1.2,marginBottom:6}}>{eur(est.yr)}<span style={{fontSize:14,color:C.gy}}>/yr</span></div>
            <div style={{fontSize:11,color:C.gy}}>36-month term · Total {eur(est.mo*36)}</div>
            {sales&&<div style={{marginTop:14,paddingTop:12,borderTop:"1px solid #f7f7f7"}}>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#808285",marginBottom:4}}><span>Annual managed GM</span><span style={{color:"#00C389",fontWeight:700}}>{eur(Math.round(est.mgm*12))}</span></div>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"#808285"}}><span>Blended GM yr1</span><span style={{color:"#00C389",fontWeight:700}}>{eur(Math.round(est.cgm+est.mgm*12))}</span></div>
            </div>}
          </div>
        )}
      </div>
      <div style={{color:C.gy,fontSize:11,marginBottom:20,lineHeight:1.7}}>Indicative pricing from MVC Videra BOM Catalogue. RaaS based on PMT model (36 months, 8-15% rate, ~25% residual). All prices exclude VAT.</div>
      <div style={{display:"flex",gap:10,marginBottom:24,flexWrap:"wrap",alignItems:"center"}}>
        <button className="est-btn-primary" onClick={()=>fire("PDF sent — check your inbox")}>Download PDF</button>
        <button className="est-btn-secondary" onClick={()=>fire("Deal created in HubSpot")}>Push to HubSpot</button>
        {sales&&<button className="est-btn-secondary" onClick={()=>fire("Quote pre-populated in CPQ")}>Push to CPQ</button>}
        <button style={{background:"none",border:"none",color:C.gy,fontSize:13,cursor:"pointer"}} onClick={reset}>Start again</button>
      </div>
      <div className="est-tb est-tb-teal est-results-cta">
        <div className="est-results-cta-title">Ready to convert this to a formal quote?</div>
        <div className="est-results-cta-text">Your MVC Videra account manager can pull this directly into Business Central and turn it into a formal proposal in minutes.</div>
        <button className="est-btn-primary est-btn-primary-gr" onClick={()=>fire("Calendar link would open here")}>Book a 20-minute call</button>
      </div>
    </div>
  );
}

function App(){
  const [step,setStep]=useState(0);
  const [done,setDone]=useState(false);
  const [sales,setSales]=useState(false);
  const [pin,setPin]=useState(false);
  const [notes,setNotes]=useState(false);
  const [org,setOrg]=useState({name:"",sector:"",region:"",sites:1});
  const [rooms,setRooms]=useState([{rid:"medium",qty:4},{rid:"boardroom",qty:1}]);
  const [tid,setTid]=useState("remote_premium");
  const [model,setModel]=useState("both");
  const [email,setEmail]=useState("");
  const [loading,setLoading]=useState(false);

  const est=calc(rooms,tid);
  const nr=rooms.reduce((s,r)=>s+r.qty,0);
  const steps=sales?STEPS.filter(s=>s.id!=="email"):STEPS;
  const max=steps.length-1;
  const cur=steps[step]||steps[0];
  const pct=max>0?(step/max)*100:0;
  const canNext=step===1?nr>0:true;

  const NOTES_MAP={
    org:["Sector routes lead to correct territory rep in HubSpot","Region maps to DACH/Nordics/UK/Finland pricing zones","Multi-site discount applies at results stage","Live sidebar updates from step 2 onwards"],
    rooms:["All figures from BOM Catalogue — Poly X32/52/72 + LG displays + install","Monthly RaaS = PMT lease + managed service at selected tier","Live sidebar updates on every +/- tap","6 room types: Small/Medium/Large/Boardroom/Training/Signage"],
    tier:["Flat rate: EUR30 Basic, EUR60 Premium, EUR105 On-site, EUR135 Advanced","Selecting a tier shows managed ARR in sidebar","90% GM on managed vs 41-50% on CapEx","Remote Basic = Hummingbird Monitor, Premium = Operate"],
    commercial:["CapEx = project total one-off","RaaS = PMT lease + managed 36mo","Both = side-by-side for CFO conversation","Sales mode shows GM in euros on results"],
    email:["Single field — company captured in step 1","HubSpot contact + deal on submit","PDF auto-generated and emailed","Sales mode skips this step entirely"],
  };

  const updRoom=(i,f,v)=>setRooms(rooms.map((r,idx)=>idx===i?{...r,[f]:v}:r));

  return (
    <div className="est-app">
      <div className="est-bg-dots"/>
      {pin&&<PinModal ok={()=>{setSales(true);setPin(false);}} cancel={()=>setPin(false)}/>}

      <div className="est-topbar">
        <div style={{display:"flex",alignItems:"baseline",gap:4}}>
          <span className="est-topbar-brand">mvc videra</span>
        </div>
        {!done&&<div className="est-topbar-title">Managed Services Estimator</div>}
        <div style={{display:"flex",gap:8}}>
          {!done&&<>
            {sales
              ?<button onClick={()=>setSales(false)} className="est-topbar-btn est-topbar-btn-on">Sales Mode ON</button>
              :<button onClick={()=>setPin(true)} className="est-topbar-btn">Sales Mode</button>
            }
            <button onClick={()=>setNotes(!notes)} className={`est-topbar-btn${notes?" est-topbar-btn-notes-on":""}`}>
              {notes?"Hide notes":"Design notes"}
            </button>
          </>}
        </div>
      </div>

      {done?(
        <Results org={org} rooms={rooms} tid={tid} model={model} est={est} sales={sales} reset={()=>{setStep(0);setDone(false);setEmail("");}}/>
      ):(
        <div className="est-layout">
          <div className="est-main">
            <div style={{marginBottom:28}}>
              <div className="est-progress-track">
                <div className="est-progress-fill" style={{width:`${pct}%`}}/>
              </div>
              <div style={{display:"flex",justifyContent:"space-between"}}>
                {steps.map((s,i)=>(
                  <div key={s.id} style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
                    <div onClick={()=>i<step&&setStep(i)} className={`est-step-dot ${i<step?"est-step-dot-done":i===step?"est-step-dot-active":"est-step-dot-idle"}`}/>
                    <span className={`est-step-label ${i===step?"est-step-label-active":i<step?"est-step-label-done":"est-step-label-idle"}`}>{s.lbl}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={`est-tb ${STEP_TB[cur.id]||"est-tb-grey"} est-panel`}>
              <div className="est-panel-head">
                <div className="est-panel-num">{cur.n}</div>
                <div>
                  <div className="est-panel-title">{cur.lbl}</div>
                  {sales&&<div style={{fontSize:11,color:C.gr,fontWeight:700,marginTop:3}}>Sales Mode — margin view active · email gate skipped</div>}
                </div>
              </div>

              {cur.id==="org"&&(
                <div>
                  <p style={{color:"#808285",fontSize:13,marginBottom:20,lineHeight:1.7}}>Tell us about your organisation so we can tailor the estimate.</p>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
                    {[["Organisation name","name","text"],["Number of sites","sites","number"]].map(([lbl,key,type])=>(
                      <label key={key} style={{display:"flex",flexDirection:"column",gap:6}}>
                        <span style={{fontSize:11,color:"#808285",fontWeight:700,textTransform:"uppercase",letterSpacing:0.5}}>{lbl}</span>
                        <input className="est-input" type={type} value={org[key]} placeholder={key==="name"?"e.g. Acme GmbH":"1"} onChange={e=>setOrg({...org,[key]:e.target.value})}/>
                      </label>
                    ))}
                    {[["Sector","sector",SECTORS],["Region","region",REGIONS]].map(([lbl,key,opts])=>(
                      <label key={key} style={{display:"flex",flexDirection:"column",gap:6}}>
                        <span style={{fontSize:11,color:"#808285",fontWeight:700,textTransform:"uppercase",letterSpacing:0.5}}>{lbl}</span>
                        <select className="est-input" value={org[key]} onChange={e=>setOrg({...org,[key]:e.target.value})}>
                          <option value="">Select...</option>
                          {opts.map(o=><option key={o}>{o}</option>)}
                        </select>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {cur.id==="rooms"&&(
                <div>
                  <p style={{color:"#808285",fontSize:13,marginBottom:20,lineHeight:1.7}}>Select room types and quantities. All prices from BOM Catalogue — Poly bars, LG displays, install included.</p>
                  {rooms.map((row,i)=>{
                    const r=ROOMS.find(x=>x.id===row.rid);
                    return(
                      <div key={i} className="est-tb est-tb-grey est-room-row">
                        <span style={{fontSize:20,color:C.gr,width:26,textAlign:"center",flexShrink:0}}>{r?.icon}</span>
                        <div style={{flex:1}}>
                          <select className="est-input" style={{marginBottom:4,padding:"7px 10px",fontSize:13}} value={row.rid} onChange={e=>updRoom(i,"rid",e.target.value)}>
                            {ROOMS.map(rm=><option key={rm.id} value={rm.id}>{rm.label}</option>)}
                          </select>
                          <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
                            <span style={{fontSize:11,color:"#808285"}}>{r?.desc}</span>
                            <span style={{fontSize:11,color:"#808285",fontFamily:"monospace"}}>CapEx {eur(r?.capex)} · RaaS {eur2(r?.raas)}/mo</span>
                          </div>
                        </div>
                        <div style={{display:"flex",alignItems:"center",gap:10}}>
                          <button className="est-qbtn" onClick={()=>updRoom(i,"qty",Math.max(0,row.qty-1))}>-</button>
                          <span style={{fontSize:16,fontWeight:800,minWidth:26,textAlign:"center"}}>{row.qty}</span>
                          <button className="est-qbtn" onClick={()=>updRoom(i,"qty",row.qty+1)}>+</button>
                        </div>
                        <button onClick={()=>setRooms(rooms.filter((_,idx)=>idx!==i))} style={{background:"none",border:"none",color:"#e8e8e8",cursor:"pointer",fontSize:14}}>x</button>
                      </div>
                    );
                  })}
                  <button style={{width:"100%",background:"rgba(255,255,255,0.5)",border:"1.5px dashed rgba(0,0,0,0.12)",borderRadius:10,color:C.gy,fontSize:13,padding:10,cursor:"pointer"}} onClick={()=>setRooms([...rooms,{rid:ROOMS[0].id,qty:1}])}>+ Add room type</button>
                </div>
              )}

              {cur.id==="tier"&&(
                <div>
                  <p style={{color:"#808285",fontSize:13,marginBottom:20,lineHeight:1.7}}>Choose a Hummingbird managed service tier — added on top of the RaaS lease, one monthly invoice.</p>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                    {TIERS.map(t=>(
                      <div key={t.id} onClick={()=>setTid(t.id)} className={`est-tb ${TIER_TB[t.id]} est-tier-card${tid===t.id?"":" est-tier-card-idle"}`} style={{boxShadow:tid===t.id?`0 0 0 2px ${t.col}40`:"none"}}>
                        <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                          <div style={{width:9,height:9,borderRadius:"50%",background:t.col}}/>
                          <span style={{fontWeight:700,fontSize:13,color:tid===t.id?t.col:"#000"}}>{t.label}</span>
                          {tid===t.id&&<div style={{marginLeft:"auto",background:t.col,color:"#fff",fontSize:9,fontWeight:700,padding:"2px 7px",borderRadius:4}}>Selected</div>}
                        </div>
                        <div style={{fontSize:11,color:"#808285",marginBottom:6}}>{t.sub}</div>
                        {t.mpr>0&&<div style={{fontSize:13,fontWeight:700,color:t.col,marginBottom:8}}>{eur(t.mpr)}/room/mo</div>}
                        <ul style={{listStyle:"none",margin:0,padding:0}}>
                          {t.ft.map(f=><li key={f} style={{fontSize:11,color:"#808285",marginBottom:3}}><span style={{color:t.col,marginRight:5}}>›</span>{f}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {cur.id==="commercial"&&(
                <div>
                  <p style={{color:"#808285",fontSize:13,marginBottom:20,lineHeight:1.7}}>How do you want to see the pricing?</p>
                  {[{id:"capex",label:"CapEx",desc:"One-off project investment — hardware, install, cabling, commissioning."},{id:"raas",label:"Monthly RaaS",desc:"Indicative monthly lease (PMT, 36mo) including managed service. One invoice."},{id:"both",label:"Show both",desc:"CapEx and monthly RaaS side by side — designed to share with your CFO."}].map(o=>(
                    <div key={o.id} onClick={()=>setModel(o.id)} className={`est-tb ${MODEL_TB[o.id]} est-model-card`} style={{boxShadow:model===o.id?"0 0 0 2px rgba(0,195,137,0.35)":"none"}}>
                      <div style={{width:18,height:18,borderRadius:"50%",border:`2px solid ${model===o.id?C.gr:C.bd}`,background:model===o.id?C.gr:"transparent",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                        {model===o.id&&<div style={{width:6,height:6,borderRadius:"50%",background:C.w}}/>}
                      </div>
                      <div>
                        <div style={{fontWeight:700,color:"#000",fontSize:14}}>{o.label}</div>
                        <div style={{color:"#808285",fontSize:12,marginTop:2}}>{o.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {cur.id==="email"&&(
                <div>
                  <p style={{color:"#808285",fontSize:13,marginBottom:20,lineHeight:1.7}}>Your estimate is ready. Enter your work email — we will open it on screen and send the PDF.</p>
                  <label style={{display:"flex",flexDirection:"column",gap:6}}>
                    <span style={{fontSize:11,color:"#808285",fontWeight:700,textTransform:"uppercase",letterSpacing:0.5}}>Work email address</span>
                    <input className="est-input" type="email" placeholder="you@company.com" value={email} onChange={e=>setEmail(e.target.value)}/>
                  </label>
                  <p style={{color:"#808285",fontSize:12,margin:"8px 0 24px"}}>No spam. No sales calls unless you want one. PDF arrives instantly.</p>
                  <button className="est-btn-primary est-btn-primary-hot est-btn-primary-block" style={{opacity:email.includes("@")&&email.includes(".")?1:0.35,fontSize:15}} disabled={!(email.includes("@")&&email.includes("."))||loading} onClick={()=>{setLoading(true);setTimeout(()=>{setLoading(false);setDone(true);},1400);}}>
                    {loading?"Generating...":"See My Estimate"}
                  </button>
                </div>
              )}

              {cur.id!=="email"&&(
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:28,paddingTop:24,borderTop:"1px solid #f7f7f7"}}>
                  {step>0?<button style={{background:"none",border:"none",color:"#808285",fontSize:14,cursor:"pointer",fontWeight:500}} onClick={()=>setStep(step-1)}>Back</button>:<div/>}
                  <button className="est-btn-primary" style={{opacity:canNext?1:0.4}} disabled={!canNext} onClick={()=>step>=max?setDone(true):setStep(step+1)}>
                    {step>=max?"See My Estimate":"Continue"}
                  </button>
                </div>
              )}
            </div>

            {notes&&(
              <div>
                <div style={{fontSize:10,color:"#808285",textTransform:"uppercase",letterSpacing:1.5,fontWeight:700,marginBottom:12}}>Design notes — {cur.lbl}</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                  {(NOTES_MAP[cur.id]||[]).map((n,i)=>(
                    <div key={i} className={`est-tb est-tb-${["blue","purple","orange","green","pink"][i%5]} est-note-card`}>
                      <div className="est-note-num">{i+1}</div>
                      <div className="est-note-text">{n}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <Sidebar rooms={rooms} tid={tid} est={est}/>
        </div>
      )}
    </div>
  );
}

// Expose as EstimatorApp for on-demand mounting
window.EstimatorApp = App;
