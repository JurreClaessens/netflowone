(function(){
  var counts = {'UniFi':14,'TP-Link Omada':12,'MikroTik':8,'Cisco Meraki':9,'Zyxel':6};
  NB.extra.forEach(function(d){ counts[d.b] = (counts[d.b]||0) + 1; });
  var max = Math.max.apply(null, brands.map(function(b){ return counts[b]; }));
  el('brandbars').innerHTML = brands.map(function(b){
    return '<li><div class="flex justify-between mb-1"><span>'+b+'</span><span class="font-mono">'+counts[b]+'</span></div><div class="h-2 rounded bg-ground"><div class="h-2 rounded bg-accent" style="width:'+(counts[b]/max*100)+'%"></div></div></li>';
  }).join('');
  el('attention').innerHTML = alerts.map(function(a){
    return '<li class="px-4 py-3 flex flex-wrap items-center gap-3 justify-between"><div><p class="font-medium">'+a.t+'</p><p class="text-muted">'+a.d+'</p></div>'+status(a.lvl==='kritiek'?'offline':'waarschuwing')+'</li>';
  }).join('');
  el('onl').textContent = onlineCount; el('tot').textContent = totalCount;
})();
