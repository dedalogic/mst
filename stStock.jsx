import React,{useState,useEffect,useMemo} from"react";
import {REAL_PRODUCTS,REAL_RECIPES,REAL_SALES,REAL_CATS,REAL_RECIPE_CATS} from"./data.js";

/* ═══════════════════════════════════════════════════════════════════════════
   stStock v7 — Intelligent Procurement Engine
   
   Core: Popularity Index × Volume Forecast × Recipes = Purchase Plan
   Based on: "Food & Beverage Cost Control" forecasting methodology
   UI: Notion-style — grouped sidebar, table-first, system font
   Tech: React.createElement only (no JSX), no useRef
═══════════════════════════════════════════════════════════════════════════ */

// ── Config ──
var CO={mf:{ac:"#dc2626",bg:"#fef2f2",nm:"MAFIA"},sf:{ac:"#0891b2",bg:"#ecfeff",nm:"Street Flags"}};
var DC={mf:["Lácteos","Carnes","Masas","Salsas","Verduras","Bebidas","Descartables","Limpieza"],sf:["Carnes","Verduras","Salsas","Pan","Bebidas","Descartables","Limpieza","Condimentos"]};
var SC=["Lácteos","Carnes","Masas","Salsas","Verduras","Bebidas","Descartables","Limpieza","Condimentos","Pan","Otros"];
var DW=["Lu","Ma","Mi","Ju","Vi","Sa","Do"];
var DF=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"];
var UNITS=["kg","g","unid","l","ml"];

// ── Seed data ──
var XS=[
  {id:"s1",nm:"ICB Food Service",ct:"Rodrigo Morales",ph:"+56999990001",ad:"Av. Industrial 1200",cats:["Carnes","Salsas","Descartables"],od:["Lunes","Miércoles"],dd:["Martes","Jueves"],cos:["mf","sf"]},
  {id:"s2",nm:"Comercial Marín",ct:"Patricio Marín",ph:"+56999990002",ad:"Baquedano 340",cats:["Lácteos"],od:["Martes"],dd:["Jueves"],cos:["mf"]},
  {id:"s3",nm:"Distribuidora Norte",ct:"Ana Torres",ph:"+56999990003",ad:"Los Pinos 88",cats:["Carnes","Verduras"],od:["Lunes","Jueves"],dd:["Miércoles","Viernes"],cos:["sf"]},
  {id:"s4",nm:"Molino San Cristóbal",ct:"Mario Soto",ph:"+56999990004",ad:"Ruta 1 km 12",cats:["Masas"],od:["Viernes"],dd:["Lunes"],cos:["mf"]},
];
var XP=[
  {id:"p1",co:"mf",nm:"Mozzarella Bloque",cat:"Lácteos",u:"kg",pu:"barra",pq:5,wm:15,cm:5,sp:"s2",pr:9800},
  {id:"p2",co:"mf",nm:"Harina Pizza 00",cat:"Masas",u:"kg",pu:"saco",pq:25,wm:50,cm:15,sp:"s4",pr:890},
  {id:"p3",co:"mf",nm:"Salsa Tomate",cat:"Salsas",u:"kg",pu:"",pq:0,wm:20,cm:6,sp:"s1",pr:3200},
  {id:"p4",co:"mf",nm:"Pepperoni",cat:"Carnes",u:"kg",pu:"caja",pq:2,wm:8,cm:3,sp:"s1",pr:12500},
  {id:"p5",co:"mf",nm:"Cajas Pizza 35cm",cat:"Descartables",u:"unid",pu:"pack",pq:100,wm:200,cm:60,sp:"s1",pr:18000},
  {id:"p6",co:"sf",nm:"Carne Molida",cat:"Carnes",u:"kg",pu:"bolsa",pq:5,wm:25,cm:8,sp:"s3",pr:8900},
  {id:"p7",co:"sf",nm:"Pan Brioche",cat:"Pan",u:"unid",pu:"bolsa",pq:30,wm:150,cm:40,sp:"s1",pr:12600},
  {id:"p8",co:"sf",nm:"Tomate Cherry",cat:"Verduras",u:"kg",pu:"",pq:0,wm:5,cm:1.5,sp:"s1",pr:2800},
  {id:"p9",co:"sf",nm:"Queso Cheddar",cat:"Lácteos",u:"kg",pu:"barra",pq:2.5,wm:10,cm:3,sp:"s3",pr:7600},
  {id:"p10",co:"sf",nm:"Papas Bastón",cat:"Verduras",u:"kg",pu:"bolsa",pq:10,wm:30,cm:10,sp:"s3",pr:12000},
];
var XST=[
  {id:"k1",pi:"p1",q:3,dt:"2026-05-05"},{id:"k2",pi:"p2",q:8,dt:"2026-05-05"},
  {id:"k3",pi:"p3",q:18,dt:"2026-05-05"},{id:"k4",pi:"p4",q:6,dt:"2026-05-05"},
  {id:"k5",pi:"p5",q:180,dt:"2026-05-05"},{id:"k6",pi:"p6",q:6,dt:"2026-05-05"},
  {id:"k7",pi:"p7",q:35,dt:"2026-05-05"},{id:"k8",pi:"p8",q:1.2,dt:"2026-05-05"},
  {id:"k9",pi:"p9",q:7,dt:"2026-05-05"},{id:"k10",pi:"p10",q:12,dt:"2026-05-05"},
];
// Sample sales data for MAFIA
var XSALES=[{id:"sv1",co:"mf",wk:"2026-05-05",total:480,items:[
  {nm:"Pizza Familiar Pepperoni",q:85},{nm:"Pizza Familiar Mozzarella",q:62},
  {nm:"Slice Pepperoni",q:120},{nm:"Slice Mozzarella",q:95},
  {nm:"Pizza Familiar Americana",q:48},{nm:"Bebida 500ml",q:70}
]},{id:"sv2",co:"sf",wk:"2026-05-05",total:310,items:[
  {nm:"Hamburguesa Clásica",q:95},{nm:"Hamburguesa Doble",q:65},
  {nm:"Papas Fritas Porción",q:80},{nm:"Bebida 500ml",q:70}
]}];

// ── Utils ──
function uLS(k,i){var s=useState(function(){try{var x=localStorage.getItem(k);return x?JSON.parse(x):i}catch(e){return i}});useEffect(function(){try{localStorage.setItem(k,JSON.stringify(s[0]))}catch(e){}},[k,s[0]]);return s}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,5)}
function fc(n){return n==null?"—":"$"+Math.round(n).toLocaleString("es-CL")}
function pct(n){return(n*100).toFixed(1)+"%"}
function fd(d){return d?d.slice(8,10)+"/"+d.slice(5,7):"—"}
function gS(sk,pi){var e=sk.filter(function(s){return s.pi===pi}).sort(function(a,b){return b.dt.localeCompare(a.dt)});return e.length?e[0].q:null}
function csv(t){var l=t.trim().split(/\r?\n/).map(function(r){return r.split(/[,;\t]/).map(function(c){return c.trim().replace(/^"|"$/g,"")})});var h=l[0].map(function(x){return x.toLowerCase().replace(/[\s/\\]/g,"_")});return l.slice(1).filter(function(r){return r.some(function(c){return c})}).map(function(row){var o={};h.forEach(function(k,i){o[k]=row[i]||""});return o})}
function rnd(n,d){var f=Math.pow(10,d||1);return Math.round(n*f)/f}

// ── Icons (SVG inline, replaces emojis) ──
function Ic(p){var paths={
  home:"M3 12l9-9 9 9M5 10v10a1 1 0 001 1h3a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1h3a1 1 0 001-1V10",
  target:"M12 2a10 10 0 100 20 10 10 0 000-20zm0 4a6 6 0 100 12 6 6 0 000-12zm0 4a2 2 0 100 4 2 2 0 000-4z",
  cart:"M6 6h15l-1.5 9h-12zM9 20a1 1 0 100 2 1 1 0 000-2zm8 0a1 1 0 100 2 1 1 0 000-2zM1 1h4l.68 2",
  box:"M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16zM12 22V12M3.27 6.96L12 12l8.73-5.04",
  book:"M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 016.5 17H20M4 4.5A2.5 2.5 0 016.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15z",
  clip:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
  upload:"M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12",
  truck:"M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 18a2 2 0 100 4 2 2 0 000-4zm13 0a2 2 0 100 4 2 2 0 000-4z",
  chart:"M18 20V10M12 20V4M6 20v-6",
  layers:"M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  plus:"M12 5v14M5 12h14",
  x:"M18 6L6 18M6 6l12 12",
  check:"M20 6L9 17l-5-5",
  chev:"M9 18l6-6-6-6",
  search:"M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  alert:"M12 9v2m0 4h.01M10.29 3.86l-8.53 14.8A1.5 1.5 0 003.05 21h17.9a1.5 1.5 0 001.29-2.34l-8.53-14.8a1.5 1.5 0 00-2.58 0z",
  trash:"M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2",
  edit:"M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z",
  send:"M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
};
  return React.createElement("svg",{width:p.s||16,height:p.s||16,viewBox:"0 0 24 24",fill:"none",stroke:p.c||"currentColor",strokeWidth:p.w||2,strokeLinecap:"round",strokeLinejoin:"round",style:p.style},
    React.createElement("path",{d:paths[p.n]||""})
  );
}

// ── Styles ──
var STY=React.createElement("style",null,`
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body,#root{height:100%;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","Helvetica Neue",sans-serif;color:#1a1a1a;background:#fff;font-size:13px;-webkit-font-smoothing:antialiased}
::-webkit-scrollbar{width:6px}::-webkit-scrollbar-thumb{background:#e5e5e5;border-radius:3px}
input,select,textarea{font-family:inherit;font-size:13px;border:1px solid #e2e2e2;border-radius:8px;padding:8px 12px;width:100%;outline:none;color:#1a1a1a;background:#fff;transition:border .15s}
input:focus,select:focus,textarea:focus{border-color:var(--ac);box-shadow:0 0 0 3px color-mix(in srgb,var(--ac) 12%,transparent)}
button{font-family:inherit;cursor:pointer;border:none;outline:none;font-size:13px}
table{width:100%;border-collapse:separate;border-spacing:0}
th{text-align:left;font-size:11px;font-weight:600;color:#555;padding:10px 14px;border-bottom:1px solid #e5e5e5;white-space:nowrap;position:sticky;top:0;background:#fafbfc;z-index:1}
td{padding:10px 14px;border-bottom:1px solid #f5f5f5}
tr:hover td{background:#fafbfc}
.mn{font-family:ui-monospace,SFMono-Regular,"SF Mono",Menlo,monospace;font-size:12px;letter-spacing:-.3px}
.tag{display:inline-flex;align-items:center;font-size:10px;font-weight:600;padding:3px 8px;border-radius:6px;gap:4px}
.pill{padding:6px 14px;border-radius:99px;font-size:12px;font-weight:500;border:1px solid #eee;background:#fff;color:#777;cursor:pointer;white-space:nowrap;transition:all .12s}
.pill:hover{border-color:#ccc;color:#555}.pill.on{background:var(--ac);color:#fff;border-color:var(--ac)}
.card{background:#fff;border:1px solid #eee;border-radius:12px;padding:16px 18px}
.card:hover{border-color:#ddd}
@keyframes fi{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
.fi{animation:fi .22s ease both}
`);

// ── Atoms ──
function Btn(p){
  var styles={primary:{bg:"var(--ac)",c:"#fff",bd:"none"},outline:{bg:"#fff",c:"#555",bd:"1px solid #e2e2e2"},ghost:{bg:"transparent",c:"#999",bd:"none"},danger:{bg:"#fef2f2",c:"#dc2626",bd:"1px solid #fecaca"}}[p.v||"outline"];
  return React.createElement("button",{onClick:p.onClick,disabled:p.disabled,style:Object.assign({background:styles.bg,color:styles.c,border:styles.bd,padding:p.sm?"5px 10px":"8px 16px",borderRadius:8,fontWeight:500,display:"inline-flex",alignItems:"center",gap:6,opacity:p.disabled?.4:1,transition:"all .12s",fontSize:p.sm?12:13},p.style)},p.children);
}
function Modal(p){
  return React.createElement("div",{onClick:function(e){if(e.target===e.currentTarget)p.onClose()},style:{position:"fixed",inset:0,background:"rgba(0,0,0,.35)",backdropFilter:"blur(2px)",zIndex:500,display:"flex",alignItems:"flex-start",justifyContent:"center",overflowY:"auto",padding:"40px 16px 60px"}},
    React.createElement("div",{className:"fi",style:{background:"#fff",borderRadius:14,width:"100%",maxWidth:p.w||540,boxShadow:"0 20px 60px rgba(0,0,0,.15)",flexShrink:0}},
      React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 22px",borderBottom:"1px solid #f0f0f0"}},
        React.createElement("span",{style:{fontWeight:600,fontSize:15}},p.title),
        React.createElement("button",{onClick:p.onClose,style:{width:28,height:28,borderRadius:8,background:"#f5f5f5",display:"flex",alignItems:"center",justifyContent:"center",color:"#999"}},React.createElement(Ic,{n:"x",s:14}))
      ),
      React.createElement("div",{style:{padding:"18px 22px"}},p.children)
    )
  );
}
function Field(p){return React.createElement("div",{style:{marginBottom:14}},p.lb&&React.createElement("label",{style:{display:"block",fontSize:11,fontWeight:600,color:"#888",marginBottom:5,letterSpacing:.3,textTransform:"uppercase"}},p.lb),p.children)}
function Row2(p){return React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}},p.children)}
function Dot(p){return React.createElement("span",{style:{width:8,height:8,borderRadius:"50%",background:p.c,display:"inline-block",flexShrink:0}})}
function Badge(p){return React.createElement("span",{className:"tag",style:{background:p.bg||"#f5f5f5",color:p.c||"#666"}},p.children)}
function Section(p){return React.createElement("div",{style:{marginBottom:28}},p.title&&React.createElement("div",{style:{fontSize:12,fontWeight:700,color:"#444",letterSpacing:.3,textTransform:"uppercase",marginBottom:12,display:"flex",alignItems:"center",gap:8}},p.icon&&React.createElement(Ic,{n:p.icon,s:14,c:"#888"}),p.title),p.children)}
function Empty(p){return React.createElement("div",{style:{textAlign:"center",padding:"48px 20px",color:"#bbb"}},React.createElement("div",{style:{fontSize:13,marginBottom:6}},p.children),p.sub&&React.createElement("div",{style:{fontSize:12}},p.sub))}
function KPI(p){return React.createElement("div",{style:{padding:"16px 18px",background:p.bg||"#fff"}},React.createElement("div",{className:p.mono?"mn":"",style:{fontSize:p.big?24:18,fontWeight:700,color:p.c||"#1a1a1a",lineHeight:1,marginBottom:4}},p.v),React.createElement("div",{style:{fontSize:11,color:"#999"}},p.l))}
function CatAdd(p){
  var s=useState(false);var sh=s[0];var setSh=s[1];
  var v=useState("");var val=v[0];var setVal=v[1];
  if(!sh)return React.createElement("button",{onClick:function(){setSh(true)},className:"pill",style:{borderStyle:"dashed",color:"#bbb"}},React.createElement(Ic,{n:"plus",s:12,c:"#ccc"})," Categoría");
  return React.createElement("div",{style:{display:"inline-flex",gap:3,alignItems:"center"}},
    React.createElement("input",{value:val,onChange:function(e){setVal(e.target.value)},onKeyDown:function(e){if(e.key==="Enter"&&val.trim()){p.onAdd(val.trim());setVal("");setSh(false)}},autoFocus:true,placeholder:"Nueva...",style:{width:110,padding:"5px 8px",fontSize:12,borderRadius:20}}),
    React.createElement("button",{onClick:function(){if(val.trim()){p.onAdd(val.trim());setVal("");setSh(false)}},style:{width:24,height:24,borderRadius:20,background:"var(--ac)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center"}},React.createElement(Ic,{n:"check",s:12})),
    React.createElement("button",{onClick:function(){setSh(false)},style:{width:24,height:24,borderRadius:20,background:"#f5f5f5",color:"#999",display:"flex",alignItems:"center",justifyContent:"center"}},React.createElement(Ic,{n:"x",s:12}))
  );
}

// ════════════════════════════════════════════════════════════════════════════
// DASHBOARD — "Qué comprar esta semana"
// ════════════════════════════════════════════════════════════════════════════
function Dashboard(p){
  var _fc=useState(1.0);var factor=_fc[0];var setFc=_fc[1];
  var cp=p.products.filter(function(x){return x.co===p.co});
  var cr=p.recipes.filter(function(r){return r.co===p.co});
  var salesArr=p.sales.filter(function(s){return s.co===p.co}).sort(function(a,b){return b.wk.localeCompare(a.wk)});
  var ls=salesArr.length?salesArr[0]:null;
  var li=p.invs.filter(function(i){return i.co===p.co}).sort(function(a,b){return b.dt.localeCompare(a.dt)});
  var latestInv=li.length?li[0]:null;

  // ── Popularity Index calculation ──
  var totalSold=ls?ls.items.reduce(function(s,i){return s+i.q},0):0;
  var mixData=ls?ls.items.map(function(item){
    var pop=totalSold>0?item.q/totalSold:0;
    var projected=Math.round(projectedTotal*pop);
    return{nm:item.nm,sold:item.q,pop:pop,projected:projected,recipe:cr.find(function(r){return r.nm.toLowerCase()===item.nm.toLowerCase()})};
  }).sort(function(a,b){return b.pop-a.pop}):[];

  // ── Forecast: project next week ──
  var projectedTotal=Math.round(totalSold*factor);
  var needs={};
  mixData.forEach(function(mi){
    if(!mi.recipe)return;
    var batches=mi.projected/mi.recipe.yi;
    mi.recipe.ig.forEach(function(ig){
      if(!ig.pi)return;
      var prod=cp.find(function(x){return x.id===ig.pi});
      if(!prod)return;
      if(!needs[ig.pi])needs[ig.pi]={pi:ig.pi,nm:prod.nm,u:prod.u,cat:prod.cat,sp:prod.sp,pu:prod.pu,pq:prod.pq,pr:prod.pr,need:0,recs:[]};
      needs[ig.pi].need+=ig.q*batches; // grams
      if(needs[ig.pi].recs.indexOf(mi.nm)<0)needs[ig.pi].recs.push(mi.nm);
    });
  });

  var forecast=Object.values(needs).map(function(item){
    var needU=item.u==="kg"?item.need/1000:item.need;
    var invIt=latestInv?latestInv.items.find(function(x){return x.pr.toLowerCase()===item.nm.toLowerCase()}):null;
    var stk=gS(p.stock,item.pi);
    var cur=invIt?invIt.q:(stk!==null?stk:0);
    var buy=Math.max(0,rnd(needU-cur));
    var hasPU=item.pu&&item.pq;
    var buyPU=hasPU?Math.ceil(buy/item.pq):rnd(buy);
    var cost=item.pr?item.pr*buyPU:0;
    return Object.assign({},item,{needU:rnd(needU),cur:cur,buy:buy,buyPU:buyPU,cost:cost,hasPU:hasPU});
  }).sort(function(a,b){return b.cost-a.cost});

  var totalCost=forecast.reduce(function(s,f){return s+f.cost},0);
  var alerts=cp.filter(function(x){var s=gS(p.stock,x.id);return s!==null&&s<=x.cm});

  // ── Group by supplier ──
  var bySup={};
  forecast.forEach(function(f){var k=f.sp||"none";if(!bySup[k])bySup[k]=[];bySup[k].push(f)});

  return React.createElement("div",{className:"fi"},
    React.createElement("div",{style:{marginBottom:24}},
      React.createElement("h1",{style:{fontSize:22,fontWeight:700,letterSpacing:-.5,marginBottom:4}},"¿Qué comprar esta semana?"),
      React.createElement("div",{style:{fontSize:13,color:"#999"}},CO[p.co].nm," · Semana del ",ls?fd(ls.wk):"—"," · ",totalSold," unidades vendidas")
    ),

    // KPIs
    React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:1,background:"#eee",borderRadius:10,overflow:"hidden",marginBottom:24}},
      React.createElement(KPI,{v:fc(totalCost),l:"Costo estimado compra",c:"var(--ac)",mono:true}),
      React.createElement(KPI,{v:forecast.length,l:"Insumos a comprar",big:true}),
      React.createElement(KPI,{v:projectedTotal,l:"Ventas proyectadas",big:true}),
      React.createElement(KPI,{v:alerts.length,l:"Stock crítico",c:alerts.length?"#dc2626":"#16a34a",big:true})
    ),

    // Controls
    React.createElement("div",{style:{display:"flex",gap:8,alignItems:"center",marginBottom:20,flexWrap:"wrap"}},
      React.createElement("span",{style:{fontSize:12,color:"#888"}},"Proyección ventas:"),
      React.createElement("input",{type:"range",min:"0.5",max:"2.5",step:".1",value:factor,onChange:function(e){setFc(parseFloat(e.target.value))},style:{width:120,accentColor:"var(--ac)"}}),
      React.createElement("span",{className:"mn",style:{fontWeight:700,color:"var(--ac)",minWidth:40}},"×"+factor.toFixed(1)),
      React.createElement("span",{className:"mn",style:{color:"#bbb"}},"= "+projectedTotal+" unidades"),
      !ls&&React.createElement(Badge,{bg:"#fef2f2",c:"#dc2626"},React.createElement(Ic,{n:"alert",s:11,c:"#dc2626"})," Sin datos de venta — importá en Datos")
    ),

    // ── SALES MIX (Popularity Index) ──
    mixData.length>0&&React.createElement(Section,{title:"Sales Mix — Popularity Index",icon:"chart"},
      React.createElement("div",{style:{fontSize:12,color:"#888",marginBottom:12}},"Cada producto tiene un % del total de ventas. Ajustá el slider de proyección arriba y la columna 'Proyección' cambia automáticamente para mostrarte cuántas unidades vender esta semana."),
      React.createElement("div",{style:{border:"1px solid #eee",borderRadius:10,overflow:"hidden"}},
        React.createElement("table",null,
          React.createElement("thead",null,React.createElement("tr",null,
            ["Producto","Vendidos","% del mix","Proyección","Receta","Estado"].map(function(h){return React.createElement("th",{key:h},h)})
          )),
          React.createElement("tbody",null,mixData.map(function(mi){
            var hasRec=!!mi.recipe;
            return React.createElement("tr",{key:mi.nm},
              React.createElement("td",{style:{fontWeight:500}},mi.nm),
              React.createElement("td",{className:"mn"},mi.sold),
              React.createElement("td",null,
                React.createElement("div",{style:{display:"flex",alignItems:"center",gap:8}},
                  React.createElement("div",{style:{width:60,height:4,borderRadius:2,background:"#f0f0f0"}},
                    React.createElement("div",{style:{width:pct(mi.pop),height:"100%",background:"var(--ac)",borderRadius:2}})
                  ),
                  React.createElement("span",{className:"mn",style:{color:"var(--ac)",fontWeight:600}},pct(mi.pop))
                )
              ),
              React.createElement("td",{className:"mn",style:{fontWeight:600}},mi.projected||"—"),
              React.createElement("td",null,hasRec?React.createElement(Badge,{bg:CO[p.co].bg,c:"var(--ac)"},React.createElement(Ic,{n:"check",s:10})," Vinculada"):React.createElement(Badge,{bg:"#fef2f2",c:"#dc2626"},"Sin receta")),
              React.createElement("td",null,hasRec?React.createElement(Badge,{bg:"#f0fdf4",c:"#16a34a"},"Listo"):React.createElement(Badge,{bg:"#fffbeb",c:"#d97706"},"Pendiente"))
            );
          }))
        )
      )
    ),

    // ── PURCHASE PLAN by supplier ──
    forecast.length>0&&React.createElement(Section,{title:"Plan de compra",icon:"cart"},
      Object.entries(bySup).map(function(entry){
        var sid=entry[0];var items=entry[1];
        var sup=p.suppliers.find(function(s){return s.id===sid});
        var grpTotal=items.reduce(function(s,x){return s+x.cost},0);
        return React.createElement("div",{key:sid,style:{border:"1px solid #eee",borderRadius:10,overflow:"hidden",marginBottom:12}},
          React.createElement("div",{style:{display:"flex",justifyContent:"space-between",padding:"10px 14px",background:"#fafbfc",borderBottom:"1px solid #eee"}},
            React.createElement("div",{style:{fontWeight:600,fontSize:13,display:"flex",alignItems:"center",gap:6}},React.createElement(Ic,{n:"truck",s:14,c:"#888"}),sup?sup.nm:"Sin proveedor"),
            React.createElement("span",{className:"mn",style:{fontWeight:700,color:"var(--ac)"}},fc(grpTotal))
          ),
          React.createElement("table",null,
            React.createElement("thead",null,React.createElement("tr",null,
              ["Insumo","Necesita","Stock","Comprar","Costo"].map(function(h){return React.createElement("th",{key:h},h)})
            )),
            React.createElement("tbody",null,items.map(function(item){
              return React.createElement("tr",{key:item.pi},
                React.createElement("td",null,
                  React.createElement("div",{style:{fontWeight:500}},item.nm),
                  React.createElement("div",{style:{fontSize:10,color:"#bbb"}},item.recs.slice(0,2).join(", "))
                ),
                React.createElement("td",{className:"mn"},item.needU," ",item.u),
                React.createElement("td",{className:"mn",style:{color:item.cur<=0?"#dc2626":"#888"}},item.cur," ",item.u),
                React.createElement("td",{className:"mn",style:{fontWeight:600,color:item.buy>0?"var(--ac)":"#16a34a"}},
                  item.hasPU?(item.buyPU+" "+item.pu):(item.buy+" "+item.u),
                  item.hasPU?React.createElement("span",{style:{color:"#ccc",fontWeight:400}}," = "+rnd(item.buyPU*item.pq)+" "+item.u):null
                ),
                React.createElement("td",{className:"mn",style:{fontWeight:600,color:"var(--ac)"}},fc(item.cost))
              );
            }))
          )
        );
      })
    ),

    // Generate order button
    forecast.length>0&&React.createElement("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,marginTop:4}},
      React.createElement(Btn,{v:"primary",onClick:function(){
        // Group by supplier and create orders
        Object.entries(bySup).forEach(function(entry){
          var sid=entry[0];var items=entry[1];
          var sup=p.suppliers.find(function(s){return s.id===sid});
          p.setOrders(function(prev){return prev.concat([{id:uid(),co:p.co,si:sid==="none"?"":sid,nm:"Pedido "+(sup?sup.nm:"")+" — "+fd(new Date().toISOString().slice(0,10)),st:"borrador",dt:new Date().toISOString().slice(0,10),items:items.map(function(it){return{pi:it.pi,q:it.hasPU?it.buyPU:it.buy,up:it.pr||0}})}])});
        });
      }},React.createElement(Ic,{n:"send",s:14})," Generar pedido desde forecast")
    ),

    // No data state
    !ls&&React.createElement(Empty,{sub:"Andá a Datos → importá ventas semanales y el sistema calculará todo automáticamente."},"Importá tus ventas para ver el plan de compras")
  );
}

// ════════════════════════════════════════════════════════════════════════════
// INSUMOS
// ════════════════════════════════════════════════════════════════════════════
function Insumos(p){
  var s=useState("");var sr=s[0];var setSr=s[1];
  var c=useState("Todos");var ct=c[0];var setCt=c[1];
  var m=useState(null);var modal=m[0];var setM=m[1];
  var f=useState({});var fm=f[0];var setF=f[1];
  var cats=p.cats;var sups=p.suppliers.filter(function(s){return s.cos.indexOf(p.co)>=0});
  var cp=p.products.filter(function(x){return x.co===p.co&&(ct==="Todos"||x.cat===ct)&&(!sr||x.nm.toLowerCase().indexOf(sr.toLowerCase())>=0)});

  function nw(){setF({co:p.co,nm:"",cat:ct!=="Todos"?ct:(cats[0]||""),u:"kg",pu:"",pq:"",wm:0,cm:0,sp:"",pr:0,img:"",pesoU:""});setM("f")}
  function ed(x){setF(Object.assign({},x));setM("f")}
  function sv(){var r=fm.id?fm:Object.assign({},fm,{id:uid()});if(fm.id)p.setProducts(function(prev){return prev.map(function(x){return x.id===fm.id?r:x})});else p.setProducts(function(prev){return prev.concat([r])});setM(null)}
  function fs(k,v){setF(function(prev){var o=Object.assign({},prev);o[k]=v;return o})}
  function handleImg(e){var file=e.target.files[0];if(!file)return;var reader=new FileReader();reader.onload=function(ev){fs("img",ev.target.result)};reader.readAsDataURL(file)}

  return React.createElement("div",{className:"fi"},
    React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}},
      React.createElement("h2",{style:{fontSize:18,fontWeight:700}},"Insumos"),
      React.createElement("div",{style:{display:"flex",gap:8}},
        React.createElement("div",{style:{position:"relative"}},React.createElement(Ic,{n:"search",s:14,c:"#ccc",style:{position:"absolute",left:10,top:9}}),React.createElement("input",{value:sr,onChange:function(e){setSr(e.target.value)},placeholder:"Buscar...",style:{paddingLeft:30,width:180}})),
        React.createElement(Btn,{v:"primary",onClick:nw},React.createElement(Ic,{n:"plus",s:14})," Nuevo")
      )
    ),
    React.createElement("div",{style:{display:"flex",gap:5,flexWrap:"wrap",marginBottom:14,alignItems:"center"}},
      ["Todos"].concat(cats).map(function(cc){return React.createElement("button",{key:cc,className:"pill"+(ct===cc?" on":""),onClick:function(){setCt(cc)}},cc)}),
      React.createElement(CatAdd,{onAdd:p.addCat})
    ),
    React.createElement("div",{style:{border:"1px solid #eee",borderRadius:10,overflow:"hidden"}},
      React.createElement("table",null,
        React.createElement("thead",null,React.createElement("tr",null,["","Producto","Categoría","Stock","Mín/Sem","U. Compra","Proveedor","Precio/u",""].map(function(h){return React.createElement("th",{key:h},h)}))),
        React.createElement("tbody",null,
          cp.length===0&&React.createElement("tr",null,React.createElement("td",{colSpan:9},React.createElement(Empty,null,"Sin insumos"))),
          cp.map(function(x){
            var sk=gS(p.stock,x.id);var st=sk===null?"none":sk<=x.cm?"crit":sk<x.wm?"low":"ok";
            var stc={crit:"#dc2626",low:"#f59e0b",ok:"#16a34a",none:"#ddd"}[st];
            var sup=p.suppliers.find(function(z){return z.id===x.sp});
            return React.createElement("tr",{key:x.id,style:{cursor:"pointer"},onClick:function(){ed(x)}},
              React.createElement("td",{style:{width:12}},React.createElement(Dot,{c:stc})),
              React.createElement("td",{style:{fontWeight:500}},x.nm),
              React.createElement("td",null,React.createElement(Badge,{bg:CO[p.co].bg,c:"var(--ac)"},x.cat)),
              React.createElement("td",{className:"mn",style:{color:stc}},sk!==null?(sk+" "+x.u):"—"),
              React.createElement("td",{className:"mn"},x.wm," ",x.u),
              React.createElement("td",{className:"mn",style:{color:"#888"}},x.pu&&x.pq?("1 "+x.pu+" = "+x.pq+" "+x.u):"—"),
              React.createElement("td",{style:{fontSize:12,color:"#888"}},sup?sup.nm:"—"),
              React.createElement("td",{className:"mn",style:{color:"var(--ac)",fontWeight:600}},x.pr?fc(x.pr):"—"),
              React.createElement("td",null,React.createElement("button",{onClick:function(e){e.stopPropagation();p.setProducts(function(prev){return prev.filter(function(z){return z.id!==x.id})})},style:{background:"none",color:"#ddd",display:"flex"}},React.createElement(Ic,{n:"trash",s:14})))
            );
          })
        )
      )
    ),
    modal==="f"&&React.createElement(Modal,{title:fm.id?"Editar insumo":"Nuevo insumo",onClose:function(){setM(null)}},
      // Photo upload
      React.createElement("div",{style:{display:"flex",gap:14,marginBottom:16,alignItems:"center"}},
        React.createElement("label",{style:{width:64,height:64,borderRadius:12,background:"#f5f5f5",border:"2px dashed #ddd",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",overflow:"hidden",flexShrink:0}},
          fm.img?React.createElement("img",{src:fm.img,style:{width:"100%",height:"100%",objectFit:"cover"}}):React.createElement(Ic,{n:"upload",s:20,c:"#ccc"}),
          React.createElement("input",{type:"file",accept:"image/*",onChange:handleImg,style:{display:"none"}})
        ),
        React.createElement("div",{style:{flex:1}},
          React.createElement("div",{style:{fontSize:12,color:"#888",marginBottom:2}},"Foto del producto"),
          React.createElement("div",{style:{fontSize:11,color:"#bbb"}},"Click para subir. Se guarda localmente."),
          fm.img&&React.createElement("button",{onClick:function(){fs("img","")},style:{background:"none",color:"#dc2626",fontSize:11,marginTop:4,padding:0}},"Quitar foto")
        )
      ),
      React.createElement(Field,{lb:"Nombre"},React.createElement("input",{value:fm.nm||"",onChange:function(e){fs("nm",e.target.value)},autoFocus:true})),
      React.createElement(Row2,null,
        React.createElement(Field,{lb:"Categoría"},React.createElement("select",{value:fm.cat||"",onChange:function(e){fs("cat",e.target.value)}},cats.map(function(cc){return React.createElement("option",{key:cc},cc)}))),
        React.createElement(Field,{lb:"Unidad stock"},React.createElement("select",{value:fm.u,onChange:function(e){fs("u",e.target.value)}},UNITS.map(function(u){return React.createElement("option",{key:u},u)})))
      ),
      // Peso por unidad — for when unit is "unid"
      fm.u==="unid"&&React.createElement("div",{className:"card",style:{marginBottom:14,background:"#fffbeb",borderColor:"#fde68a"}},
        React.createElement("div",{style:{fontSize:11,fontWeight:700,color:"#92400e",marginBottom:6}},"PESO POR UNIDAD"),
        React.createElement("div",{style:{fontSize:11,color:"#a16207",marginBottom:8}},"Si cada unidad tiene un peso específico, ingresalo para que las recetas calculen bien el costo."),
        React.createElement(Row2,null,
          React.createElement(Field,{lb:"Peso por unidad (g)"},React.createElement("input",{type:"number",step:"1",value:fm.pesoU||"",onChange:function(e){fs("pesoU",parseFloat(e.target.value)||"")},placeholder:"Ej: 250"})),
          React.createElement("div",{style:{display:"flex",alignItems:"flex-end",paddingBottom:14}},
            fm.pesoU?React.createElement("span",{style:{fontSize:12,color:"#92400e",fontWeight:600}},"→ 1 unid = "+fm.pesoU+"g"):null
          )
        )
      ),
      React.createElement(Row2,null,
        React.createElement(Field,{lb:"Mín. semanal"},React.createElement("input",{type:"number",step:".5",value:fm.wm,onChange:function(e){fs("wm",parseFloat(e.target.value)||0)}})),
        React.createElement(Field,{lb:"Stock crítico"},React.createElement("input",{type:"number",step:".5",value:fm.cm,onChange:function(e){fs("cm",parseFloat(e.target.value)||0)}}))
      ),
      React.createElement("div",{className:"card",style:{marginBottom:14}},
        React.createElement("div",{style:{fontSize:11,fontWeight:700,color:"#555",marginBottom:8}},"UNIDAD DE COMPRA"),
        React.createElement(Row2,null,
          React.createElement(Field,{lb:"Nombre (saco, caja...)"},React.createElement("input",{value:fm.pu||"",onChange:function(e){fs("pu",e.target.value)}})),
          React.createElement(Field,{lb:"Contenido ("+fm.u+")"},React.createElement("input",{type:"number",value:fm.pq||"",onChange:function(e){fs("pq",parseFloat(e.target.value)||"")}}))
        ),
        fm.pu&&fm.pq?React.createElement("div",{style:{fontSize:12,color:"var(--ac)",fontWeight:600}},"→ 1 "+fm.pu+" = "+fm.pq+" "+fm.u):null
      ),
      React.createElement(Row2,null,
        React.createElement(Field,{lb:"Proveedor"},React.createElement("select",{value:fm.sp||"",onChange:function(e){fs("sp",e.target.value)}},React.createElement("option",{value:""},"—"),sups.map(function(s){return React.createElement("option",{key:s.id,value:s.id},s.nm)}))),
        React.createElement(Field,{lb:"Precio por "+(fm.pu||fm.u)},React.createElement("input",{type:"number",value:fm.pr||"",onChange:function(e){fs("pr",parseFloat(e.target.value)||0)},placeholder:"$0"}))
      ),
      React.createElement("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,paddingTop:14,borderTop:"1px solid #f0f0f0"}},
        React.createElement(Btn,{onClick:function(){setM(null)}},"Cancelar"),
        React.createElement(Btn,{v:"primary",onClick:sv},"Guardar")
      )
    )
  );
}

// ════════════════════════════════════════════════════════════════════════════
// RECETAS
// ════════════════════════════════════════════════════════════════════════════
function Recetas(p){
  var m=useState(null);var modal=m[0];var setM=m[1];
  var f=useState(null);var fm=f[0];var setF=f[1];
  var c=useState("Todas");var ct=c[0];var setCt=c[1];
  var rc=uLS("s7rc_"+p.co,REAL_RECIPE_CATS[p.co]||["Pizza Familiar","Slice","Entrada"]);
  var rcats=rc[0];var setRc=rc[1];
  var cp=p.products.filter(function(x){return x.co===p.co});
  var cr=p.recipes.filter(function(r){return r.co===p.co&&(ct==="Todas"||r.cat===ct)});

  function nw(){setF({co:p.co,nm:"",cat:ct!=="Todas"?ct:(rcats[0]||""),yi:1,yu:"unid",ig:[{pi:"",q:0}]});setM("f")}
  function ed(r){setF(Object.assign({},r,{ig:r.ig.map(function(i){return Object.assign({},i)})}));setM("f")}
  function sv(){
    var r=fm.id?fm:Object.assign({},fm,{id:uid()});
    if(r.cat&&rcats.indexOf(r.cat)<0)setRc(function(prev){return prev.concat([r.cat])});
    if(fm.id)p.setRecipes(function(prev){return prev.map(function(x){return x.id===fm.id?r:x})});
    else p.setRecipes(function(prev){return prev.concat([r])});
    setM(null);
  }
  function addIg(){setF(function(prev){var o=Object.assign({},prev);o.ig=prev.ig.concat([{pi:"",q:0}]);return o})}
  function rmIg(i){setF(function(prev){var o=Object.assign({},prev);o.ig=prev.ig.filter(function(_,j){return j!==i});return o})}
  function upIg(i,k,v){setF(function(prev){var o=Object.assign({},prev);o.ig=prev.ig.map(function(x,j){if(j!==i)return x;var n=Object.assign({},x);n[k]=v;return n});return o})}
  function fs(k,v){setF(function(prev){var o=Object.assign({},prev);o[k]=v;return o})}
  function rcost(r){return r.ig.reduce(function(s,ig){var prod=cp.find(function(x){return x.id===ig.pi});return s+(prod&&prod.pr?prod.pr*(ig.q/1000):0)},0)}

  return React.createElement("div",{className:"fi"},
    React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}},
      React.createElement("h2",{style:{fontSize:18,fontWeight:700}},"Recetas"),
      React.createElement(Btn,{v:"primary",onClick:nw},React.createElement(Ic,{n:"plus",s:14})," Receta")
    ),
    React.createElement("div",{style:{display:"flex",gap:5,flexWrap:"wrap",marginBottom:14,alignItems:"center"}},
      ["Todas"].concat(rcats).map(function(cc){return React.createElement("button",{key:cc,className:"pill"+(ct===cc?" on":""),onClick:function(){setCt(cc)}},cc)}),
      React.createElement(CatAdd,{onAdd:function(v){if(rcats.indexOf(v)<0)setRc(function(prev){return prev.concat([v])})}})
    ),
    React.createElement("div",{style:{border:"1px solid #eee",borderRadius:10,overflow:"hidden"}},
      React.createElement("table",null,
        React.createElement("thead",null,React.createElement("tr",null,["Receta","Categoría","Rendimiento","Insumos","Costo",""].map(function(h){return React.createElement("th",{key:h},h)}))),
        React.createElement("tbody",null,
          cr.length===0&&React.createElement("tr",null,React.createElement("td",{colSpan:6},React.createElement(Empty,null,"Sin recetas"))),
          cr.map(function(r){
            return React.createElement("tr",{key:r.id,style:{cursor:"pointer"},onClick:function(){ed(r)}},
              React.createElement("td",{style:{fontWeight:500}},r.nm),
              React.createElement("td",null,React.createElement(Badge,{bg:CO[p.co].bg,c:"var(--ac)"},r.cat||"—")),
              React.createElement("td",{className:"mn"},r.yi," ",r.yu),
              React.createElement("td",{style:{color:"#888"}},r.ig.length," insumos"),
              React.createElement("td",{className:"mn",style:{fontWeight:600,color:"var(--ac)"}},fc(rcost(r))),
              React.createElement("td",null,React.createElement("button",{onClick:function(e){e.stopPropagation();p.setRecipes(function(prev){return prev.filter(function(x){return x.id!==r.id})})},style:{background:"none",color:"#ddd",display:"flex"}},React.createElement(Ic,{n:"trash",s:14})))
            );
          })
        )
      )
    ),
    modal==="f"&&fm&&React.createElement(Modal,{title:fm.id?"Editar receta":"Nueva receta",onClose:function(){setM(null)},w:620},
      React.createElement("div",{style:{fontSize:12,color:"#999",marginBottom:14}},"El nombre debe coincidir exactamente con el producto en tu reporte de ventas para que el forecast funcione."),
      React.createElement(Row2,null,
        React.createElement(Field,{lb:"Nombre"},React.createElement("input",{value:fm.nm||"",onChange:function(e){fs("nm",e.target.value)},placeholder:"Ej: Pizza Familiar Pepperoni",autoFocus:true})),
        React.createElement(Field,{lb:"Categoría"},React.createElement("select",{value:fm.cat||"",onChange:function(e){fs("cat",e.target.value)}},React.createElement("option",{value:""},"—"),rcats.map(function(cc){return React.createElement("option",{key:cc},cc)})))
      ),
      React.createElement(Row2,null,
        React.createElement(Field,{lb:"Rendimiento"},React.createElement("input",{type:"number",step:"1",value:fm.yi,onChange:function(e){fs("yi",parseFloat(e.target.value)||1)}})),
        React.createElement(Field,{lb:"Unidad"},React.createElement("select",{value:fm.yu,onChange:function(e){fs("yu",e.target.value)}},["unid","porciones","kg","g"].map(function(u){return React.createElement("option",{key:u},u)})))
      ),
      React.createElement("div",{style:{marginBottom:14}},
        React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}},
          React.createElement("span",{style:{fontSize:11,fontWeight:600,color:"#888",textTransform:"uppercase",letterSpacing:.5}},"Ingredientes"),
          React.createElement(Btn,{sm:true,onClick:addIg},React.createElement(Ic,{n:"plus",s:12})," Insumo")
        ),
        React.createElement("div",{style:{border:"1px solid #eee",borderRadius:10,overflow:"hidden"}},
          React.createElement("table",null,
            React.createElement("thead",null,React.createElement("tr",null,["Producto","Cant. (g/ml)","Costo",""].map(function(h){return React.createElement("th",{key:h},h)}))),
            React.createElement("tbody",null,fm.ig.map(function(ig,i){
              var prod=cp.find(function(x){return x.id===ig.pi});
              var cost=prod&&prod.pr?prod.pr*(ig.q/1000):0;
              return React.createElement("tr",{key:i},
                React.createElement("td",null,React.createElement("select",{value:ig.pi,onChange:function(e){upIg(i,"pi",e.target.value)},style:{fontSize:12}},React.createElement("option",{value:""},"Seleccionar..."),cp.map(function(x){return React.createElement("option",{key:x.id,value:x.id},x.nm+" ("+x.u+")")}))),
                React.createElement("td",null,React.createElement("input",{type:"number",step:"1",value:ig.q||"",onChange:function(e){upIg(i,"q",parseFloat(e.target.value)||0)},style:{width:80,fontSize:12,textAlign:"center"}})),
                React.createElement("td",{className:"mn",style:{color:"var(--ac)"}},fc(cost)),
                React.createElement("td",null,React.createElement("button",{onClick:function(){rmIg(i)},style:{background:"none",color:"#ddd",display:"flex"}},React.createElement(Ic,{n:"x",s:14})))
              );
            }))
          )
        ),
        React.createElement("div",{className:"mn",style:{textAlign:"right",marginTop:8,fontWeight:700,color:"var(--ac)",fontSize:14}},"Costo total: "+fc(fm.ig.reduce(function(s,ig){var prod=cp.find(function(x){return x.id===ig.pi});return s+(prod&&prod.pr?prod.pr*(ig.q/1000):0)},0)))
      ),
      React.createElement("div",{style:{display:"flex",justifyContent:"flex-end",gap:8,paddingTop:14,borderTop:"1px solid #f0f0f0"}},
        React.createElement(Btn,{onClick:function(){setM(null)}},"Cancelar"),
        React.createElement(Btn,{v:"primary",onClick:sv},"Guardar")
      )
    )
  );
}

// ════════════════════════════════════════════════════════════════════════════
// DATOS (Sales + Inventory import)
// ════════════════════════════════════════════════════════════════════════════
function Datos(p){
  var t=useState("ventas");var tab=t[0];var setT=t[1];
  var tx=useState("");var text=tx[0];var setText=tx[1];
  var pv=useState([]);var preview=pv[0];var setPv=pv[1];

  function parse(raw){try{setPv(csv(raw).slice(0,5))}catch(e){setPv([])}}
  function impV(){try{var rows=csv(text);var items=rows.map(function(r){return{nm:r.producto||r.product||r.nombre||"",q:parseFloat(r.cantidad||r.qty||0)||0}}).filter(function(x){return x.nm&&x.q});var total=items.reduce(function(s,i){return s+i.q},0);p.setSales(function(prev){return prev.concat([{id:uid(),co:p.co,wk:new Date().toISOString().slice(0,10),total:total,items:items}])});setText("");setPv([])}catch(e){}}
  function impI(){try{var rows=csv(text);var items=rows.map(function(r){return{pr:r.producto||r.product||r.nombre||"",q:parseFloat(r.cantidad||r.qty||0)||0,u:r.unidad||r.unit||""}}).filter(function(x){return x.pr&&x.q});p.setInvs(function(prev){return prev.concat([{id:uid(),co:p.co,dt:new Date().toISOString().slice(0,10),items:items}])});setText("");setPv([])}catch(e){}}

  var coS=p.sales.filter(function(s){return s.co===p.co}).sort(function(a,b){return b.wk.localeCompare(a.wk)});
  var coI=p.invs.filter(function(i){return i.co===p.co}).sort(function(a,b){return b.dt.localeCompare(a.dt)});
  var list=tab==="ventas"?coS:coI;

  return React.createElement("div",{className:"fi"},
    React.createElement("h2",{style:{fontSize:18,fontWeight:700,marginBottom:4}},"Datos de operación"),
    React.createElement("div",{style:{fontSize:13,color:"#999",marginBottom:16}},"Importá ventas semanales desde Fudo/Toteat e inventarios de bodega"),
    React.createElement("div",{style:{display:"flex",gap:5,marginBottom:18}},
      React.createElement("button",{className:"pill"+(tab==="ventas"?" on":""),onClick:function(){setT("ventas")}},React.createElement(Ic,{n:"chart",s:13})," Ventas"),
      React.createElement("button",{className:"pill"+(tab==="inventario"?" on":""),onClick:function(){setT("inventario")}},React.createElement(Ic,{n:"box",s:13})," Inventario bodega")
    ),
    React.createElement("div",{className:"card",style:{marginBottom:20}},
      React.createElement("div",{style:{fontWeight:600,marginBottom:10}},"Importar ",tab),
      React.createElement("div",{style:{background:"#fafbfc",borderRadius:8,padding:"10px 14px",marginBottom:12,border:"1px solid #eee"}},
        React.createElement("div",{style:{fontSize:11,fontWeight:700,color:"#444",marginBottom:6}},"Formato requerido (CSV):"),
        React.createElement("div",{className:"mn",style:{fontSize:11,color:"#888",marginBottom:4}},
          tab==="ventas"?"Primera fila: producto, cantidad":"Primera fila: producto, cantidad, unidad"
        ),
        React.createElement("div",{className:"mn",style:{fontSize:11,color:"#aaa",lineHeight:1.6}},
          tab==="ventas"?
          "producto, cantidad\nPizza Familiar Pepperoni, 85\nSlice Mozzarella, 120\nBebida 500ml, 70":
          "producto, cantidad, unidad\nMozzarella Bloque, 3, kg\nHarina Pizza 00, 8, kg\nPepperoni, 6, kg"
        ),
        React.createElement("div",{style:{fontSize:11,color:"var(--ac)",marginTop:8,fontWeight:500}},
          tab==="ventas"?"Tip: exportá desde Fudo/Toteat → Reportes → Ventas por producto → CSV":"Tip: el equipo de cocina cuenta y te pasa este archivo cada lunes"
        )
      ),
      React.createElement("textarea",{value:text,onChange:function(e){setText(e.target.value);parse(e.target.value)},placeholder:"Pegá el CSV aquí o copiá desde Excel...",rows:3,style:{fontFamily:"monospace",fontSize:11,marginBottom:10}}),
      preview.length>0&&React.createElement("div",{style:{fontSize:12,color:"#16a34a",marginBottom:10,display:"flex",alignItems:"center",gap:6}},React.createElement(Ic,{n:"check",s:14,c:"#16a34a"}),preview.length," filas detectadas"),
      React.createElement(Btn,{v:"primary",onClick:tab==="ventas"?impV:impI,disabled:!preview.length},React.createElement(Ic,{n:"upload",s:14})," Importar")
    ),
    React.createElement(Section,{title:"Historial"},
      list.length===0?React.createElement(Empty,null,"Sin datos importados"):
      list.map(function(entry){
        return React.createElement("div",{key:entry.id,style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid #f5f5f5"}},
          React.createElement("div",null,
            React.createElement("span",{className:"mn",style:{marginRight:10}},fd(tab==="ventas"?entry.wk:entry.dt)),
            React.createElement("span",{style:{color:"#888"}},entry.items.length," productos"),
            tab==="ventas"&&entry.total?React.createElement("span",{className:"mn",style:{marginLeft:10,color:"var(--ac)",fontWeight:600}},entry.total," uds"):null
          ),
          React.createElement("button",{onClick:function(){
            if(tab==="ventas")p.setSales(function(prev){return prev.filter(function(x){return x.id!==entry.id})});
            else p.setInvs(function(prev){return prev.filter(function(x){return x.id!==entry.id})});
          },style:{background:"none",color:"#ddd",display:"flex"}},React.createElement(Ic,{n:"trash",s:14}))
        );
      })
    )
  );
}

// ════════════════════════════════════════════════════════════════════════════
// PROVEEDORES
// ════════════════════════════════════════════════════════════════════════════
function Proveedores(p){
  var m=useState(null);var modal=m[0];var setM=m[1];
  var f=useState({});var fm=f[0];var setF=f[1];
  var cs=p.suppliers.filter(function(s){return s.cos.indexOf(p.co)>=0});

  function nw(){setF({nm:"",ct:"",ph:"",ad:"",cats:[],od:[],dd:[],cos:[p.co],nt:""});setM("f")}
  function ed(s){setF(Object.assign({},s));setM("f")}
  function sv(){if(fm.id)p.setSuppliers(function(prev){return prev.map(function(s){return s.id===fm.id?fm:s})});else p.setSuppliers(function(prev){return prev.concat([Object.assign({},fm,{id:uid()})])});setM(null)}
  function tg(field,val){setF(function(prev){var o=Object.assign({},prev);var arr=o[field]||[];o[field]=arr.indexOf(val)>=0?arr.filter(function(x){return x!==val}):arr.concat([val]);return o})}
  function fs(k,v){setF(function(prev){var o=Object.assign({},prev);o[k]=v;return o})}

  return React.createElement("div",{className:"fi"},
    React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}},
      React.createElement("h2",{style:{fontSize:18,fontWeight:700}},"Proveedores"),
      React.createElement(Btn,{v:"primary",onClick:nw},React.createElement(Ic,{n:"plus",s:14})," Nuevo")
    ),
    React.createElement("div",{style:{border:"1px solid #eee",borderRadius:10,overflow:"hidden"}},
      React.createElement("table",null,
        React.createElement("thead",null,React.createElement("tr",null,["Proveedor","Contacto","Teléfono","Categorías","Pedido","Entrega"].map(function(h){return React.createElement("th",{key:h},h)}))),
        React.createElement("tbody",null,cs.map(function(s){
          return React.createElement("tr",{key:s.id,style:{cursor:"pointer"},onClick:function(){ed(s)}},
            React.createElement("td",{style:{fontWeight:500}},s.nm),
            React.createElement("td",{style:{color:"#888"}},s.ct),
            React.createElement("td",{className:"mn",style:{color:"#888"}},s.ph),
            React.createElement("td",null,(s.cats||[]).map(function(c){return React.createElement(Badge,{key:c},c)})),
            React.createElement("td",{style:{fontSize:11,color:"#888"}},(s.od||[]).join(", ")),
            React.createElement("td",{style:{fontSize:11,color:"#888"}},(s.dd||[]).join(", "))
          );
        }))
      )
    ),
    modal==="f"&&React.createElement(Modal,{title:fm.id?"Editar proveedor":"Nuevo proveedor",onClose:function(){setM(null)}},
      React.createElement(Field,{lb:"Nombre"},React.createElement("input",{value:fm.nm||"",onChange:function(e){fs("nm",e.target.value)},autoFocus:true})),
      React.createElement(Row2,null,
        React.createElement(Field,{lb:"Contacto"},React.createElement("input",{value:fm.ct||"",onChange:function(e){fs("ct",e.target.value)}})),
        React.createElement(Field,{lb:"Teléfono"},React.createElement("input",{value:fm.ph||"",onChange:function(e){fs("ph",e.target.value)}}))
      ),
      React.createElement(Field,{lb:"Dirección"},React.createElement("input",{value:fm.ad||"",onChange:function(e){fs("ad",e.target.value)}})),
      React.createElement(Field,{lb:"Categorías"},React.createElement("div",{style:{display:"flex",gap:4,flexWrap:"wrap"}},SC.map(function(c){return React.createElement("button",{key:c,className:"pill"+((fm.cats||[]).indexOf(c)>=0?" on":""),onClick:function(){tg("cats",c)}},c)}))),
      React.createElement(Field,{lb:"Días de pedido"},React.createElement("div",{style:{display:"flex",gap:4}},DF.map(function(d,i){return React.createElement("button",{key:d,className:"pill"+((fm.od||[]).indexOf(d)>=0?" on":""),onClick:function(){tg("od",d)},style:{minWidth:36}},DW[i])}))),
      React.createElement(Field,{lb:"Días de entrega"},React.createElement("div",{style:{display:"flex",gap:4}},DF.map(function(d,i){return React.createElement("button",{key:d,className:"pill"+((fm.dd||[]).indexOf(d)>=0?" on":""),onClick:function(){tg("dd",d)},style:{minWidth:36}},DW[i])}))),
      React.createElement(Field,{lb:"Notas"},React.createElement("textarea",{value:fm.nt||"",onChange:function(e){fs("nt",e.target.value)},rows:2})),
      React.createElement("div",{style:{display:"flex",justifyContent:"space-between",paddingTop:14,borderTop:"1px solid #f0f0f0"}},
        fm.id&&React.createElement(Btn,{v:"danger",sm:true,onClick:function(){p.setSuppliers(function(prev){return prev.filter(function(x){return x.id!==fm.id})});setM(null)}},React.createElement(Ic,{n:"trash",s:13})," Eliminar"),
        React.createElement("div",{style:{display:"flex",gap:8,marginLeft:"auto"}},
          React.createElement(Btn,{onClick:function(){setM(null)}},"Cancelar"),
          React.createElement(Btn,{v:"primary",onClick:sv},"Guardar")
        )
      )
    )
  );
}

// ════════════════════════════════════════════════════════════════════════════
// CONTEO STOCK
// ════════════════════════════════════════════════════════════════════════════
function StockCount(p){
  var cp=p.products.filter(function(x){return x.co===p.co});
  var v=useState({});var vals=v[0];var setVals=v[1];
  var w=useState("");var who=w[0];var setWho=w[1];
  var s=useState(false);var saved=s[0];var setSaved=s[1];

  function saveAll(){
    var entries=Object.entries(vals).filter(function(e){return e[1]!==""}).map(function(e){return{id:uid(),pi:e[0],q:parseFloat(e[1])||0,dt:new Date().toISOString().slice(0,10)}});
    if(entries.length)p.setStock(function(prev){return prev.concat(entries)});
    setVals({});setSaved(true);setTimeout(function(){setSaved(false)},2000);
  }

  return React.createElement("div",{className:"fi"},
    React.createElement("h2",{style:{fontSize:18,fontWeight:700,marginBottom:14}},"Conteo de stock"),
    React.createElement("div",{style:{display:"flex",gap:8,alignItems:"center",marginBottom:16}},
      React.createElement("span",{style:{fontSize:12,color:"#888"}},"Registrado por:"),
      React.createElement("input",{value:who,onChange:function(e){setWho(e.target.value)},placeholder:"Nombre",style:{width:160}}),
      React.createElement(Btn,{v:"primary",onClick:saveAll},React.createElement(Ic,{n:"check",s:14})," Guardar conteo"),
      saved&&React.createElement("span",{style:{fontSize:12,color:"#16a34a",fontWeight:500,display:"flex",alignItems:"center",gap:4}},React.createElement(Ic,{n:"check",s:14,c:"#16a34a"}),"Guardado")
    ),
    React.createElement("div",{style:{border:"1px solid #eee",borderRadius:10,overflow:"hidden"}},
      React.createElement("table",null,
        React.createElement("thead",null,React.createElement("tr",null,["","Producto","Stock anterior","Mín. semanal","Stock actual",""].map(function(h){return React.createElement("th",{key:h},h)}))),
        React.createElement("tbody",null,cp.map(function(x){
          var sk=gS(p.stock,x.id);var st=sk===null?"none":sk<=x.cm?"crit":sk<x.wm?"low":"ok";
          var stc={crit:"#dc2626",low:"#f59e0b",ok:"#16a34a",none:"#ddd"}[st];
          return React.createElement("tr",{key:x.id},
            React.createElement("td",{style:{width:12}},React.createElement(Dot,{c:stc})),
            React.createElement("td",{style:{fontWeight:500}},x.nm),
            React.createElement("td",{className:"mn",style:{color:stc}},sk!==null?(sk+" "+x.u):"—"),
            React.createElement("td",{className:"mn"},x.wm," ",x.u),
            React.createElement("td",null,React.createElement("input",{type:"number",step:".1",value:vals[x.id]!==undefined?vals[x.id]:"",onChange:function(e){setVals(function(prev){var o=Object.assign({},prev);o[x.id]=e.target.value;return o})},placeholder:sk!==null?String(sk):"0",style:{width:80,textAlign:"center",fontFamily:"monospace"}})),
            React.createElement("td",{className:"mn",style:{color:"#888"}},x.u)
          );
        }))
      )
    )
  );
}

// ════════════════════════════════════════════════════════════════════════════
// HISTORIAL DE COMPRAS
// ════════════════════════════════════════════════════════════════════════════
function Historial(p){
  var orders=p.orders.filter(function(o){return o.co===p.co}).sort(function(a,b){return b.dt.localeCompare(a.dt)});
  var totalGasto=orders.filter(function(o){return o.st==="completado"}).reduce(function(s,o){return s+o.items.reduce(function(ss,it){return ss+it.q*it.up},0)},0);

  return React.createElement("div",{className:"fi"},
    React.createElement("h2",{style:{fontSize:18,fontWeight:700,marginBottom:14}},"Historial de compras"),
    orders.length===0?React.createElement(Empty,{sub:"Cuando confirmes pedidos desde el Dashboard, aparecerán aquí."},"Sin pedidos registrados"):null,
    totalGasto>0&&React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:1,background:"#eee",borderRadius:10,overflow:"hidden",marginBottom:20}},
      React.createElement(KPI,{v:fc(totalGasto),l:"Total gastado (completados)",c:"var(--ac)",mono:true}),
      React.createElement(KPI,{v:orders.length,l:"Pedidos totales",big:true}),
      React.createElement(KPI,{v:orders.filter(function(o){return o.st==="completado"}).length,l:"Completados",big:true})
    ),
    orders.length>0&&React.createElement("div",{style:{border:"1px solid #eee",borderRadius:10,overflow:"hidden"}},
      React.createElement("table",null,
        React.createElement("thead",null,React.createElement("tr",null,["Pedido","Proveedor","Fecha","Productos","Total","Estado",""].map(function(h){return React.createElement("th",{key:h},h)}))),
        React.createElement("tbody",null,orders.map(function(o){
          var sup=p.suppliers.find(function(s){return s.id===o.si});
          var total=o.items.reduce(function(s,it){return s+it.q*it.up},0);
          var stColors={borrador:"#888",enviado:"#d97706",completado:"#16a34a"};
          return React.createElement("tr",{key:o.id},
            React.createElement("td",{style:{fontWeight:500}},o.nm||"Pedido"),
            React.createElement("td",{style:{color:"#888"}},sup?sup.nm:"—"),
            React.createElement("td",{className:"mn",style:{color:"#888"}},fd(o.dt)),
            React.createElement("td",{className:"mn"},o.items.length),
            React.createElement("td",{className:"mn",style:{fontWeight:600,color:"var(--ac)"}},fc(total)),
            React.createElement("td",null,React.createElement(Badge,{bg:(stColors[o.st]||"#888")+"18",c:stColors[o.st]||"#888"},o.st)),
            React.createElement("td",null,
              React.createElement("div",{style:{display:"flex",gap:4}},
                o.st==="borrador"&&React.createElement(Btn,{sm:true,onClick:function(){p.setOrders(function(prev){return prev.map(function(x){return x.id===o.id?Object.assign({},x,{st:"enviado"}):x})})}},"Enviado"),
                o.st==="enviado"&&React.createElement(Btn,{sm:true,onClick:function(){p.setOrders(function(prev){return prev.map(function(x){return x.id===o.id?Object.assign({},x,{st:"completado"}):x})})}},"Completado"),
                React.createElement("button",{onClick:function(){p.setOrders(function(prev){return prev.filter(function(x){return x.id!==o.id})})},style:{background:"none",color:"#ddd",display:"flex"}},React.createElement(Ic,{n:"trash",s:14}))
              )
            )
          );
        }))
      )
    )
  );
}

// ════════════════════════════════════════════════════════════════════════════
// APP SHELL
// ════════════════════════════════════════════════════════════════════════════
var NAV=[
  {g:"Principal",items:[{id:"dash",l:"Qué comprar",ic:"home"},{id:"datos",l:"Datos",ic:"upload"}]},
  {g:"Producción",items:[{id:"recetas",l:"Recetas",ic:"book"},{id:"insumos",l:"Insumos",ic:"box"},{id:"stock",l:"Conteo stock",ic:"clip"}]},
  {g:"Compras",items:[{id:"proveedores",l:"Proveedores",ic:"truck"},{id:"historial",l:"Historial compras",ic:"layers"}]},
];

export default function App(){
  var co=useState("mf");var coV=co[0];var setCo=co[1];
  var tab=useState("dash");var tabV=tab[0];var setTab=tab[1];
  var pr=uLS("s7p",REAL_PRODUCTS);var products=pr[0];var setPr=pr[1];
  var sp=uLS("s7s",XS);var suppliers=sp[0];var setSp=sp[1];
  var sk=uLS("s7sk",XST);var stock=sk[0];var setSk=sk[1];
  var rc=uLS("s7rc",REAL_RECIPES);var recipes=rc[0];var setRc=rc[1];
  var sl=uLS("s7sl",REAL_SALES);var sales=sl[0];var setSl=sl[1];
  var iv=uLS("s7iv",[]);var invs=iv[0];var setIv=iv[1];
  var or=uLS("s7or",[]);var orders=or[0];var setOr=or[1];
  var cc=uLS("s7cc",REAL_CATS);var ccats=cc[0];var setCc=cc[1];

  var pal=CO[coV];var cats=ccats[coV]||[];
  function addCat(v){setCc(function(prev){var o=Object.assign({},prev);var a=(o[coV]||[]).slice();if(a.indexOf(v)<0)a.push(v);o[coV]=a;return o})}
  var alertCount=products.filter(function(x){if(x.co!==coV)return false;var s=gS(stock,x.id);return s!==null&&s<=x.cm}).length;

  var sh={co:coV,products:products,setProducts:setPr,suppliers:suppliers,setSuppliers:setSp,stock:stock,setStock:setSk,recipes:recipes,setRecipes:setRc,sales:sales,setSales:setSl,invs:invs,setInvs:setIv,orders:orders,setOrders:setOr,pal:pal,cats:cats,addCat:addCat,events:[]};

  return React.createElement(React.Fragment,null,
    STY,
    React.createElement("style",null,":root{--ac:"+pal.ac+"}"),
    React.createElement("div",{style:{display:"flex",minHeight:"100vh"}},

      // ── SIDEBAR ──
      React.createElement("aside",{style:{width:230,background:"#18181b",display:"flex",flexDirection:"column",position:"sticky",top:0,height:"100vh",flexShrink:0,overflow:"auto"}},
        React.createElement("div",{style:{padding:"20px 18px 16px",borderBottom:"1px solid #2a2a2e"}},
          React.createElement("div",{style:{fontWeight:800,fontSize:17,color:"#fff",letterSpacing:-.5,marginBottom:14}},"stStock"),
          React.createElement("div",{style:{display:"flex",gap:3,background:"#27272a",borderRadius:8,padding:3}},
            Object.keys(CO).map(function(k){return React.createElement("button",{key:k,onClick:function(){setCo(k);setTab("dash")},style:{flex:1,padding:"7px",borderRadius:6,fontSize:12,fontWeight:600,background:coV===k?CO[k].ac:"transparent",color:coV===k?"#fff":"#71717a",border:"none"}},CO[k].nm)})
          )
        ),
        React.createElement("nav",{style:{flex:1,padding:"10px 10px"}},
          NAV.map(function(group){
            return React.createElement("div",{key:group.g,style:{marginBottom:16}},
              React.createElement("div",{style:{fontSize:10,fontWeight:600,color:"#52525b",padding:"6px 10px",letterSpacing:.8,textTransform:"uppercase"}},group.g),
              group.items.map(function(item){
                var active=tabV===item.id;
                return React.createElement("button",{key:item.id,onClick:function(){setTab(item.id)},style:{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"8px 10px",borderRadius:8,border:"none",fontWeight:active?600:400,background:active?"#27272a":"transparent",color:active?"#fff":"#a1a1aa",textAlign:"left",marginBottom:2,transition:"all .1s"}},
                  React.createElement(Ic,{n:item.ic,s:15,c:active?"#fff":"#71717a",w:1.8}),
                  React.createElement("span",{style:{flex:1}},item.l),
                  item.id==="dash"&&alertCount>0&&React.createElement("span",{style:{background:"#dc2626",color:"#fff",fontSize:9,fontWeight:700,padding:"2px 6px",borderRadius:8,lineHeight:1.2}},alertCount)
                );
              })
            );
          })
        ),
        React.createElement("div",{style:{padding:"14px 18px",borderTop:"1px solid #2a2a2e",fontSize:10,color:"#3f3f46",fontFamily:"monospace"}},new Date().toLocaleDateString("es-CL",{day:"2-digit",month:"2-digit",year:"numeric"}))
      ),

      // ── MAIN ──
      React.createElement("main",{style:{flex:1,minHeight:"100vh",overflow:"auto",background:"#fff"}},
        React.createElement("div",{style:{maxWidth:980,margin:"0 auto",padding:"28px 28px"}},
          tabV==="dash"&&React.createElement(Dashboard,sh),
          tabV==="datos"&&React.createElement(Datos,sh),
          tabV==="recetas"&&React.createElement(Recetas,sh),
          tabV==="insumos"&&React.createElement(Insumos,sh),
          tabV==="stock"&&React.createElement(StockCount,sh),
          tabV==="proveedores"&&React.createElement(Proveedores,sh),
          tabV==="historial"&&React.createElement(Historial,sh)
        )
      )
    )
  );
}
