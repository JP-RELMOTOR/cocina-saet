/* Programa semanal de la Residencia SAET para 26 personas. */
const CocinaDesayuno = (() => {
  const source = 'https://sites.google.com/view/residencia-saet/cocina/desayuno/men%C3%BA-desayuno?authuser=0';
  const base = 'Mantequilla, mermelada, café de grano, té, agua caliente y granola.';
  const eggs = '37 huevos revueltos, repartidos entre las dos mesas enteras y la media mesa.';
  const yogurt = '18 yogures, repartidos entre las dos mesas enteras y la media mesa.';
  const fruit = '15 frutas enteras, repartidas entre las dos mesas enteras y la media mesa.';
  const milk = '1 caja de leche líquida en la mesa auxiliar.';
  const brownBread = 'Pan integral · 12 rebanadas por mesa entera y 6 en la media mesa (30 en total).';
  const whiteBread = 'Pan blanco · 2 unidades por mesa entera y 2 en la media mesa (6 en total).';
  const ham = 'Jamón · 12 láminas por mesa entera y 6 en la media mesa.';
  const avocado = '10 paltas en total (½ por persona, según la pauta).';
  const extras = [
    ['Lunes', [eggs]],
    ['Martes', ['Quesillo · 2 por mesa entera y 1 en la media mesa.', 'Salame · 18 láminas por mesa entera y 10 en la media mesa.']],
    ['Miércoles', [eggs]],
    ['Jueves', [ham, avocado]],
    ['Viernes', [eggs]],
    ['Sábado', ['32 medialunas clásicas en total (1½ por persona, según la pauta).', avocado]],
    ['Domingo', ['Queso · 12 láminas por mesa entera y 6 en la media mesa.', ham]],
  ];
  const bread = [brownBread, whiteBread];
  const week = extras.map(([wd,items]) => ({wd,items:[...items,yogurt,fruit,milk]}));
  const friday = {base,items:[...week.find(d=>d.wd==='Viernes').items,...bread]};
  const tasks = [
    {id:'b1',text:eggs}, {id:'b2',text:yogurt}, {id:'b3',text:milk}, {id:'b4',text:fruit},
    {id:'b5',text:brownBread+' '+whiteBread},
    {id:'b6',text:'☕ Dejar cafetera lista (250 g café, máx. 40 tazas, junto a la amasadora)'},
    {id:'b7',text:'🥐 Dejar insumos del desayuno en bandejas exclusivas en el refrigerador'},
  ].map(t=>({...t,done:false}));

  // Los menús y las tareas del viernes son editables. Solo sustituimos las
  // frases de la pauta anterior, conservando las filas personalizadas y sus IDs.
  function migrate(state){
    const menu = state.brkMenu;
    if(menu){
      if(menu.base==='Mantequilla, Mermelada, Agua caliente, Café de grano, Té, Avena, Cereal.') menu.base=base;
      const items = new Map([
        ['48 huevos revueltos (divididos en 2 mesas y media)',eggs],
        ['20 yogur (divididos en 2 mesas y media)',yogurt],
        ['1 leche líquida (dividida en 3 jarritas, una por mesa)',milk],
        ['20 frutas (divididas en 2 mesas y media)',fruit],
        ['12 rebanadas de pan integral por mesa entera',brownBread],
        ['2 unidades de pan blanco por mesa entera',whiteBread],
        ['En media mesa: 6 pan integral + 1 pan blanco','Media mesa · 6 rebanadas de pan integral y 2 unidades de pan blanco.'],
        ['🍞 30 rebanadas de pan integral (2½ mesas)',brownBread],
        ['🍞 5 unidades de pan blanco (2½ mesas)',whiteBread],
      ]);
      if(Array.isArray(menu.items)) menu.items=menu.items.map(item=>items.get(item)||item);
    }
    const oldTasks = {
      b1:'48 huevos revueltos (2½ mesas)', b2:'20 yogur (2½ mesas)',
      b3:'1 leche líquida (3 jarritas, 1 por mesa)', b4:'20 frutas (2½ mesas)',
      b5:'Pan: 30 rebanadas integral + 5 pan blanco (2½ mesas)',
    };
    for(const t of state.brkTasks||[]){
      const firstBreadTask=t.id==='b5' && t.text==='Pan: 12 integral por mesa entera + 2 pan blanco';
      if(firstBreadTask || (Object.hasOwn(oldTasks,t.id) && t.text===oldTasks[t.id])) t.text=tasks.find(row=>row.id===t.id).text;
    }
  }
  return {source,base,bread,week,friday,tasks,migrate};
})();
if(typeof module!=='undefined' && module.exports)module.exports=CocinaDesayuno;
