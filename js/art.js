/* Tekeningen van de toestellen (eigen illustraties, geen foto's) */
/* Tekeningen per type toestel (voorbeeld, geen echte foto's) */
function art(t, s){
  var led = s==='online'?'#16a34a':(s==='offline'?'#dc2626':'#f59e0b');
  var dk='#2b3548', bd='#8d9ab0', k='', p;
  if(t==='Switch'){
    k += '<rect x="2" y="38" width="196" height="46" rx="4" fill="#e6ebf2" stroke="'+bd+'"/><rect x="2" y="38" width="12" height="46" fill="#cfd7e3" stroke="'+bd+'"/><rect x="186" y="38" width="12" height="46" fill="#cfd7e3" stroke="'+bd+'"/>';
    for(p=0;p<8;p++){ k += '<rect x="'+(24+p*17)+'" y="56" width="12" height="11" rx="1.5" fill="'+dk+'"/><circle cx="'+(30+p*17)+'" cy="49" r="2" fill="'+led+'"/>'; }
    k += '<rect x="162" y="54" width="18" height="14" rx="2" fill="'+dk+'"/><rect x="24" y="72" width="60" height="5" rx="2" fill="#b8c2d2"/>';
  } else if(t==='Router'){
    k += '<rect x="44" y="10" width="7" height="42" rx="3" fill="'+dk+'"/><rect x="149" y="10" width="7" height="42" rx="3" fill="'+dk+'"/><rect x="12" y="48" width="176" height="42" rx="7" fill="#e6ebf2" stroke="'+bd+'"/>';
    for(p=0;p<5;p++){ k += '<rect x="'+(30+p*24)+'" y="68" width="16" height="12" rx="1.5" fill="'+(p===0?'#0b6e8a':dk)+'"/><circle cx="'+(38+p*24)+'" cy="60" r="2.2" fill="'+led+'"/>'; }
    k += '<circle cx="172" cy="62" r="4" fill="'+led+'"/>';
  } else if(t==='Access point'){
    k += '<ellipse cx="100" cy="94" rx="66" ry="10" fill="#000" opacity=".08"/><ellipse cx="100" cy="72" rx="72" ry="24" fill="#cdd5e1" stroke="'+bd+'"/><path d="M34 70 Q100 6 166 70 Q100 100 34 70Z" fill="#f6f8fb" stroke="'+bd+'"/><circle cx="100" cy="60" r="10" fill="none" stroke="'+led+'" opacity=".4"/><circle cx="100" cy="60" r="5.5" fill="'+led+'"/>';
  } else if(t==='Firewall'){
    k += '<rect x="2" y="36" width="196" height="50" rx="4" fill="#dfe4ed" stroke="'+bd+'"/><path d="M34 44l14 5v10c0 8-6 13-14 16-8-3-14-8-14-16V49z" fill="#0f1b2d"/><path d="M28 60l5 5 9-10" fill="none" stroke="#fff" stroke-width="2.5"/>';
    for(p=0;p<8;p++){ k += '<rect x="'+(66+p*15)+'" y="58" width="11" height="10" rx="1.5" fill="'+dk+'"/><circle cx="'+(71.5+p*15)+'" cy="50" r="2" fill="'+led+'"/>'; }
    k += '<path d="M66 76h110M66 80h110" stroke="#b8c2d2" stroke-width="2"/>';
  } else {
    k += '<path d="M58 88h88a26 26 0 0 0 4-51 34 34 0 0 0-64-8 28 28 0 0 0-28 59z" fill="#e1f1f6" stroke="#0b6e8a" stroke-width="3"/><path d="M82 66h36M100 52v28" stroke="#0b6e8a" stroke-width="3" stroke-linecap="round"/>';
  }
  return k;
}
function artSvg(t, s, cls){ return '<svg viewBox="0 0 200 120" class="'+cls+'" role="img" aria-label="Tekening van een '+t.toLowerCase()+'">'+art(t,s)+'</svg>'; }

