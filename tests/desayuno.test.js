const test = require('node:test');
const assert = require('node:assert/strict');
const breakfast = require('../desayuno');

test('el viernes y su lista comparten las cantidades de la pauta semanal', () => {
  const friday = breakfast.week.find(d=>d.wd==='Viernes');
  assert.equal(breakfast.week.length,7);
  assert.deepEqual(breakfast.friday.items,[...friday.items,...breakfast.bread]);
  assert.deepEqual(friday.items.map(i=>parseInt(i)),[37,18,15,1]);
  assert.match(friday.items[3],/mesa auxiliar/);
  assert.match(breakfast.bread[1],/2 en la media mesa \(6 en total\)/);
  const prep=breakfast.tasks.map(t=>t.text);
  for(const item of friday.items) assert.ok(prep.includes(item));
  assert.ok(prep.includes(breakfast.bread.join(' ')));
});

test('actualiza solo filas antiguas, conserva cambios de administración y marcas de preparación', () => {
  const state={brkMenu:{base:'Base personalizada',items:['20 yogur (divididos en 2 mesas y media)','Fruta de temporada']},
    brkTasks:[{id:'b2',text:'20 yogur (2½ mesas)',done:true},{id:'b5',text:'Pan especial',done:true},{id:'otra',text:'Traer bandejas',done:false}]};
  breakfast.migrate(state);
  assert.equal(state.brkMenu.base,'Base personalizada');
  assert.match(state.brkMenu.items[0],/^18 yogures/);
  assert.equal(state.brkMenu.items[1],'Fruta de temporada');
  assert.deepEqual(state.brkTasks.map(t=>[t.id,t.done]),[['b2',true],['b5',true],['otra',false]]);
  assert.equal(state.brkTasks[0].text,state.brkMenu.items[0]);
  assert.equal(state.brkTasks[1].text,'Pan especial');
  const result=structuredClone(state);
  breakfast.migrate(state);
  assert.deepEqual(state,result);
});

test('una instalación nueva ya tiene el programa completo y el pan de versiones antiguas se corrige', () => {
  const fresh={brkMenu:structuredClone(breakfast.friday),brkTasks:structuredClone(breakfast.tasks)};
  breakfast.migrate(fresh);
  assert.deepEqual(fresh.brkMenu,breakfast.friday);
  const old={brkMenu:{items:['En media mesa: 6 pan integral + 1 pan blanco']},brkTasks:[{id:'b5',text:'Pan: 12 integral por mesa entera + 2 pan blanco'}]};
  breakfast.migrate(old);
  assert.match(old.brkMenu.items[0],/2 unidades de pan blanco/);
  assert.equal(old.brkTasks[0].text,breakfast.bread.join(' '));
});
