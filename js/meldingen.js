el('alerts').innerHTML = alerts.map(function(a){
  return '<li class="bg-panel border border-line rounded-lg p-4 flex flex-wrap items-center justify-between gap-3 '+(a.lvl==='kritiek'?'border-l-4 border-l-red-600':'border-l-4 border-l-amber-500')+'"><div class="min-w-0"><p class="font-semibold">'+a.t+'</p><p class="text-sm text-muted">'+a.d+'</p></div><button type="button" class="rounded-md border border-line px-3 py-2 text-sm font-medium hover:bg-ground" data-a="'+a.a+'">'+a.a+'</button></li>';
}).join('');
el('alerts').addEventListener('click', function(e){
  var b = e.target.closest('button[data-a]'); if(!b) return;
  toast(b.getAttribute('data-a')+' is verstuurd.', 'ok');
});
