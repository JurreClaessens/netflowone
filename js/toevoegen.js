el('f-merk').innerHTML = brands.map(function(b){ return '<option>'+b+'</option>'; }).join('');
el('form').addEventListener('submit', function(e){
  e.preventDefault();
  var b = el('f-merk').value, n = el('f-naam').value || 'Nieuw apparaat', ip = el('f-ip').value || '0.0.0.0';
  var btn = e.target.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Verbinden...';
  setTimeout(function(){
    NB.extra.push({n:n, b:b, t:'Switch', l:el('f-loc').value, ip:ip, s:'online'}); saveExtra();
    toast(n+' ('+b+') is verbonden en staat nu in de lijst met apparaten.', 'ok');
    setTimeout(function(){ location.href = 'apparaten.html'; }, 1200);
  }, 1200);
});
