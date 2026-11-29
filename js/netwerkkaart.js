function nodeInfo(n){
  if(n.dev===null) return n;
  var d = devices[n.dev];
  return {name:d.n, sub:models[n.dev], t:d.t, s:d.s};
}
function renderMap(){
  var C = {online:'#16a34a', waarschuwing:'#f59e0b', offline:'#dc2626'};
  var h = '<defs><pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#e8edf3"/></pattern></defs><rect width="900" height="600" fill="url(#grid)"/>';
  zones.forEach(function(z){
    h += '<rect x="'+z[0]+'" y="'+z[1]+'" width="'+z[2]+'" height="'+z[3]+'" rx="14" fill="#ffffff" fill-opacity=".55" stroke="#b3bfd1" stroke-dasharray="6 5"/>'+
         '<text x="'+(z[0]+14)+'" y="'+(z[1]+z[3]-12)+'" font-size="12" font-weight="600" fill="#56637a" font-family="IBM Plex Sans">'+z[4]+'</text>';
  });
  var HW = 64, HH = 48;
  edges.forEach(function(e){
    var a = byId[e.a], b = byId[e.b], ia = nodeInfo(a), ib = nodeInfo(b);
    var dx = b.x-a.x, dy = b.y-a.y, L = Math.sqrt(dx*dx+dy*dy) || 1, ux = dx/L, uy = dy/L;
    var down = ia.s==='offline' || ib.s==='offline';
    var warn = !down && (ia.s==='waarschuwing' || ib.s==='waarschuwing');
    var col = down ? '#dc2626' : '#6b7a93';
    h += '<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="'+col+'" stroke-width="2.5"'+(down?' stroke-dasharray="7 5"':'')+'/>';
    var t = Math.min(HW/(Math.abs(ux)||1e-6), HH/(Math.abs(uy)||1e-6));
    var lc = down ? '#dc2626' : (warn ? '#f59e0b' : '#16a34a');
    [[a,1,e.pa],[b,-1,e.pb]].forEach(function(s){
      var n = s[0], sg = s[1];
      var px = n.x + sg*ux*(t+9), py = n.y + sg*uy*(t+9);
      h += '<circle cx="'+px+'" cy="'+py+'" r="4.5" fill="'+lc+'" stroke="#fff" stroke-width="1.5"/>';
      if(s[2]==='Cloud') return;
      var d2 = t+19, px2 = -uy*sg, qx = n.x + sg*ux*d2 + px2*9, qy = n.y + sg*uy*d2 + ux*sg*9 + 3;
      var an = px2 < -0.2 ? 'end' : (px2 > 0.2 ? 'start' : 'middle');
      h += '<text x="'+qx+'" y="'+qy+'" text-anchor="'+an+'" font-size="9.5" fill="#0f1b2d" font-family="IBM Plex Mono" stroke="#fff" stroke-width="3" paint-order="stroke">'+s[2]+'</text>';
    });
  });
  nodes.forEach(function(n){
    var i = nodeInfo(n);
    h += '<g class="node" data-n="'+n.id+'" tabindex="0" role="button" aria-label="'+i.name+', '+i.s+'. Klik voor eigenschappen, sleep om te verplaatsen" style="cursor:grab;touch-action:none">'+
      '<rect x="'+(n.x-HW)+'" y="'+(n.y-HH)+'" width="'+(2*HW)+'" height="'+(2*HH)+'" rx="10" fill="#fff" stroke="'+C[i.s]+'" stroke-width="2.5"/>'+
      '<g transform="translate('+(n.x-50)+','+(n.y-44)+') scale(.5)">'+art(i.t,i.s)+'</g>'+
      '<text x="'+n.x+'" y="'+(n.y+30)+'" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0f1b2d" font-family="IBM Plex Sans">'+i.name+'</text>'+
      '<text x="'+n.x+'" y="'+(n.y+43)+'" text-anchor="middle" font-size="9.5" fill="#56637a" font-family="IBM Plex Mono">'+i.sub+'</text></g>';
  });
  el('map').innerHTML = h;
}
(function(){
  var svg = el('map'), drag = null;
  function toSvg(e){ var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
  svg.addEventListener('pointerdown', function(e){
    var g = e.target.closest('.node'); if(!g) return;
    var n = byId[g.getAttribute('data-n')], p = toSvg(e);
    drag = {n:n, dx:p.x-n.x, dy:p.y-n.y, sx:p.x, sy:p.y, moved:false};
    try { svg.setPointerCapture(e.pointerId); } catch(err) {}
  });
  svg.addEventListener('pointermove', function(e){
    if(!drag) return;
    var p = toSvg(e);
    if(Math.abs(p.x-drag.sx)+Math.abs(p.y-drag.sy) > 5) drag.moved = true;
    if(drag.moved){
      drag.n.x = Math.max(66, Math.min(834, p.x-drag.dx));
      drag.n.y = Math.max(54, Math.min(546, p.y-drag.dy));
      renderMap();
    }
  });
  svg.addEventListener('pointerup', function(){
    if(!drag) return;
    var d = drag; drag = null;
    if(!d.moved && d.n.dev !== null) openDevice(d.n.dev);
  });
  svg.addEventListener('keydown', function(e){
    if(e.key!=='Enter' && e.key!==' ') return;
    var g = e.target.closest('.node'); if(!g) return;
    e.preventDefault();
    var n = byId[g.getAttribute('data-n')]; if(n.dev !== null) openDevice(n.dev);
  });
  renderMap();
})();

function pcIcon(x,y){ return '<rect x="'+(x-13)+'" y="'+(y-14)+'" width="26" height="18" rx="2" fill="#2b3548"/><rect x="'+(x-11)+'" y="'+(y-12)+'" width="22" height="14" fill="#9fd3e6"/><rect x="'+(x-10)+'" y="'+(y+8)+'" width="20" height="5" rx="1" fill="#cfd7e3" stroke="#8d9ab0" stroke-width=".5"/>'; }
function printerIcon(x,y){ return '<rect x="'+(x-14)+'" y="'+(y-6)+'" width="28" height="16" rx="2" fill="#cfd7e3" stroke="#8d9ab0"/><rect x="'+(x-9)+'" y="'+(y-14)+'" width="18" height="9" fill="#fff" stroke="#8d9ab0"/><rect x="'+(x-9)+'" y="'+(y+4)+'" width="18" height="8" fill="#fff" stroke="#8d9ab0"/>'; }
function renderPlan(){
  var P = plans[planSite], S = {online:'#1d7fb8', waarschuwing:'#f59e0b', offline:'#dc2626'}, B = {online:'#16a34a', waarschuwing:'#f59e0b', offline:'#dc2626'};
  var h = '', count = 0;
  P.rooms.forEach(function(r){
    h += '<rect x="'+r.x+'" y="'+r.y+'" width="'+r.w+'" height="'+r.h+'" fill="'+(r.hall?'#f1f4f8':'#ffffff')+'" stroke="#3b4658" stroke-width="5"/>';
  });
  /* deuren: gat in de muur en een zwaaiboog */
  P.doors.forEach(function(d){
    var x = d[0], y = d[1], up = d[2]==='u';
    h += '<rect x="'+x+'" y="'+(y-4)+'" width="36" height="8" fill="'+(up?'#f1f4f8':'#f1f4f8')+'"/>';
    h += up ? '<path d="M'+x+' '+y+'V'+(y-36)+'A36 36 0 0 1 '+(x+36)+' '+y+'" fill="none" stroke="#6b7a93" stroke-width="1.3"/>'
            : '<path d="M'+x+' '+y+'V'+(y+36)+'A36 36 0 0 0 '+(x+36)+' '+y+'" fill="none" stroke="#6b7a93" stroke-width="1.3"/>';
  });
  var hy = P.trunkY;
  h += '<rect x="26" y="'+(hy-30)+'" width="8" height="60" fill="#f1f4f8"/><text x="62" y="'+(hy-50)+'" font-size="9.5" fill="#56637a" font-family="IBM Plex Sans">Ingang</text><path d="M16 '+hy+'h14m-5-5l5 5-5 5" fill="none" stroke="#56637a" stroke-width="1.5"/>';
  P.rooms.forEach(function(r){
    h += '<text x="'+r.lx+'" y="'+r.ly+'" text-anchor="middle" font-size="13" fill="#56637a" font-family="IBM Plex Sans" font-weight="500">'+r.n+'</text>';
  });
  /* kabels naar werkplekken */
  var trunkCol = S[devices[P.trunkDev].s==='offline'?'offline':'online'];
  P.pcs.forEach(function(p){
    var kind = typeof p[0]==='string' ? p[0] : 'c', x = kind==='p'?p[1]:p[0], y = kind==='p'?p[2]:p[1];
    var endY = y < hy ? y+16 : y-16;
    h += '<polyline points="'+x+','+hy+' '+x+','+endY+'" fill="none" stroke="'+trunkCol+'" stroke-width="1.8"/>';
    h += '<rect x="'+(x-6)+'" y="'+(endY-4)+'" width="12" height="8" rx="1.5" fill="#fff" stroke="'+trunkCol+'" stroke-width="1.5"/>';
    count++;
  });
  /* kabels van en naar netwerktoestellen */
  P.links.forEach(function(l){
    var s = devices[l.dev].s, down = s==='offline';
    h += '<polyline points="'+l.pts.map(function(q){return q.join(',');}).join(' ')+'" fill="none" stroke="'+S[s]+'" stroke-width="2.6" stroke-linejoin="round"'+(down?' stroke-dasharray="7 5"':'')+'/>';
    count++;
  });
  P.pcs.forEach(function(p){
    var kind = typeof p[0]==='string' ? p[0] : 'c', x = kind==='p'?p[1]:p[0], y = kind==='p'?p[2]:p[1];
    h += kind==='p' ? printerIcon(x,y) : pcIcon(x,y);
  });
  /* toestellen */
  P.devs.forEach(function(v){
    var d = devices[v.dev];
    h += '<g class="node" data-d="'+v.dev+'" tabindex="0" role="button" aria-label="'+d.n+', '+d.s+'. Klik voor eigenschappen" style="cursor:pointer">'+
      '<title>'+d.n+' ('+d.b+', '+d.s+')</title>'+
      '<rect x="'+(v.x-34)+'" y="'+(v.y-22)+'" width="68" height="44" rx="8" fill="#fff" stroke="'+B[d.s]+'" stroke-width="2.5"/>'+
      '<g transform="translate('+(v.x-30)+','+(v.y-18)+') scale(.3)">'+art(d.t,d.s)+'</g>'+
      '<circle cx="'+(v.x+32)+'" cy="'+(v.y-20)+'" r="5" fill="'+B[d.s]+'" stroke="#fff" stroke-width="1.5"/>'+
      '<text x="'+v.x+'" y="'+(v.y+37)+'" text-anchor="middle" font-size="10" font-weight="600" fill="#0f1b2d" font-family="IBM Plex Sans" stroke="#fff" stroke-width="3" paint-order="stroke">'+d.n+'</text></g>';
  });
  /* tekstballon met aantal kabels */
  h += '<g><path d="M360 6h180a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-80l-10 12-10-12h-80a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z" fill="#fff6d6" stroke="#e5c75a"/><text x="450" y="26" text-anchor="middle" font-size="13" fill="#0f1b2d" font-family="IBM Plex Sans">'+count+' netwerkkabels (Cat6)</text></g>';
  el('plan').innerHTML = h;
}
(function(){
  var sel = el('plansite');
  sel.innerHTML = Object.keys(plans).map(function(k){ return '<option>'+k+'</option>'; }).join('');
  sel.addEventListener('change', function(){ planSite = sel.value; renderPlan(); });
  el('plan').addEventListener('click', function(e){ var g = e.target.closest('.node'); if(g) openDevice(+g.getAttribute('data-d')); });
  el('plan').addEventListener('keydown', function(e){
    if(e.key!=='Enter' && e.key!==' ') return;
    var g = e.target.closest('.node'); if(!g) return; e.preventDefault(); openDevice(+g.getAttribute('data-d'));
  });
  document.querySelectorAll('.vchip').forEach(function(b){
    b.addEventListener('click', function(){
      var m = b.getAttribute('data-mode');
      document.querySelectorAll('.vchip').forEach(function(c){ c.setAttribute('aria-pressed', String(c===b)); });
      el('planbox').classList.toggle('hidden', m!=='plan'); el('logicbox').classList.toggle('hidden', m!=='logic');
      el('plansite').parentElement.classList.toggle('hidden', m!=='plan');
    });
  });
  renderPlan();
})();

