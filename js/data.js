/* NetFlowOne: gedeelde voorbeelddata voor alle pagina's */
var devices = [
  {n:'Router hoofdkantoor', b:'MikroTik', t:'Router', l:'Hoofdkantoor Locatie A', ip:'192.168.1.1', s:'online'},
  {n:'Switch serverlokaal', b:'UniFi', t:'Switch', l:'Hoofdkantoor Locatie A', ip:'192.168.1.2', s:'online'},
  {n:'AP gang 1', b:'UniFi', t:'Access point', l:'Hoofdkantoor Locatie A', ip:'192.168.1.31', s:'online'},
  {n:'AP vergaderzaal', b:'TP-Link Omada', t:'Access point', l:'Hoofdkantoor Locatie A', ip:'192.168.1.32', s:'waarschuwing'},
  {n:'Firewall magazijn', b:'Cisco Meraki', t:'Firewall', l:'Magazijn Locatie B', ip:'10.10.0.1', s:'online'},
  {n:'AP magazijn hal', b:'Cisco Meraki', t:'Access point', l:'Magazijn Locatie B', ip:'10.10.0.21', s:'offline'},
  {n:'Switch magazijn', b:'Zyxel', t:'Switch', l:'Magazijn Locatie B', ip:'10.10.0.2', s:'online'},
  {n:'Router winkel', b:'TP-Link Omada', t:'Router', l:'Winkel Locatie C', ip:'172.16.5.1', s:'online'},
  {n:'AP winkelvloer', b:'TP-Link Omada', t:'Access point', l:'Winkel Locatie C', ip:'172.16.5.21', s:'online'},
  {n:'Kassa-switch', b:'Zyxel', t:'Switch', l:'Winkel Locatie C', ip:'172.16.5.2', s:'offline'}
];
var alerts = [
  {lvl:'kritiek', t:'AP magazijn hal is offline', d:'Cisco Meraki, Magazijn Locatie B. Al 42 minuten geen verbinding.', a:'Opnieuw verbinden'},
  {lvl:'kritiek', t:'Kassa-switch is offline', d:'Zyxel, Winkel Locatie C. De kassa\'s hebben geen netwerk.', a:'Opnieuw opstarten'},
  {lvl:'waarschuwing', t:'AP vergaderzaal heeft veel storing', d:'TP-Link Omada, Hoofdkantoor Locatie A. Kanaal 6 is druk, schakel naar kanaal 11.', a:'Kanaal wijzigen'}
];
var brands = ['UniFi','TP-Link Omada','MikroTik','Cisco Meraki','Zyxel'];
var api = {'UniFi':'UniFi controller-API','TP-Link Omada':'Omada-API','MikroTik':'RouterOS-API','Cisco Meraki':'Meraki Dashboard-API','Zyxel':'Nebula of SNMP'};
var fwVer = {'UniFi':['6.6.77','6.7.1'],'TP-Link Omada':['5.13.30','5.14.2'],'MikroTik':['7.14.1','7.16'],'Cisco Meraki':['MS 17.1','MS 18.2'],'Zyxel':['4.80','4.90']};
var pill = {online:'bg-green-100 text-green-900', waarschuwing:'bg-amber-100 text-amber-900', offline:'bg-red-100 text-red-900', kritiek:'bg-red-100 text-red-900'};
var dot = {online:'bg-green-600', waarschuwing:'bg-amber-500', offline:'bg-red-600'};
var models = ['RB5009UG+S+IN','USW-24-PoE','U6-Lite','EAP610','MX68','MR36','GS1920-24HPv2','ER605','EAP610','GS1900-8HP'];
var portInfo = {'Router':'5 x Gigabit','Switch':'24 x Gigabit PoE, 4 x SFP','Access point':'1 x Gigabit (PoE)','Firewall':'12 x Gigabit'};
var power = {'Router':'Voedingsadapter 12 V','Switch':'Netstroom, PoE-budget 185 W','Access point':'PoE (802.3at), 12 W','Firewall':'Voedingsadapter 12 V'};

/* Netwerkkaart in Packet Tracer-stijl: sleep toestellen, klik voor eigenschappen */
var nodes = [
  {id:'c',  x:450, y:58,  dev:null, name:'Cloudcontroller', sub:'NetFlowOne', t:'Cloud', s:'online'},
  {id:'r1', x:160, y:195, dev:0},
  {id:'s1', x:160, y:345, dev:1},
  {id:'a1', x:90,  y:495, dev:2},
  {id:'a2', x:230, y:495, dev:3},
  {id:'r2', x:450, y:195, dev:4},
  {id:'s2', x:450, y:345, dev:6},
  {id:'a3', x:450, y:495, dev:5},
  {id:'r3', x:740, y:195, dev:7},
  {id:'s3', x:740, y:345, dev:9},
  {id:'a4', x:740, y:495, dev:8}
];
var edges = [
  {a:'c', b:'r1', pa:'Cloud', pb:'WAN'}, {a:'c', b:'r2', pa:'Cloud', pb:'WAN'}, {a:'c', b:'r3', pa:'Cloud', pb:'WAN'},
  {a:'r1', b:'s1', pa:'Gi0/1', pb:'Gi0/24'}, {a:'s1', b:'a1', pa:'Gi0/3', pb:'eth0'}, {a:'s1', b:'a2', pa:'Gi0/4', pb:'eth0'},
  {a:'r2', b:'s2', pa:'LAN1', pb:'Gi0/24'}, {a:'s2', b:'a3', pa:'Gi0/5', pb:'eth0'},
  {a:'r3', b:'s3', pa:'LAN1', pb:'Gi0/8'}, {a:'s3', b:'a4', pa:'Gi0/2', pb:'eth0'}
];
var zones = [[15,118,300,465,'Hoofdkantoor Locatie A'],[305,118,290,465,'Magazijn Locatie B'],[595,118,290,465,'Winkel Locatie C']];
var byId = {}; nodes.forEach(function(n){ byId[n.id] = n; });
/* Plattegronden per locatie: lokalen, deuren, kabels en toestellen */
var plans = {
 'Hoofdkantoor Locatie A': {
  trunkY:265, trunkDev:1,
  rooms:[
   {n:'Vergaderzaal',x:30,y:50,w:260,h:170,lx:160,ly:200},
   {n:'Open kantoor',x:290,y:50,w:260,h:170,lx:400,ly:200},
   {n:'WC',x:550,y:50,w:70,h:170,lx:585,ly:135},
   {n:'Serverlokaal',x:620,y:50,w:250,h:170,lx:745,ly:205},
   {n:'Gang',x:30,y:220,w:840,h:90,lx:650,ly:243,hall:true},
   {n:'Boekhouding',x:30,y:310,w:260,h:180,lx:140,ly:335},
   {n:'Verkoop',x:290,y:310,w:290,h:180,lx:445,ly:478},
   {n:'Helpdesk',x:580,y:310,w:290,h:180,lx:735,ly:478}],
  doors:[[100,220,'u'],[380,220,'u'],[660,220,'u'],[120,310,'d'],[380,310,'d'],[660,310,'d']],
  devs:[{dev:0,x:690,y:110},{dev:1,x:800,y:110},{dev:2,x:230,y:265},{dev:3,x:160,y:120}],
  links:[{pts:[[724,110],[766,110]],dev:0},{pts:[[800,132],[800,265],[60,265]],dev:1},{pts:[[160,265],[160,142]],dev:3}],
  pcs:[[330,100],[470,100],[520,150],[80,420],[200,440],[350,410],[450,380],[540,430],[640,400],[740,400],['p',820,380]]
 },
 'Magazijn Locatie B': {
  trunkY:340, trunkDev:6,
  rooms:[
   {n:'Magazijnhal',x:30,y:50,w:560,h:260,lx:200,ly:95},
   {n:'Technische ruimte',x:590,y:50,w:280,h:130,lx:730,ly:166},
   {n:'Kantoor',x:590,y:180,w:280,h:130,lx:730,ly:205},
   {n:'Laadzone',x:30,y:310,w:840,h:60,lx:430,ly:362,hall:true},
   {n:'Laadkade',x:30,y:370,w:560,h:120,lx:470,ly:476},
   {n:'Personeelsruimte',x:590,y:370,w:280,h:120,lx:730,ly:480}],
  doors:[[200,310,'u'],[420,310,'u'],[680,310,'u'],[610,180,'d'],[230,370,'d'],[690,370,'d']],
  devs:[{dev:4,x:680,y:100},{dev:6,x:800,y:100},{dev:5,x:300,y:170}],
  links:[{pts:[[714,100],[766,100]],dev:4},{pts:[[800,122],[800,340],[60,340]],dev:6},{pts:[[300,340],[300,192]],dev:5}],
  pcs:[[640,240],[720,240],['p',770,270],[150,430],[330,430],[660,430],[780,430]]
 },
 'Winkel Locatie C': {
  trunkY:340, trunkDev:7,
  rooms:[
   {n:'Winkelvloer',x:30,y:50,w:560,h:260,lx:470,ly:95},
   {n:'Magazijn',x:590,y:50,w:280,h:130,lx:750,ly:166},
   {n:'Kantoor',x:590,y:180,w:280,h:130,lx:745,ly:215},
   {n:'Gang',x:30,y:310,w:840,h:60,lx:300,ly:362,hall:true},
   {n:'Personeel',x:30,y:370,w:420,h:120,lx:370,ly:476},
   {n:'Serverkast',x:450,y:370,w:140,h:120,lx:520,ly:388},
   {n:'Berging',x:590,y:370,w:280,h:120,lx:730,ly:440}],
  doors:[[100,310,'u'],[400,310,'u'],[610,310,'u'],[160,370,'d'],[640,370,'d']],
  devs:[{dev:7,x:520,y:430},{dev:9,x:150,y:250},{dev:8,x:350,y:150}],
  links:[{pts:[[520,408],[520,340],[850,340]],dev:7},{pts:[[520,340],[60,340]],dev:7},{pts:[[150,340],[150,272]],dev:9},{pts:[[350,340],[350,172]],dev:8}],
  pcs:[[700,100],[800,100],[650,250],[850,250],[100,430],[250,430]]
 }
};
var planSite = 'Hoofdkantoor Locatie A';

/* Firmwarestatus en toegevoegde apparaten blijven bewaard tussen pagina's (localStorage) */
var outdated = devices.map(function(d,i){ return i%3===0 || d.s==='waarschuwing'; });
var NB = {extra:[], fwDone:false};
try {
  NB.extra = JSON.parse(localStorage.getItem('nb_extra') || '[]');
  NB.fwDone = localStorage.getItem('nb_fw') === '1';
} catch(e) {}
NB.extra.forEach(function(d){ devices.push(d); models.push('Automatisch herkend'); outdated.push(false); });
if(NB.fwDone) outdated = outdated.map(function(){ return false; });
var totalCount = 49 + NB.extra.length, onlineCount = 46 + NB.extra.length;
function saveExtra(){ try { localStorage.setItem('nb_extra', JSON.stringify(NB.extra)); } catch(e) {} }
function saveFw(v){ try { localStorage.setItem('nb_fw', v ? '1' : '0'); } catch(e) {} }
