/* NetFlowOne: functies die op alle pagina's gebruikt worden */
function el(id){ return document.getElementById(id); }
function status(s){ return '<span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium '+pill[s]+'"><span class="h-1.5 w-1.5 rounded-full '+dot[s]+'"></span>'+s+'</span>'; }
function bar(label, v){
  var c = v>80?'bg-red-600':(v>60?'bg-amber-500':'bg-accent');
  return '<div><div class="flex justify-between text-sm mb-1"><span>'+label+'</span><span class="font-mono">'+v+'%</span></div><div class="h-2 rounded bg-ground"><div class="h-2 rounded '+c+'" style="width:'+v+'%"></div></div></div>';
}
function toast(msg, kind){
  var t = document.createElement('div');
  t.className = 'rounded-lg border bg-panel shadow-lg px-4 py-3 text-sm flex items-start gap-3 '+(kind==='ok'?'border-green-300':'border-line');
  t.innerHTML = '<span class="mt-1 h-2 w-2 rounded-full shrink-0 '+(kind==='ok'?'bg-green-600':'bg-accent')+'"></span><span>'+msg+'</span>';
  el('toasts').appendChild(t);
  setTimeout(function(){ t.remove(); }, 4000);
}

function props(i){
  var d = devices[i], off = d.s==='offline';
  var hex = function(n){ return ('0'+(n&255).toString(16)).slice(-2).toUpperCase(); };
  var mac = [0x24,0x5A,0x4C,i*7+3,i*13+9,i*29+5].map(hex).join(':');
  var sub = d.ip.split('.').slice(0,3).join('.');
  return [
    ['Merk', d.b], ['Model', models[i]], ['Type', d.t], ['Locatie', d.l],
    ['Serienummer', 'SN'+(100000+i*7919)+'X'+(i+1)], ['MAC-adres', mac],
    ['IP-adres', d.ip], ['Subnetmasker', '255.255.255.0'], ['Gateway', sub+'.1'], ['VLAN', [1,10,20][i%3]],
    ['Poorten', i===9?'8 x Gigabit PoE':portInfo[d.t]], ['Stroom', power[d.t]],
    ['Uptime', off?'offline':(3+i*4)+' dagen, '+(i*3%24)+' uur'],
    ['Laatst gezien', off?(20+i)+' minuten geleden':'nu'],
    ['Beheer via', api[d.b]]
  ];
}
function connectionsOf(i){
  var me = null, out = [];
  nodes.forEach(function(n){ if(n.dev===i) me = n; });
  if(!me) return out;
  edges.forEach(function(e){
    var other = e.a===me.id ? byId[e.b] : (e.b===me.id ? byId[e.a] : null);
    if(!other) return;
    var myPort = e.a===me.id ? e.pa : e.pb, theirPort = e.a===me.id ? e.pb : e.pa;
    var oname = other.dev===null ? 'Cloudcontroller' : devices[other.dev].n;
    out.push(myPort+' naar '+oname+' ('+theirPort+')');
  });
  return out;
}
function openDevice(i){
  currentDev = i;
  var d = devices[i], off = d.s==='offline';
  var cpu = off?0:12+(i*17)%55, mem = off?0:30+(i*11)%45, extra = '';
  if(d.t==='Switch'){
    extra = '<div class="mb-4"><p class="text-sm font-medium mb-2">Poorten</p><div class="grid grid-cols-8 gap-1.5" role="img" aria-label="8 poorten, de meeste in gebruik">';
    for(var p=1;p<=8;p++){ var up = !off && p!==6; extra += '<span class="h-8 rounded text-xs font-mono grid place-items-center '+(up?'bg-green-100 text-green-900':'bg-ground text-muted')+'">'+p+'</span>'; }
    extra += '</div><p class="text-xs text-muted mt-1">Groen is in gebruik, grijs is vrij.</p></div>';
  } else if(d.t==='Access point'){
    extra = '<p class="text-sm mb-4"><span class="font-medium">Verbonden toestellen:</span> <span class="font-mono">'+(off?0:9+(i*7)%28)+'</span></p>';
  } else {
    extra = '<p class="text-sm mb-4"><span class="font-medium">Internetverbinding (WAN):</span> '+(off?'geen verbinding':'verbonden, 250 Mbit/s')+'</p>';
  }
  var v = fwVer[d.b], cur = outdated[i]?v[0]:v[1];
  var rows = props(i).map(function(r){ return '<dt class="text-muted">'+r[0]+'</dt><dd class="font-mono text-xs sm:text-[13px] break-words">'+r[1]+'</dd>'; }).join('');
  var conns = connectionsOf(i).map(function(c){ return '<li>'+c+'</li>'; }).join('');
  var btn = 'rounded-md border border-line px-3 py-2 text-sm font-medium hover:bg-ground';
  el('d-title').textContent = d.n;
  el('d-sub').textContent = models[i]+' van '+d.b;
  el('d-body').innerHTML =
    '<div class="grid md:grid-cols-[230px_1fr] gap-5 mb-5">'+
      '<div><div class="rounded-lg bg-ground border border-line p-4">'+artSvg(d.t,d.s,'w-full h-auto')+'</div>'+
      '<p class="text-xs text-muted mt-2 text-center">Tekening van een '+d.t.toLowerCase()+' (voorbeeld)</p><div class="mt-3 text-center">'+status(d.s)+'</div></div>'+
      '<dl class="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-sm content-start">'+rows+'</dl>'+
    '</div>'+
    '<div class="grid sm:grid-cols-2 gap-4 mb-4">'+bar('Processor',cpu)+bar('Geheugen',mem)+'</div>'+
    extra+
    '<div class="mb-4"><p class="text-sm font-medium mb-1">Verbonden met</p><ul class="text-sm list-disc pl-5 text-muted">'+conns+'</ul></div>'+
    '<p class="text-sm mb-4"><span class="font-medium">Firmware:</span> <span class="font-mono">'+cur+'</span> '+(outdated[i]?'<span class="text-amber-800">(nieuwere versie '+v[1]+' beschikbaar)</span>':'<span class="text-green-800">(up-to-date)</span>')+'</p>'+
    '<div class="flex flex-wrap gap-2 mb-4"><button type="button" class="'+btn+'" data-act="Herstart">Herstart</button><button type="button" class="'+btn+'" data-act="Firmware bijwerken">Firmware bijwerken</button><button type="button" class="'+btn+'" data-act="Back-up configuratie">Back-up configuratie</button><button type="button" class="'+btn+'" data-act="Apparaat laten knipperen">Laten knipperen</button></div>'+
    '<p id="d-act" class="text-sm rounded-md bg-accentsoft text-ink p-3" role="status">Alle knoppen zijn voor elk merk hetzelfde. Op de achtergrond gebruikt de controller voor dit apparaat de <strong>'+api[d.b]+'</strong>. Alle waarden zijn voorbeelddata.</p>';
  el('dlg').showModal();
}

/* Detailscherm: knoppen en sluiten */
el('d-body').addEventListener('click', function(e){
  var b = e.target.closest('button[data-act]'); if(!b || b.disabled) return;
  var act = b.getAttribute('data-act'), d = devices[currentDev], old = b.textContent;
  b.disabled = true; b.textContent = 'Bezig...'; b.classList.add('opacity-60');
  setTimeout(function(){
    b.disabled = false; b.textContent = old; b.classList.remove('opacity-60');
    var t = new Date(), hh = ('0'+t.getHours()).slice(-2)+':'+('0'+t.getMinutes()).slice(-2);
    el('d-act').innerHTML = '<strong>'+act+'</strong> uitgevoerd om '+hh+' via de '+api[d.b]+'.';
    toast(act+' voltooid voor '+d.n, 'ok');
  }, 1100);
});
el('d-close').addEventListener('click', function(){ el('dlg').close(); });
el('dlg').addEventListener('click', function(e){ if(e.target===el('dlg')) el('dlg').close(); });

/* Live cijfers en synchronisatie (alleen waar het element op de pagina staat) */
var secs = 0, traffic = 286;
setInterval(function(){
  secs++; if(secs>=15) secs = 0; el('sync').textContent = secs;
  if(secs%3===0 && el('live')){
    traffic = Math.max(210, Math.min(380, traffic + Math.round((Math.random()-0.5)*40)));
    el('live').textContent = traffic;
    if(el('users')) el('users').textContent = 205 + Math.round((traffic-210)/22);
  }
}, 1000);

/* Zoekbalk bovenaan: naar de lijst met apparaten */
el('gform').addEventListener('submit', function(e){
  e.preventDefault();
  var q = el('gsearch').value;
  if(el('zoek')){ el('zoek').value = q; el('zoek').dispatchEvent(new Event('input')); }
  else location.href = 'apparaten.html?q=' + encodeURIComponent(q);
});
