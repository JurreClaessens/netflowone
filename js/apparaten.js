var active = 'Alle';
function renderChips(){
  el('chips').innerHTML = ['Alle'].concat(brands).map(function(b){
    return '<button type="button" class="chip rounded-full border border-line bg-panel px-3 py-1.5 text-sm" aria-pressed="'+(b===active)+'" data-b="'+b+'">'+b+'</button>';
  }).join('');
}
function renderRows(){
  var q = el('zoek').value.toLowerCase();
  var list = devices.filter(function(d){
    return (active==='Alle'||d.b===active) && (d.n.toLowerCase().indexOf(q)>-1 || d.ip.indexOf(q)>-1 || d.l.toLowerCase().indexOf(q)>-1);
  });
  el('rows').innerHTML = list.map(function(d){
    return '<tr><td class="px-4 py-3"><button type="button" data-i="'+devices.indexOf(d)+'" class="font-medium text-accent underline underline-offset-2 text-left">'+d.n+'</button></td><td class="px-4 py-3">'+d.b+'</td><td class="px-4 py-3">'+d.t+'</td><td class="px-4 py-3">'+d.l+'</td><td class="px-4 py-3 font-mono text-xs">'+d.ip+'</td><td class="px-4 py-3">'+status(d.s)+'</td></tr>';
  }).join('') || '<tr><td colspan="6" class="px-4 py-6 text-muted">Geen apparaten gevonden. Probeer een andere zoekterm of een ander merk.</td></tr>';
  el('count').textContent = list.length+' van '+devices.length+' apparaten';
}
el('chips').addEventListener('click', function(e){
  var b = e.target.closest('button'); if(!b) return;
  active = b.getAttribute('data-b'); renderChips(); renderRows();
});
el('zoek').addEventListener('input', renderRows);
el('rows').addEventListener('click', function(e){ var b = e.target.closest('button[data-i]'); if(b) openDevice(+b.getAttribute('data-i')); });
var qs = new URLSearchParams(location.search).get('q');
if(qs){ el('zoek').value = qs; el('gsearch').value = qs; }
renderChips(); renderRows();
