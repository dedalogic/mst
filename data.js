// stStock — Real MAFIA data from COSTOS_MAFIA and Reporte-Productos (Abril 2026)

// Insumos reales con precios de la maestra de costos
export var REAL_PRODUCTS = [
  // HARINAS Y BASES
  {id:"i1",co:"mf",nm:"Harina Fortaleza Plus",cat:"Masas",u:"kg",pu:"saco",pq:25,wm:50,cm:15,sp:"s4",pr:25000},
  {id:"i2",co:"mf",nm:"Harina Pizza San Cristóbal",cat:"Masas",u:"kg",pu:"saco",pq:25,wm:25,cm:8,sp:"s4",pr:25000},
  // LÍQUIDOS
  {id:"i3",co:"mf",nm:"Aceite",cat:"Líquidos",u:"ml",pu:"",pq:0,wm:5000,cm:1500,sp:"s1",pr:2100},
  {id:"i4",co:"mf",nm:"Vino Tinto",cat:"Líquidos",u:"ml",pu:"",pq:0,wm:2000,cm:500,sp:"s1",pr:2500},
  {id:"i5",co:"mf",nm:"Salsa de Soya",cat:"Salsas",u:"ml",pu:"",pq:0,wm:3000,cm:1000,sp:"s1",pr:6400},
  {id:"i6",co:"mf",nm:"Crema",cat:"Lácteos",u:"ml",pu:"",pq:0,wm:2000,cm:500,sp:"s2",pr:4500},
  {id:"i7",co:"mf",nm:"Leche",cat:"Lácteos",u:"ml",pu:"",pq:0,wm:4000,cm:1000,sp:"s2",pr:1250},
  // FERMENTOS Y SECOS
  {id:"i8",co:"mf",nm:"Hielo",cat:"Otros",u:"kg",pu:"bolsa",pq:30,wm:30,cm:10,sp:"s1",pr:19662},
  {id:"i9",co:"mf",nm:"Levadura",cat:"Masas",u:"g",pu:"",pq:0,wm:500,cm:100,sp:"s1",pr:4990},
  {id:"i10",co:"mf",nm:"Sal",cat:"Condimentos",u:"kg",pu:"",pq:0,wm:3,cm:1,sp:"s1",pr:520},
  {id:"i11",co:"mf",nm:"Azúcar Blanca",cat:"Condimentos",u:"kg",pu:"",pq:0,wm:2,cm:0.5,sp:"s1",pr:900},
  // LÁCTEOS Y GRASAS
  {id:"i12",co:"mf",nm:"Mantequilla",cat:"Lácteos",u:"g",pu:"pan",pq:250,wm:3000,cm:750,sp:"s2",pr:2700},
  {id:"i13",co:"mf",nm:"Margarina",cat:"Lácteos",u:"g",pu:"pan",pq:250,wm:3000,cm:750,sp:"s2",pr:1450},
  {id:"i14",co:"mf",nm:"Queso Mozzarella",cat:"Lácteos",u:"kg",pu:"barra",pq:1,wm:20,cm:6,sp:"s2",pr:6450},
  {id:"i15",co:"mf",nm:"Queso Pizza Blend",cat:"Lácteos",u:"kg",pu:"barra",pq:1,wm:5,cm:2,sp:"s2",pr:6300},
  {id:"i16",co:"mf",nm:"Queso Parmesano",cat:"Lácteos",u:"g",pu:"",pq:0,wm:600,cm:200,sp:"s2",pr:5390},
  {id:"i17",co:"mf",nm:"Fior di Latte",cat:"Lácteos",u:"g",pu:"",pq:0,wm:500,cm:125,sp:"s2",pr:2000},
  {id:"i18",co:"mf",nm:"Queso Cheddar",cat:"Lácteos",u:"kg",pu:"barra",pq:2.27,wm:3,cm:1,sp:"s2",pr:18909},
  // PROTEÍNAS
  {id:"i19",co:"mf",nm:"Pepperoni",cat:"Carnes",u:"kg",pu:"",pq:0,wm:10,cm:3,sp:"s1",pr:10165},
  {id:"i20",co:"mf",nm:"Jamón",cat:"Carnes",u:"g",pu:"",pq:0,wm:2000,cm:400,sp:"s1",pr:2000},
  {id:"i21",co:"mf",nm:"Tocino",cat:"Carnes",u:"kg",pu:"caja",pq:6.8,wm:7,cm:2,sp:"s1",pr:63000},
  {id:"i22",co:"mf",nm:"Pollo BBQ",cat:"Carnes",u:"kg",pu:"",pq:0,wm:5,cm:1.5,sp:"s1",pr:5600},
  {id:"i23",co:"mf",nm:"Sobrecostilla",cat:"Carnes",u:"kg",pu:"",pq:0,wm:14,cm:5,sp:"s3",pr:8065},
  {id:"i24",co:"mf",nm:"Carne Mechada",cat:"Carnes",u:"kg",pu:"",pq:0,wm:3,cm:1,sp:"s1",pr:2600},
  // SALSAS (pre-producidas, precio = costo tanda)
  {id:"i25",co:"mf",nm:"Salsa NY",cat:"Salsas",u:"kg",pu:"",pq:0,wm:23,cm:8,sp:"",pr:1968},
  {id:"i26",co:"mf",nm:"Salsa BBQ",cat:"Salsas",u:"kg",pu:"",pq:0,wm:3,cm:1,sp:"s1",pr:2200},
  {id:"i27",co:"mf",nm:"Garlic",cat:"Salsas",u:"kg",pu:"",pq:0,wm:8.5,cm:3,sp:"",pr:7612},
  {id:"i28",co:"mf",nm:"Concentrado de Tomate",cat:"Salsas",u:"kg",pu:"",pq:0,wm:5,cm:1.5,sp:"s1",pr:7750},
  {id:"i29",co:"mf",nm:"Tomate Pelado",cat:"Salsas",u:"kg",pu:"",pq:0,wm:15,cm:5,sp:"s1",pr:6050},
  // VEGETALES Y ESPECIAS
  {id:"i30",co:"mf",nm:"Ajo pelado",cat:"Verduras",u:"kg",pu:"",pq:0,wm:2,cm:0.5,sp:"s1",pr:8000},
  {id:"i31",co:"mf",nm:"Cebolla blanca",cat:"Verduras",u:"kg",pu:"",pq:0,wm:5,cm:2,sp:"s1",pr:1000},
  {id:"i32",co:"mf",nm:"Cebolla Morada",cat:"Verduras",u:"kg",pu:"",pq:0,wm:2,cm:0.5,sp:"s1",pr:1200},
  {id:"i33",co:"mf",nm:"Orégano Molido",cat:"Condimentos",u:"kg",pu:"",pq:0,wm:1,cm:0.2,sp:"s1",pr:7000},
  {id:"i34",co:"mf",nm:"Albahaca",cat:"Verduras",u:"g",pu:"",pq:0,wm:200,cm:50,sp:"s1",pr:1400},
  {id:"i35",co:"mf",nm:"Tomate",cat:"Verduras",u:"kg",pu:"",pq:0,wm:5,cm:1.5,sp:"s1",pr:1100},
  {id:"i36",co:"mf",nm:"Cebolla Crispy",cat:"Condimentos",u:"g",pu:"",pq:0,wm:500,cm:100,sp:"s1",pr:900},
  // PACKAGING
  {id:"i37",co:"mf",nm:"Papel Antigrasa",cat:"Descartables",u:"unid",pu:"",pq:0,wm:500,cm:100,sp:"s1",pr:17,pesoU:0},
  {id:"i38",co:"mf",nm:"Plato Desechable",cat:"Descartables",u:"unid",pu:"pack",pq:100,wm:500,cm:100,sp:"s1",pr:6400,pesoU:0},
  {id:"i39",co:"mf",nm:"Caja Pizza 40 cm",cat:"Descartables",u:"unid",pu:"pack",pq:50,wm:100,cm:30,sp:"s1",pr:22500},
  {id:"i40",co:"mf",nm:"Family Box",cat:"Descartables",u:"unid",pu:"pack",pq:50,wm:50,cm:15,sp:"s1",pr:17500},
  {id:"i41",co:"mf",nm:"Servilleta",cat:"Descartables",u:"unid",pu:"pack",pq:500,wm:1000,cm:200,sp:"s1",pr:7500},
  {id:"i42",co:"mf",nm:"Vaso Bebida",cat:"Descartables",u:"unid",pu:"pack",pq:100,wm:400,cm:100,sp:"s1",pr:4500},
  // BEBIDAS
  {id:"i43",co:"mf",nm:"Coca Cola Original Lata",cat:"Bebidas",u:"unid",pu:"caja",pq:24,wm:100,cm:24,sp:"s1",pr:12456,pesoU:220},
  {id:"i44",co:"mf",nm:"Coca Cola Zero Botella",cat:"Bebidas",u:"unid",pu:"pack",pq:6,wm:24,cm:6,sp:"s1",pr:7800,pesoU:1500},
  {id:"i45",co:"mf",nm:"Agua Con Gas",cat:"Bebidas",u:"unid",pu:"pack",pq:12,wm:30,cm:6,sp:"s1",pr:12960,pesoU:500},
];

// Recetas reales de MAFIA — gramajes exactos del Excel de costos
// Nota: "Masa NY" ya es un producto (i1 harina), pero para simplificar
// usamos el costo de masa como ingrediente directo (625g masa = harina+agua+etc)
export var REAL_RECIPES = [
  {id:"r1",co:"mf",nm:"FAMILIAR TONNY PEPPERONI",cat:"Pizza Familiar",yi:1,yu:"unid",ig:[
    {pi:"i1",q:625},{pi:"i14",q:250},{pi:"i19",q:110},{pi:"i25",q:200}
  ]},
  {id:"r2",co:"mf",nm:"FAMILIAR IL TRADITTORE",cat:"Pizza Familiar",yi:1,yu:"unid",ig:[
    {pi:"i1",q:625},{pi:"i14",q:250},{pi:"i22",q:150},{pi:"i26",q:125},{pi:"i21",q:75},{pi:"i32",q:55}
  ]},
  {id:"r3",co:"mf",nm:"FAMILIAR DON QUESONE",cat:"Pizza Familiar",yi:1,yu:"unid",ig:[
    {pi:"i1",q:625},{pi:"i14",q:250},{pi:"i17",q:78},{pi:"i16",q:25},{pi:"i18",q:60}
  ]},
  {id:"r4",co:"mf",nm:"FAMILIAR THE GOOD MEAT",cat:"Pizza Familiar",yi:1,yu:"unid",ig:[
    {pi:"i1",q:625},{pi:"i14",q:250},{pi:"i21",q:75},{pi:"i24",q:125},{pi:"i36",q:15},{pi:"i25",q:200}
  ]},
  {id:"r5",co:"mf",nm:"FAMILIAR NAPOLITANA",cat:"Pizza Familiar",yi:1,yu:"unid",ig:[
    {pi:"i1",q:625},{pi:"i14",q:250},{pi:"i20",q:100},{pi:"i35",q:125},{pi:"i25",q:200}
  ]},
  {id:"r6",co:"mf",nm:"MARGARITA SLICE",cat:"Slice",yi:8,yu:"unid",ig:[
    {pi:"i1",q:1250},{pi:"i14",q:400},{pi:"i17",q:125},{pi:"i34",q:2},{pi:"i25",q:400}
  ]},
  {id:"r7",co:"mf",nm:"TONY PEPPERONI SLICE",cat:"Slice",yi:8,yu:"unid",ig:[
    {pi:"i1",q:1250},{pi:"i14",q:450},{pi:"i19",q:220},{pi:"i25",q:400}
  ]},
  {id:"r8",co:"mf",nm:"IL TRADITTORE SLICE",cat:"Slice",yi:8,yu:"unid",ig:[
    {pi:"i1",q:1250},{pi:"i14",q:450},{pi:"i22",q:300},{pi:"i26",q:250},{pi:"i21",q:150},{pi:"i32",q:110}
  ]},
  {id:"r9",co:"mf",nm:"DON QUESONE SLICE",cat:"Slice",yi:8,yu:"unid",ig:[
    {pi:"i1",q:1250},{pi:"i14",q:450},{pi:"i17",q:125},{pi:"i16",q:50},{pi:"i18",q:120}
  ]},
  {id:"r10",co:"mf",nm:"THE GOOD MEAT SLICE",cat:"Slice",yi:8,yu:"unid",ig:[
    {pi:"i1",q:1250},{pi:"i14",q:450},{pi:"i21",q:150},{pi:"i24",q:250},{pi:"i36",q:30},{pi:"i25",q:400}
  ]},
  {id:"r11",co:"mf",nm:"NAPOLITAN SLICE",cat:"Slice",yi:8,yu:"unid",ig:[
    {pi:"i1",q:1250},{pi:"i14",q:450},{pi:"i20",q:200},{pi:"i35",q:250},{pi:"i25",q:400}
  ]},
  {id:"r12",co:"mf",nm:"Pisa el Palito",cat:"Entrada",yi:1,yu:"unid",ig:[
    {pi:"i1",q:180},{pi:"i27",q:40},{pi:"i16",q:10},{pi:"i26",q:25}
  ]},
  {id:"r13",co:"mf",nm:"SLICE + BEBIDA",cat:"Promo",yi:1,yu:"unid",ig:[
    // 1 slice (avg ~156g harina) + 1 bebida (no insumo directo de cocina para la bebida)
    {pi:"i1",q:156},{pi:"i14",q:56},{pi:"i19",q:27},{pi:"i25",q:50}
  ]},
];

// Ventas reales — 4 semanas de abril 2026 (del reporte Fudo)
export var REAL_SALES = [
  {id:"sv1",co:"mf",wk:"2026-04-06",total:677,items:[
    {nm:"SLICE + BEBIDA",q:397},{nm:"Pisa el Palito",q:32},{nm:"IL TRADITTORE SLICE",q:25},
    {nm:"TONY PEPPERONI SLICE",q:23},{nm:"THE GOOD MEAT SLICE",q:23},{nm:"FAMILIAR TONNY PEPPERONI",q:17},
    {nm:"MARGARITA SLICE",q:10},{nm:"NAPOLITAN SLICE",q:10},{nm:"FAMILIAR THE GOOD MEAT",q:10},
    {nm:"DON QUESONE SLICE",q:9},{nm:"FAMILIAR NAPOLITANA",q:5},{nm:"FAMILIAR IL TRADITTORE",q:5},
    {nm:"FAMILIAR DON QUESONE",q:3}
  ]},
  {id:"sv2",co:"mf",wk:"2026-04-13",total:738,items:[
    {nm:"SLICE + BEBIDA",q:416},{nm:"TONY PEPPERONI SLICE",q:32},{nm:"Pisa el Palito",q:29},
    {nm:"THE GOOD MEAT SLICE",q:21},{nm:"MARGARITA SLICE",q:19},{nm:"DON QUESONE SLICE",q:18},
    {nm:"IL TRADITTORE SLICE",q:18},{nm:"FAMILIAR TONNY PEPPERONI",q:15},{nm:"FAMILIAR THE GOOD MEAT",q:14},
    {nm:"FAMILIAR IL TRADITTORE",q:10},{nm:"NAPOLITAN SLICE",q:9},{nm:"FAMILIAR NAPOLITANA",q:6},
    {nm:"FAMILIAR DON QUESONE",q:5}
  ]},
  {id:"sv3",co:"mf",wk:"2026-04-20",total:563,items:[
    {nm:"SLICE + BEBIDA",q:329},{nm:"Pisa el Palito",q:27},{nm:"TONY PEPPERONI SLICE",q:24},
    {nm:"THE GOOD MEAT SLICE",q:15},{nm:"FAMILIAR TONNY PEPPERONI",q:13},{nm:"MARGARITA SLICE",q:11},
    {nm:"IL TRADITTORE SLICE",q:8},{nm:"FAMILIAR THE GOOD MEAT",q:7},{nm:"DON QUESONE SLICE",q:7},
    {nm:"FAMILIAR IL TRADITTORE",q:7},{nm:"NAPOLITAN SLICE",q:6},{nm:"FAMILIAR NAPOLITANA",q:4},
    {nm:"FAMILIAR DON QUESONE",q:2}
  ]},
  {id:"sv4",co:"mf",wk:"2026-04-27",total:271,items:[
    {nm:"SLICE + BEBIDA",q:175},{nm:"TONY PEPPERONI SLICE",q:8},{nm:"Pisa el Palito",q:8},
    {nm:"FAMILIAR IL TRADITTORE",q:7},{nm:"DON QUESONE SLICE",q:5},{nm:"FAMILIAR NAPOLITANA",q:5},
    {nm:"IL TRADITTORE SLICE",q:5},{nm:"MARGARITA SLICE",q:4},{nm:"FAMILIAR THE GOOD MEAT",q:4},
    {nm:"FAMILIAR TONNY PEPPERONI",q:3},{nm:"NAPOLITAN SLICE",q:3},{nm:"THE GOOD MEAT SLICE",q:2},
    {nm:"FAMILIAR DON QUESONE",q:1}
  ]},
];

// Categorías reales de MAFIA
export var REAL_CATS = {
  mf: ["Masas","Lácteos","Carnes","Salsas","Verduras","Condimentos","Bebidas","Descartables","Líquidos","Otros"],
  sf: ["Carnes","Verduras","Salsas","Pan","Bebidas","Descartables","Limpieza","Condimentos"]
};

// Categorías de recetas
export var REAL_RECIPE_CATS = {
  mf: ["Pizza Familiar","Slice","Entrada","Promo"],
  sf: ["Hamburguesa","Acompañamiento","Bebida"]
};
