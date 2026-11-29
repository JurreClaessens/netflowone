function renderFw(){
  var n = outdated.filter(Boolean).length;
  el('fwsum').textContent = n ? n+' van '+devices.length+' apparaten hebben een update nodig' : 'Alle apparaten zijn up-to-date';
  el('fwall').disabled = !n; el('fwall').classList.toggle('opacity-50', !n);
  el('fwrows').innerHTML = devices.map(function(d,i){
    var v = fwVer[d.b];
    return '<tr><td class="px-4 py-3 font-medium">'+d.n+'</td><td class="px-4 py-3">'+d.b+'</td><td class="px-4 py-3 font-mono text-xs">'+(outdated[i]?v[0]:v[1])+'</td><td class="px-4 py-3 font-mono text-xs">'+v[1]+'</td><td class="px-4 py-3">'+
      (outdated[i]?'<span class="inline-flex rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5 text-xs font-medium">Update beschikbaar</span>':'<span class="inline-flex rounded-full bg-green-100 text-green-900 px-2.5 py-0.5 text-xs font-medium">Up-to-date</span>')+'</td></tr>';
  }).join('');
}
el('fwall').addEventListener('click', function(){
  var b = el('fwall'), n = outdated.filter(Boolean).length;
  b.disabled = true; b.textContent = 'Bezig met bijwerken...';
  setTimeout(function(){
    outdated = outdated.map(function(){ return false; }); saveFw(true);
    b.textContent = 'Update alle verouderde apparaten';
    renderFw(); toast(n+' apparaten zijn bijgewerkt.', 'ok');
  }, 1500);
});
renderFw();
