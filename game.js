'use strict'
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),art={},key='ocak.v2'
let g=canvas.getContext('2d')
// Stable item IDs 5–8 also determine equipment bits: helmet, torso, boots, gloves.
const metalIcons=['helm','breastplate','boots','gauntlets']
const leatherIcons=['hidecap','hideboots','hidegloves']
const armorPages=[[5,6,7,8],[9,4,10,11]]
const hides=[0,0,0,0,3,0,0,0,0,2,2,1]
const equipmentBit=id=>id>=5&&id<=8?1<<(id-5):0
function initialGear(rack){
 // Keep the advertised piece free, even when the visitor already owns the others.
 const missing=rack.items.find((it,k)=>it&&equipmentBit(it.id)&&it.id===rack.slots[k])
 const gear=Math.random()<.55?0:Math.floor(Math.random()*16)
 return gear&~equipmentBit(missing?.id)
}
const products=['Kısa Kılıç','Uzun Kılıç','Çift Elli Kılıç','Mızrak','Deri Zırh','Demir Miğfer','Demir Zırh','Demir Bot','Demir Eldiven','Deri Başlık','Deri Bot','Deri Eldiven'],dur=[6,10,14,9,12,8,14,9,7,7,8,6],cost=[2,3,5,1,0,2,5,3,2,0,0,0],wood=[1,1,1,4,0,0,0,0,0,0,0,0],rates=[3,2,2,4],valueOfItem=(i,u=rates)=>hides[i]?hides[i]*u[3]:cost[i]*u[0]+wood[i]*u[1],icon=i=>i>=9?leatherIcons[i-9]:i>=5?metalIcons[i-5]:i===4?'armor':i===3?'spear':2,matIcon=i=>i===3?'leather':'54d'+(12+i),grade=['Kusurlu','Sıradan','Kaliteli','Üstün','Usta işi','Efsanevi'],colors=['#b3ada6','#fff','#7de077','#68c8ff','#de95ff','#ffd669'],places=['Maden','Keresteci','Aktar','Tabakhane','Banka'],res=['Demir külçesi','Odun','Şifalı Ot','Deri'],groups=['Esnaf','Gezgin','Kahraman'],names=['Demirci örsü','Satış rafı','Ürün kasası','Hammadde kasası','Zırh tezgahı']
const fresh=()=>({t:0,bench:[0,0],gold:24,m:[6,3,0,0],armor:[],armorXP:0,spearXP:0,bag:[],jobs:[],output:[],xp:0,sales:0,rep:[0,0,0],sold:products.map(()=>0),log:[],loan:0,tech:false,rare:false,hero:{p:59,dir:1},objects:[{k:0,p:38,l:0},{k:1,p:16,l:0,slots:[0,1,2,3],items:[null,null,null,null]},{k:2,p:64,l:0},{k:3,p:7,l:0,mat:0},{k:3,p:6,l:0,mat:1},{k:3,p:5,l:0,mat:2},{k:3,p:4,l:0,mat:3}],next:20,vis:[],bought:0})
let S=fresh(),stored=true
try{S=JSON.parse(localStorage.getItem(key))||S}catch{stored=false}
S.m[3]??=0;S.armor??=[];S.armorXP??=0;S.spearXP??=0;S.sold[3]??=0;S.sold[4]??=0
products.forEach((_,i)=>S.sold[i]??=0)
delete S.avg
const armIndex=()=>S.objects.findIndex(o=>o.k===4),benchId=i=>i>=4?armIndex():0,stock=id=>id===0?S.output:S.armor,waiting=id=>S.jobs.filter(j=>benchId(j.id)===id).length
// Older saves subtracted reservations immediately. Convert them back to physical inventory once.
if(!S.bench){
 S.bench=[0,0]
 for(const j of S.jobs)if(!j.run){S.m[0]+=cost[j.id];S.m[1]++}
}
if(!Number.isInteger(S.gold)){S.gold=Math.ceil(S.gold);save()}
let lang=null
try{const l=localStorage.getItem('forge.lang');if(l==='tr'||l==='en')lang=l}catch{}
lang??=String(navigator.languages?.[0]||navigator.language||'').toLowerCase().startsWith('tr')?'tr':'en'
const english={'Deri zırh standı · 4 odun':'Leather armor stand · 4 wood','Deri zırh standı':'Leather armor stand','Tezgâhlara malzeme, satış raflarına ürün taşır.':'Supplies workbenches and restocks sales racks.','Demir':'Iron','Başlık':'Cap','Deri Başlık':'Leather Cap','Deri Bot':'Leather Boots','Deri Eldiven':'Leather Gloves','Zırh kasası':'Armor bin','Zırh ikmali':'Armor supplies','Tezgâhı 2×2 alana taşı':'Move the bench to a 2×2 area','Demir taşıyor':'Carrying iron','Demir zırh standı':'Iron armor stand','Zırh tezgâhı ve demir zırh standı sol alttaki inşa menüsünde.':'Build an armor bench and iron armor stand from the bottom-left build menu.','Demir zırh rafı':'Iron armor rack','Demir Miğfer':'Iron Helmet','Demir Zırh':'Iron Armor','Demir Bot':'Iron Boots','Demir Eldiven':'Iron Gauntlets','Human · Ekipman denemesi':'Human · Try on gear','Kumaş':'Cloth','Tam takım':'Full set','Yürü':'Walk','Bekle':'Stand','Demir zırh rafı · 4 odun':'Iron armor rack · 4 wood','Miğfer':'Helmet','Eldiven':'Gauntlets','Bot':'Boots','Gövde':'Chest','Kuşan':'Equip','Human · Erkek':'Human · Male',"Kısa Kılıç": "Short Sword", "Uzun Kılıç": "Long Sword", "Çift Elli Kılıç": "Two Handed Sword", "Mızrak": "Spear", "Deri Zırh": "Leather Armor", "Kusurlu": "Flawed", "Sıradan": "Common", "Kaliteli": "Fine", "Üstün": "Superior", "Usta işi": "Masterwork", "Efsanevi": "Legendary", "Maden": "Mine", "Keresteci": "Lumberyard", "Aktar": "Herbalist", "Tabakhane": "Tannery", "Banka": "Bank", "Demir külçesi": "Iron Ingot", "Odun": "Wood", "Deri": "Leather", "Esnaf": "Merchant", "Gezgin": "Traveler", "Kahraman": "Hero", "Demirci örsü": "Blacksmith’s Anvil", "Satış rafı": "Display Rack", "Ürün kasası": "Item Chest", "Hammadde kasası": "Material Chest", "Zırh tezgahı": "Armor Bench", "Örs kasası": "Anvil bin", "Örs": "Anvil", "Ana kasalar": "Storage", "Yolda": "In transit", "Sıraya ayrılan": "Reserved", "demir": "iron", "odun": "wood", "deri": "leather", "demir külçesi": "iron ingot", "üretim daha gerekli": "more crafts needed", "Sıra dolu": "Queue full", "Deri eksik · Tabakhaneye uğra": "Need leather · Visit the tannery", "Demir külçesi eksik · Kasabada madene uğra": "Need iron · Visit the mine", "Odun eksik · Keresteciye uğra": "Need wood · Visit the lumberyard", "açıldı": "unlocked", "İşçi ekibe katıldı": "Worker hired", "İşçi maaşını aldı": "Worker paid", "altın": "gold", "Satış tamamlandı": "Sale complete", "Tüccar geldi": "Trader arrived", "Ürün yolda · Teslimi bekle": "Item in transit · Wait for delivery", "Ürün kasası dolu": "Item chest full", "Ürün kasaya taşınacak": "Returning item to chest", "Yalnızca tüm parti alınabilir": "Full batch only", "Altın yetersiz": "Not enough gold", "kasasında yer yok": "storage full", "Tüccarın stoğu tükendi": "Trader sold out", "Üretiliyor": "Crafting", "iptal": "cancel", "ve": "and", "Tezgah ayrıntıları": "Bench details", "Üretimi kapat": "Close crafting", "Kasayı yönet": "Manage chest", "Kapat": "Close", "Kasa boş.": "Chest empty.", "Geliştir": "Upgrade", "Ayarlar": "Settings", "Dil": "Language", "Yardım": "Help", "Sıra": "Queue", "Üretime dön": "Back to crafting", "Örste hazır": "Ready at the anvil", "üretim": "crafted", "sn": "sec", "Açık": "Unlocked", "Bir yuva ve ürün seç. Silik simge, stok bekleyen yuvayı gösterir.": "Choose a slot and an item. A faded icon means the slot is waiting for stock.", "Boş": "Empty", "Kısa": "Short", "Uzun": "Long", "Çift": "Two-Handed", "İade": "Returning", "Sıradan kalite için tahmini fiyatlar": "Estimated prices for common items", "Kasada": "In chest", "adet": "units", "Atandı": "Assigned", "Ata": "Assign", "Yuvayı boşalt": "Clear slot", "ürün · Ürünler kendi raflarına taşınır.": "items · Items are carried to their racks.", "Yuvalara dön": "Back to slots", "Yeni raf": "New rack", "Demir kasası": "Iron Chest", "Odun istifliği": "Wood Rack", "Ot sepeti": "Herb Basket", "Deri kasası": "Leather Chest", "Kasa": "Chest", ". seviye": " level", "Ayrılan": "Reserved", "Kullanılabilir toplam": "Total available", "Ustanın defteri": "Workshop Ledger", "Gün": "Day", "satış": "sales", "Düz işçi": "Worker", "Günlük ücret": "Daily wage", "Günlük": "Daily", "Bekleyen maaş": "Wages due", "Silah ustalığı": "Weapon mastery", "Kılıç ustalığı": "Sword mastery", "Mızrak ustalığı": "Spear mastery", "Zırh ustalığı": "Armor mastery", "Tüccarlık": "Trading", "Sv.": "Lv.", "İtibar": "Reputation", "Bu tarayıcıya otomatik kaydedilir.": "Autosaved in this browser.", "Tarayıcı kayda izin vermedi.": "Browser storage is unavailable.", "Yeni oyun": "New game", "Kayıt silinsin mi?": "Erase saved game?", "Yeni oyun mevcut dükkânın yerine geçer.": "A new game will replace your current shop.", "Evet, sıfırla": "Yes, reset", "İlk satışın": "Your first sale", "1. Örse dokun ve ilk simgeden Kısa Kılıç üret. Büyük külçe yığını beş demirdir. İlk raf yuvası hazır.": "1. Tap the anvil and choose the first icon to craft a Short Sword. A stack represents five iron ingots. The first rack slot is ready.", "2. Her raf kendi ürünlerini satar: silah rafı kılıç ve mızrak, demir standı demir zırh, deri standı deri zırh. Ürünler kendiliğinden rafa taşınır. Müşteriler otomatik ödeme yapar.": "2. Each rack sells its own goods: the weapon rack swords and spears, the iron stand iron armor, the leather stand leather armor. Items are carried to the racks automatically. Customers pay automatically.", "4. Eşyayı taşımak için basılı tut. Zemine dokunarak yürü. Bekleyen üretimi örs üstündeki simgeden iptal et.": "4. Hold furniture to move it. Tap the floor to walk. Tap a queued icon above a bench to cancel it.", "Örste iki ürün birikince ya da sıra boşalınca ürünler taşınır. Örste 8 demirden veya 2 odundan az kaldığında ikmal yapılır. Üst çubukta kasalar, taşınan ve örsteki kullanılabilir toplam görünür. Kasabada satış sürer. Defter, yardım ve yerleşim açıkken zaman durur.": "Items are carried away in pairs or when the queue is empty. The anvil is restocked below 8 iron or 2 wood, or when a recipe needs more. The top bar shows available materials across storage, transit and the anvil. Sales continue in town. The ledger, help, settings and layout mode pause time.", "Zırh tezgahını ürün kasasının ayarlarından kur. Deriyi tabakhaneden al.": "Build an Armor Bench from the item chest settings. Buy leather at the tannery.", "Anladım": "Got it", "Örse malzeme, satış raflarına ürün taşır.": "Carries supplies to the anvil and items to the racks.", "İşe alım": "Hiring cost", "Her yeni gün yanına gelip ücretini alır. Kasabadaysan dönüşünü bekler. Ücreti ödenene kadar çalışmaz.": "The worker collects wages at the start of each day and waits for your return if you are in town. Work stops until wages are paid.", "Ekibinde": "Hired", "İşe al": "Hire", "Kasaba bankası": "Town Bank", "50 altın borç · Her yeni gün 5 altın basit faiz.": "Borrow 50 gold. Interest adds 5 gold each day.", "Borcu kapat": "Repay loan", "50 altın al": "Borrow 50 gold", "Gezgin tüccar": "Traveling Trader", "Tek parti": "One batch", "Tümünü al": "Buy all", "Sandıkta yeterli yer yok.": "Not enough storage space.", "Stok": "Stock", "gün": "day", "Gece": "Night", "Gündüz": "Daylight", "Zaman durdu": "Paused", "Dükkâna dön": "Back to shop", "Kasaba": "Town", "Tüccar": "Trader", "Yeşil alana dokun, ardından onayla": "Tap a green tile, then confirm", "Kasabada satışlar sürüyor": "Sales continue while you’re in town", "İşçi maaş bekliyor": "Wages due", "Ürün taşınıyor": "Carrying items", "Zırh tezgahı dolu": "Armor bench full", "Örste iki ürün hazır": "Two items ready at the anvil", "Örs dolu · Rafta veya kasada yer aç": "Anvil full · Free up rack or chest space", "İşçi": "Worker", "Usta": "Smith", "Örs ikmali": "Restocking anvil", "Tezgaha gidiliyor": "Heading to bench", "İlk üretim için örse dokun": "Tap the anvil to start crafting", "Eksik malzemeler için kasabaya git": "Visit town for supplies", "İlk müşteriyi bekle": "Waiting for the first customer", "Üretim bitince tezgahı taşı": "Move the bench after crafting", "Keresteciden 4 odun al": "Get 4 wood at the lumberyard", "Dikey": "Vertical", "Yatay": "Horizontal", "Taşıma bitince tekrar dene": "Try again after delivery", "İş bitince yürüyecek": "Will walk after crafting", "Atölye açılamadı": "Could not open workshop", "Yeniden dene": "Retry", "Sürüm": "Version", "Satır": "Line", "Görsel yüklenemedi": "Could not load image", "Defter": "Ledger", "Şifalı Ot": "Herb", "3. Kırmızı kasa ürünler içindir. Demir, odun, deri ve şifalı ot ayrı kasalarda tutulur. Kapıdan kasabaya çıkıp madenden külçe ve keresteciden odun al.": "3. The red chest stores finished items. Iron, wood, leather and herbs have separate storage. Visit town to buy iron at the mine and wood at the lumberyard.", "Han": "Saloon", "Deri taşıyor": "Carrying leather", "Silah rafı": "Weapon Rack", "Zırh rafı": "Armor Rack", "İşten çıkar": "Dismiss", "İşçi çıkarılsın mı?": "Dismiss the worker?", "Evet, işten çıkar": "Yes, dismiss", "Vazgeç": "Cancel", "İşçi işten çıkarıldı": "Worker dismissed", "Bekleyen maaş altının yettiği kadar ödenir. Taşıdığı yükü usta devralır.": "Wages due are paid as far as your gold allows. The smith takes over anything the worker is carrying."}
const vocabulary=new RegExp(Object.keys(english).sort((a,b)=>b.length-a.length).map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g')
function tr(s){return lang==='tr'?s:String(s).replace(vocabulary,(m,i,t)=>m==='ve'&&t[i-1]!==' '?m:english[m])}
function setLang(l){
 lang=l;try{localStorage.setItem('forge.lang',l)}catch{}
 $('msg').textContent='';labels();refresh();hud()
}
function labels(){
 document.documentElement.lang=lang;document.title='shop'
 $('start').innerHTML=document.title+'<br>'+(lang==='tr'?'Atölye açılıyor…':'Opening workshop…')
 $('build').setAttribute('aria-label',lang==='tr'?'İnşa':'Build')
 $('ledger').textContent=tr('Defter');$('settings').setAttribute('aria-label',tr('Ayarlar'))
 res.forEach((r,i)=>$('m'+i).previousElementSibling.alt=tr(r))
 buildTown()
}
function save(){try{localStorage.setItem(key,JSON.stringify(S))}catch{stored=false}}
let panel='',obj=1,slot=0,stop=false,speed=1,town=false,edit=null,manual=null,toastEnd=0,clockTime=0,lastQ='',press=null,lastSave=0
const O=i=>S.objects[i],cap=()=>[12,24,40][O(2).l],depot=i=>S.objects.find(o=>o.k===3&&o.mat===i),maxM=i=>100+50*depot(i).l,queueMax=()=>2+O(0).l,night=()=>S.t%360>=240,day=()=>1+Math.floor(S.t/360),trade=()=>!!S.vendor&&S.vendor.end>S.t&&S.vendor.left>0,loan=()=>Math.ceil(S.loan*(1+.1*(day()-S.borrowDay||0))),price=it=>money(1.10*valueOfItem(it.id)*[1.05,1.30,1.6,2,2.6,3.5][it.q]),racks=()=>S.objects.filter(o=>o.k==1),locked=()=>edit||['build','settings','fitting','help','book','reset','upgrade','storage','worker','fire'].includes(panel)
const money=x=>Math.round(x+1e-8),fmt=x=>x.toLocaleString('tr-TR',{maximumFractionDigits:0})
const limits=[18,6], triggers=[8,2], armorLimits=[18,0,0,12]
function materials(armor){return armor?(S.armorBin??=[0,0,0,0]):S.bench}
function physical(i){
 const j=S.jobs[0]
 // A legacy save can still contain a smith carrying a single armor recipe.
 const carried=j?.picked&&!j.run?need(j.id,i):0
 return S.m[i]+carried+(S.bench[i]||0)+(S.armorBin?.[i]||0)+(S.haul?.load?.[i]||0)
}
function need(id,i){return i===0?cost[id]:i===1?wood[id]:i===3?hides[id]:0}
function held(i){return S.jobs.reduce((n,j)=>n+(j.run?0:need(j.id,i)),0)}
function available(i){return physical(i)-held(i)}
function supply(i,n){S.m[i]+=n}
function ready(j){
 if(!j||j.run||j.picked)return !!j
 const bin=materials(j.id>=4)
 return [0,1,3].every(i=>(bin[i]||0)>=need(j.id,i))
}
function binAccess(armor=false){
 const o=O(armor?armIndex():0),p=o.p
 if(o.compact)return near(o)
 const targets=cells(o).slice(2).flatMap(neigh).filter(n=>!S.objects.some(m=>cells(m).includes(n)))
 return path(91,targets)?targets:near(o)
}
function nextSupply(role){
 const j=S.jobs[0],hasArmor=armIndex()>=0
 // A queued recipe has priority. Iron already stored at the other bench
 // must be physically carried across if the main chest is empty.
 if(j&&!ready(j)){
  const armor=j.id>=4,bin=materials(armor)
  for(const i of [0,1,3]){
   const missing=need(j.id,i)-(bin[i]||0)
   if(missing<=0)continue
   if(S.m[i]>0)return {role,armor,mat:i}
   if(i===0&&hasArmor&&materials(!armor)[0]>0)return {role,armor,mat:i,transfer:missing}
  }
 }
 for(const armor of hasArmor?[false,true]:[false]){
  const bin=materials(armor)
  for(const i of armor?[0,3]:[0,1]){
   if(S.m[i]>0&&bin[i]<(i===3?4:triggers[i]))return {role,armor,mat:i}
  }
 }
 return null
}
function carrySupply(a,dt){
 const role=a===S.worker?'worker':'hero'
 if(S.haul&&S.haul.role!==role)return false
 if(S.haul&&!S.haul.load&&S.haul.mat==null)S.haul=null
 const task=S.haul??=nextSupply(role)
 if(!task)return false
 const armor=!!task.armor,bin=materials(armor),i=task.mat
 if(!task.load){
  const src=task.transfer?materials(!armor):S.m
  const max=(armor?armorLimits:limits)[i]-bin[i]
  let qty=Math.min(max,src[i],task.transfer||Infinity)
  // Split spare iron when both workbenches share the central chest.
  if(i===0&&armIndex()>=0&&!task.transfer){
   const j=S.jobs[0]
   const min=j&&!j.run&&!j.picked&&(j.id>=4)===armor?cost[j.id]-bin[0]:0
   qty=Math.min(qty,Math.max(min,Math.ceil((src[0]+materials(!armor)[0]-bin[0])/2)))
   if(qty<=0)qty=Math.min(max,src[0])
  }
  if(qty<=0){S.haul=null;return false}
  const from=task.transfer?(armor?'bin':'armorBin'):String(S.objects.indexOf(depot(i)))
  if(move(a,from,dt)){
   task.load=[0,0,0,0];task.load[i]=qty;src[i]-=qty;save();refresh()
  }
 }else if(move(a,armor?'armorBin':'bin',dt)){
  task.load.forEach((n,m)=>{if(n)bin[m]+=n})
  S.haul=null;save();refresh()
 }
 return true
}
function benchStatus(){
 return paragraph('Örs kasası · '+S.bench[0]+'/18 demir · '+S.bench[1]+'/6 odun')+
 paragraph('Ana kasalar · '+S.m[0]+' demir · '+S.m[1]+' odun')+
 (S.haul?.load&&!S.haul.armor?paragraph('Yolda · '+S.haul.load[0]+' demir · '+S.haul.load[1]+' odun'):'')+
 paragraph('Sıraya ayrılan · '+held(0)+' demir · '+held(1)+' odun')
}
const thresholds=[0,3,8,12,0,0,0,0,0,0,0,0],known=i=>S.xp>=thresholds[i]||!!(i===1?S.tech:i===2&&S.rare)
function say(s){$('msg').textContent=tr(s);toastEnd=performance.now()+2300}
function log(s){S.log.unshift(s);S.log.length=Math.min(6,S.log.length);say(s);save()}
const X=p=>54+(p%8+.5)*54,Y=p=>166+(Math.floor(p/8)+.5)*59,at=(x,y)=>Math.floor((x-54)/54)+8*Math.floor((y-166)/59),large=o=>o.k===0||(o.k===4&&!o.compact),cells=o=>!large(o)?[o.p]:[o.p,o.p+1,o.p+8,o.p+9],neigh=p=>[p-1,p+1,p-8,p+8].filter(n=>n>=0&&n<96&&Math.abs(n%8-p%8)<2)
function path(a,ends,os=S.objects){
 let block=new Set(os.flatMap(cells)),q=[[a,[]]],seen=new Set([a])
 for(let [p,r] of q){if(ends.includes(p))return r
 for(let n of neigh(p))if(!block.has(n)&&!seen.has(n)){seen.add(n);q.push([n,r.concat(n)])}}return null
}
function near(o){
 if(o.k===4&&o.compact)return [o.p-1,o.p+1].filter(p=>p>=0&&p<96&&Math.floor(p/8)===Math.floor(o.p/8))
 if(!large(o))return cells(o).flatMap(neigh)
 let p=o.p,ends=[]
 if(p%8)ends.push(p-1)
 if(p%8<6)ends.push(p+2)
 return ends
}
function people(){return [S.hero,...S.vis,...(S.worker?[S.worker]:[])]}
function clearPaths(){for(let a of people()){delete a.route;delete a.target}}
function splitStorage(){
 const old=S.objects[3]
 old.mat=0
 for(let mat of [1,2,3]){
  if(depot(mat))continue
  const prefs=Array.from({length:96},(_,i)=>i).sort((a,b)=>Math.hypot(X(a)-X(old.p),2*(Y(a)-Y(old.p)))-Math.hypot(X(b)-X(old.p),2*(Y(b)-Y(old.p))))
  for(let p of prefs){
   if(p==91||p==92||people().some(a=>a.p==p)||S.objects.some(o=>cells(o).includes(p)))continue
   let o={k:3,p,l:old.l,mat},os=S.objects.concat(o)
   if(os.every(m=>path(91,near(m),os))&&people().every(a=>path(a.p,[91],os))){
    S.objects.push(o);break
   }
  }
 }
}
// Keep the station index, queue, upgrades, output and any deliveries on old saves.
function expandArmorBench(){
 const idx=armIndex(),o=O(idx)
 if(!o||o.size===2)return
 const old=o.p
 const candidates=Array.from({length:96},(_,i)=>i).filter(p=>p<88&&p%8<7)
 candidates.sort((a,b)=>Math.hypot(X(a)-X(old),Y(a)-Y(old))-Math.hypot(X(b)-X(old),Y(b)-Y(old)))
 for(const p of candidates){
  const copy={...o,p,size:2,compact:false},os=S.objects.slice()
  os[idx]=copy
  const all=os.flatMap(cells)
  if(new Set(all).size!==all.length||cells(copy).some(q=>q===91||q===92||people().some(a=>a.p===q)))continue
  if(os.every(m=>path(91,near(m),os))&&people().every(a=>path(a.p,[91],os))){
   Object.assign(o,copy);return
  }
 }
 // No safe space: preserve the old footprint until the player moves the station.
 o.compact=true
}
expandArmorBench()
splitStorage()
clearPaths()
function clearLine(a,b){
 const dx=b.x-a.x,dy=b.y-a.y,steps=Math.ceil(Math.hypot(dx,dy)/5)
 for(const o of S.objects){
  const l=X(o.p)-43,r=X(o.p)+(large(o)?97:43),u=Y(o.p)-39,d=Y(o.p)+(large(o)?98:39)
  if(Math.max(a.x,b.x)<l||Math.min(a.x,b.x)>r||Math.max(a.y,b.y)<u||Math.min(a.y,b.y)>d)continue
  for(let i=1;i<=steps;i++){
   const x=a.x+dx*i/steps,y=a.y+dy*i/steps
   if(x>l&&x<r&&y>u&&y<d)return false
  }
 }
 return true
}
function plan(a,ends){
 const route=path(a.p,ends)
 if(!route)return null
 let from=a,steps=route.map(p=>({p,x:X(p),y:Y(p)})),nodes=[]
 if(!steps.length)steps.push({p:a.p,x:X(a.p),y:Y(a.p)})
 while(steps.length){
  let i=steps.length-1
  while(i>0&&!clearLine(from,steps[i]))i--
  if(!clearLine(from,steps[i])&&from===a)nodes.push({p:a.p,x:X(a.p),y:Y(a.p)})
  from=steps[i];nodes.push(from);steps.splice(0,i+1)
 }
 return nodes
}
function move(a,target,dt,v=2.2){
 a.x??=X(a.p);a.y??=Y(a.p)
 if(a.target!==target||!a.route){
  const ends=target==='armorBin'?binAccess(true):target==='bin'?binAccess():typeof target=='string'?near(O(+target)):[target]
  a.route=plan(a,ends);a.target=target
  if(!a.route){a.walk=false;return false}
  if(target==='0'||target===String(armIndex())&&armIndex()>0){
   const dest=a.route.at(-1),dir=X(O(+target).p)>dest.x?1:-1,pt=workPoint(O(+target),dir)
   a.route.push({p:dest.p,x:pt.x-dir*46,y:pt.y+16})
  }
 }
 let distance=0,prev=a
 for(const node of a.route){
  distance+=Math.hypot(node.x-prev.x,node.y-prev.y)
  prev=node
 }
 let remaining=Rig.travel(a,dt,v*54,distance)
 while(a.route.length){
  let n=a.route[0],dx=n.x-a.x,dy=n.y-a.y,L=Math.hypot(dx,dy),ds=Math.min(L,remaining)
  a.walk=true;a.dist=(a.dist||0)+ds
  if(Math.abs(dx)>1)a.dir=Math.sign(dx)
  if(L>ds){
   a.x+=dx*ds/L;a.y+=dy*ds/L
   let cell=at(a.x,a.y)
   if(!S.objects.some(o=>cells(o).includes(cell)))a.p=cell
   return false
  }
  a.p=n.p;a.x=n.x;a.y=n.y;a.route.shift();remaining-=ds
 }
 a.walk=false
 if(typeof target=='string')a.dir=X(O(target==='armorBin'?armIndex():target==='bin'?0:+target).p)>=a.x?1:-1
 return true
}
// The output tray, a courier, and the destination never own the same item simultaneously.
if(!S.output){
 S.output=S.stuck?[S.stuck]:[]
 delete S.stuck
 // Pre-update shelf trips still have their items in the chest.
 S.delivery=null
}
const courier=a=>a===S.worker?'worker':'hero'
// Each sales unit sells a fixed set of four products; the player does not assign slots.
const weaponSlots=[0,1,2,3]
function standSlots(o){return armorPages[o.ironRack?0:1]}
function fixedSlots(o){return o.armorRack?standSlots(o):weaponSlots}
function standardStand(o){return o.armorRack&&o.slots.every((id,i)=>id===standSlots(o)[i])}
function accepts(r,id){return r?.k===1&&(r.armorRack?(r.ironRack?!!equipmentBit(id):!!hides[id]):id>=0&&id<4)}
function migrateRacks(){
 let free=cap()-S.bag.length-(S.delivery?.goods||[]).filter(x=>x.dest===2).length
 for(const r of racks()){
  // Older saves used player-assigned slots. Move stocked items to their fixed place.
  const slots=[...fixedSlots(r)],items=[null,null,null,null],extra=[]
  r.items.forEach(it=>{
   const k=it?slots.indexOf(it.id):-1
   if(!it)return
   if(k>=0&&!items[k])items[k]=it
   else extra.push(it)
  })
  for(const it of extra){
   if(free>0){S.bag.push(it);free--}
   else{const k=items.indexOf(null);items[k]=it}
  }
  r.slots=slots;r.items=items;delete r.leatherSet
 }
 for(const x of S.delivery?.goods||[]){
  if(x.dest===2)continue
  const r=O(x.dest),k=accepts(r,x.it.id)?r.slots.indexOf(x.it.id):-1
  if(k>=0&&!r.items[k]&&!S.delivery.goods.some(y=>y!==x&&y.dest===x.dest&&y.slot===k))x.slot=k
  else{x.dest=free-- > 0||armIndex()<0?2:armIndex();delete x.slot}
 }
}
migrateRacks()
function reservedSlot(o,k){return S.delivery?.goods?.some(x=>x.dest===S.objects.indexOf(o)&&x.slot===k)}
function planGoods(source){
 const goods=[]
 let free=cap()-S.bag.length
 const items=source===2?S.bag:stock(source)
 for(let i=0;i<items.length&&goods.length<2;i++){
  const it=items[i]
  let found=false
  for(const r of racks()){
   if(!accepts(r,it.id))continue
   const dest=S.objects.indexOf(r)
   const slot=r.slots.findIndex((id,k)=>id===it.id&&!r.items[k]&&!goods.some(x=>x.dest===dest&&x.slot===k))
   if(slot<0)continue
   goods.push({i,dest,slot,it});found=true;break
  }
  if(!found&&source!==2&&free>0){goods.push({i,dest:2,it});free--}
 }
 return goods
}
function pendingReturn(){
 for(const r of racks()){
  const slot=r.items.findIndex((it,k)=>it&&it.id!==r.slots[k])
  if(slot>=0)return {source:S.objects.indexOf(r),slot}
 }
}
function jobForCourier(){
 for(const source of [0,armIndex()])if(source>=0&&stock(source).length&&(stock(source).length===2||!waiting(source))&&planGoods(source).length)return {source}
 if(planGoods(2).length)return {source:2}
 if(S.bag.length<cap())return pendingReturn()
}
function takeGoods(d){
 if(d.source===0||d.source===2||d.source===armIndex()){
  d.goods=planGoods(d.source)
  const src=d.source===2?S.bag:stock(d.source)
  for(const x of [...d.goods].reverse())src.splice(x.i,1)
 }else{
  const r=O(d.source),it=r.items[d.slot]
  if(!it||r.slots[d.slot]===it.id||S.bag.length>=cap())return false
  d.goods=[{it,dest:2}];r.items[d.slot]=null
 }
 if(!d.goods.length)return false
 d.goods.sort((a,b)=>Number(a.dest===2)-Number(b.dest===2))
 d.goods.forEach((x,i)=>x.hand=i)
 d.until=S.t+.32
 return true
}
function transport(a,dt){
 let d=S.delivery
 if(!d){
  const job=jobForCourier()
  if(!job)return false
  d=S.delivery={...job,role:courier(a)}
 }
 if(d.role!==courier(a))return false
 if(S.t<d.until)return true
 if(!d.goods){
  if(move(a,String(d.source),dt)){
   if((d.source===0||d.source===armIndex())&&S.t<(S.pickupAfter||0))return true
   if((d.source===0||d.source===armIndex())&&stock(d.source).length===1&&waiting(d.source)){S.delivery=null;return false}
   if(!takeGoods(d))S.delivery=null
   save();refresh()
  }
  return true
 }
 const x=d.goods[0]
 if(!move(a,String(x.dest),dt))return true
 if(x.dest===armIndex()){if(S.armor.length>=2)return true;S.armor.push(x.it)}
 else if(x.dest===2&&S.bag.length>=cap())return true
 else if(x.dest===2)S.bag.push(x.it)
 else O(x.dest).items[x.slot]=x.it
 d.goods.shift()
 if(!d.goods.length)S.delivery=null
 else d.until=S.t+.35
 save();refresh()
 return true
}
function cancel(i){if(!S.jobs[i]||S.jobs[i].run||S.jobs[i].picked)return;S.jobs.splice(i,1);save();refresh()}
function add(i){
 if(!known(i))return say(products[i]+' · '+(thresholds[i]-S.xp)+' üretim daha gerekli')
 const b=benchId(i)
 if(b<0)return
 if(waiting(b)>=2+O(b).l)return say('Sıra dolu')
 if(available(3)<hides[i])return say('Deri eksik · Tabakhaneye uğra')
 if(available(0)<cost[i])return say('Demir külçesi eksik · Kasabada madene uğra')
 if(available(1)<wood[i])return say('Odun eksik · Keresteciye uğra')
 S.jobs.push({id:i,time:0});save();refresh()
}
function complete(j){
 S.jobs.shift();if(j.id>=4)S.armorXP++;else S.xp++;if(j.id===3)S.spearXP++
 let q=Math.min(5,O(benchId(j.id)).l+Number(j.id===2)+(Math.random()<.12?0:1)+Number(Math.random()<Math.min(.8,(j.id>=4?S.armorXP:S.xp)/180))+Number(Math.random()<Math.min(.6,(j.id>=4?S.armorXP:S.xp)/370)))
 let it={id:j.id,q}
 stock(benchId(j.id)).push(it);S.pickupAfter=S.t+.55
 log(j.id<4&&[1,2,3].some(i=>thresholds[i]==S.xp)?products[thresholds.indexOf(S.xp)]+' açıldı':products[j.id]+' · '+grade[q])
 refresh()
}
const hireCost=20,pay=5
function hire(){
 if(S.worker||S.gold<hireCost)return
 S.gold-=hireCost;S.worker={p:92,dir:-1,paid:day(),walk:false}
 log('İşçi ekibe katıldı');refresh()
}
function fire(){
 if(!S.worker)return closeP()
 const paid=Math.min(due(),S.gold)
 S.gold-=paid
 // The smith takes over a delivery or supply run so carried goods are not lost.
 if(S.delivery?.role==='worker')S.delivery.role='hero'
 if(S.haul?.role==='worker')S.haul.role='hero'
 S.worker=null;clearPaths();closeP()
 log('İşçi işten çıkarıldı'+(paid?' · −'+paid+' altın':''));hud()
}
function due(){return S.worker?(day()-S.worker.paid)*pay:0}
function worker(dt){
 let a=S.worker
 if(!a)return
 a.walk=false
 if(S.delivery?.role==='worker'){transport(a,dt);return}
 if(due()&&!(S.haul?.role==='worker'&&S.haul.load)){
  if(S.haul?.role==='worker')S.haul=null
  if(town)return
  let h=S.hero
  if(Math.hypot((h.x??X(h.p))-(a.x??X(a.p)),(h.y??Y(h.p))-(a.y??Y(a.p)))>75){
   let route=path(a.p,neigh(h.p))
   if(route?.length){move(a,route.at(-1),dt);return}
   if(!route)return
  }
  if(S.gold<pay)return
  a.paid++;S.gold-=pay;a.dir=(S.hero.x??X(S.hero.p))>(a.x??X(a.p))?1:-1
  a.wait=S.t+1.25;log('İşçi maaşını aldı · −'+pay+' altın');refresh();return
 }
 if(S.t<(a.wait||0))return
 if(S.haul?.role==='worker'&&carrySupply(a,dt))return
 if(transport(a,dt))return
 if(!carrySupply(a,dt))move(a,'2',dt)
}
const impactTime=.69
let audioCtx,anvilSound
async function enableForgeAudio(){
 try{
  const AC=window.AudioContext||window.webkitAudioContext
  if(!AC)return
  if(!audioCtx||audioCtx.state==='closed'){
   audioCtx=new AC()
   anvilSound=null
  }
  if(audioCtx.state==='running'&&anvilSound)return true
  const resumed=audioCtx.resume()
  if(!anvilSound){
   anvilSound=fetch('assets/anvil.mp3').then(r=>r.arrayBuffer())
    .then(bytes=>audioCtx.decodeAudioData(bytes))
    .catch(()=>{anvilSound=null;return null})
  }
  await resumed
  return audioCtx.state==='running'
 }catch{return false}
}
for(const event of ['pointerdown','pointerup','touchend','click','keydown'])
 document.addEventListener(event,enableForgeAudio,{capture:true,passive:true})
function restoreAudio(){
 if(audioCtx&&!document.hidden&&audioCtx.state!=='running')enableForgeAudio()
}
document.addEventListener('visibilitychange',restoreAudio)
window.addEventListener('pageshow',restoreAudio)
async function previewAudio(){
 const warn=()=>say(lang==='tr'?'Ses başlatılamadı':'Audio unavailable')
 const ready=await Promise.race([enableForgeAudio(),new Promise(resolve=>setTimeout(()=>resolve(false),1500))])
 if(!ready)return warn()
 if(!await hitAnvil(true))warn()
 setTimeout(()=>{if(!document.hidden)Sale.sound(audioCtx)},600)
}
async function hitAnvil(preview=false){
 if(audioCtx?.state!=='running'||!anvilSound)return
 const buffer=await anvilSound
 if(!buffer||document.hidden||(!preview&&(stop||town))||audioCtx.state!=='running')return
 const src=audioCtx.createBufferSource()
 src.buffer=buffer
 src.playbackRate.value=.95+Math.random()*.1
 src.connect(audioCtx.destination)
 src.start()
 return true
}
function player(dt){
 let a=S.hero,j=S.jobs[0]

 a.walk=false
 if(town)return
 if(j?.run){
  const impact=Math.floor(j.time-impactTime)+1+impactTime
  const before=j.time
  j.time+=dt
  if(before<impact&&j.time>=impact)hitAnvil()
  if(j.time>=dur[j.id])complete(j)
  return
 }
 if(S.haul?.role==='hero'&&!S.haul.load&&ready(j))S.haul=null
 if(S.haul?.role==='hero'&&carrySupply(a,dt))return
 if(S.delivery?.role==='hero'){transport(a,dt);return}
 if(!j?.picked&&(!S.worker||due())&&transport(a,dt))return
 if(j&&stock(benchId(j.id)).length>=2){if(manual!=null&&move(a,manual,dt))manual=null;return}
 if(j&&!ready(j)){
  if(!S.worker||due())carrySupply(a,dt)
  return
 }

 if(!j?.picked&&manual!=null){if(move(a,manual,dt))manual=null;return}
 if(!j&&(!S.worker||due())){carrySupply(a,dt);return}
 if(j&&move(a,String(benchId(j.id)),dt)){
  const bench=O(benchId(j.id)),bin=materials(j.id>=4)
  if(!j.picked)for(const i of [0,1,3])if(need(j.id,i))bin[i]-=need(j.id,i)
  a.dir=X(bench.p)+(large(bench)?27:0)>a.x?1:-1
  j.run=true;refresh();save()
 }
}
function customers(dt){
 if(S.t>=S.next){
 let type=night()&&Math.random()<.68?2:Math.floor(Math.random()*3),choices=racks().filter(o=>o.items.some((it,k)=>it&&accepts(o,it.id)&&o.slots[k]===it.id)),r=choices[Math.floor(Math.random()*choices.length)]||O(1)
 // In this first fitting trial the Human is the customer for stocked iron gear.
 if(r.items.some((it,k)=>it&&equipmentBit(it.id)&&it.id===r.slots[k]))type=2
 S.vis.push({p:91,dir:1,type,gear:type===2?initialGear(r):0,shop:S.objects.indexOf(r),wait:5+Math.random()*3,budget:24+type*24+Math.random()*50})
 const popularity=Math.min(1,S.sales/120+S.sold.filter(Boolean).length*.05)
 S.next=S.t+(night()?38+14*Math.random():22+10*Math.random())-popularity*(night()?6:4)
 }
 S.vis=S.vis.filter(a=>{
 if(a.receipt&&S.t-a.receipt.at<Sale.duration)return true
 const pace=Rig.skins[a.type+1].gait.pace
 if(a.receipt&&a.type===2&&a.receipt.ids.some(equipmentBit)){
  for(const id of a.receipt.ids)a.gear=(a.gear||0)|equipmentBit(id)
  delete a.receipt
 }
 if(a.leave)return !move(a,92,dt,1.6*pace)
 if(!move(a,String(a.shop),dt,1.7*pace))return true
 a.inspectAt??=S.t
 a.wait-=dt;if(a.wait>0)return true
 let r=O(a.shop),sum=0,count=0
 const ids=[]
 // One purchase decision per visit, independent of duplicate slots.
 let interest=S.sales===0?1:[.58,.70,.83][a.type]
 if(Math.random()>interest){a.leave=true;return true}
 for(let k=0;k<4;k++){let it=r.items[k];if(!it||!accepts(r,it.id)||it.id!==r.slots[k])continue
 if(equipmentBit(it.id)&&(a.type!==2||((a.gear||0)&equipmentBit(it.id))||ids.includes(it.id)))continue
 if(ids.length&&!!equipmentBit(ids[0])!==!!equipmentBit(it.id))continue
 if(hides[it.id]&&ids.includes(it.id))continue
 let v=price(it);if(v>a.budget)continue
 ids.push(it.id);a.budget-=v;sum+=v;S.sales++;S.sold[it.id]++;S.rep[a.type]++;r.items[k]=null
 count++;if(count>=2||!a.type||S.sales<10||Math.random()>(a.type===2?.20:.08))break}
 a.leave=true
 if(sum){
  S.gold=money(S.gold+sum)
  a.receipt={ids,sum,at:S.t}
  log(groups[a.type]+' · Satış tamamlandı')
  refresh()
  if(!town&&!document.hidden&&!stop)Sale.sound(audioCtx)
 }
 return true})
}
function visit(){
 S.due??=S.t+75+Math.random()*45
 if(S.t>=S.due){
 let id=Math.floor(Math.random()*4)
 S.vendor={id,left:3+Math.floor(Math.random()*6),end:S.t+35}
 S.due=S.vendor.end+120+Math.random()*90
 say('Tüccar geldi · '+res[id]);save()
 }
}
function tick(dt){S.t+=dt;visit();worker(dt);player(dt);customers(dt);for(const a of people())Rig.advance(a,dt);if(panel==='trade'&&!trade())closeP();if(S.t-lastSave>2){save();lastSave=S.t}}
function closeP(){$('chest').hidden=true;$('craft').hidden=true;panel='';$('shade').hidden=true;save()}
$('shade').onclick=e=>{if(e.target===$('shade'))closeP()}
function openP(p,i=obj){if(p=='bag')bagPage=0;panel=p;obj=i;slot=0;refresh()}
const btn=(txt,act,cl='',off=false)=>'<button class="'+cl+'" onclick="'+act+'" '+(off?'disabled':'')+'>'+txt+'</button>',img=k=>'<img src="assets/'+k+(['leather','store3'].includes(k)?'.svg':'.webp')+'">',row=(a,b,c)=>'<div class=row><div>'+a+'<small>'+b+'</small></div>'+c+'</div>',paragraph=t=>'<p>'+t+'</p>',wide=(t,f)=>btn(t,f,'wide')
function info(it){return '<span style="color:'+colors[it.q]+'">'+grade[it.q]+'</span>'}
function upgrade(){let o=O(obj),v=45*(1+o.l);if(o.l<2&&S.gold>=v){S.gold=money(S.gold-v);o.l++;save();refresh()}}

function buy(i,n){
 if(panel=='trade'){
  if(!trade())return closeP()
  if(i!==S.vendor.id||n!==S.vendor.left)return say('Yalnızca tüm parti alınabilir')
 }
 let v=n*(rates[i]-(panel=='trade'?1:0));if(v>S.gold)return say('Altın yetersiz')
 if(S.m[i]+n>maxM(i))return say(res[i]+' kasasında yer yok')
 supply(i,n);S.gold=money(S.gold-v);S.bought+=n
 if(panel=='trade'){S.vendor.left-=n;if(!S.vendor.left){closeP();hud();say('Tüccarın stoğu tükendi');return}}
 save();refresh();say('+'+n+' '+res[i].toLowerCase())}
function bank(){if(!S.loan){S.gold=money(S.gold+50);S.loan=50;S.borrowDay=day()}else if(S.gold>=loan()){S.gold=money(S.gold-loan());S.loan=0}else return say('Altın yetersiz');refresh();save()}
function productIcon(i){return '<img class="prod p'+i+'" src="assets/'+icon(i)+(i>=3?'.svg':'.webp')+'" alt="'+products[i]+'">'}
function ticket(j,i){
 let icon=tr(productIcon(j.id))
 return j.run||j.picked?'<span class="ticket active" title="'+tr('Üretiliyor')+'" >'+icon+'</span>':'<button class="ticket" aria-label="'+tr(products[j.id]+' iptal')+'" onclick="cancel('+i+')">'+icon+'<i>×</i></button>'
}
function bars(n){
 const b='<path d="M1 10L4 4L17 1L22 4L23 9L8 14Z" fill="#92939e" stroke="#282335"/><path d="M4 4L17 1L22 4L9 8Z" fill="#f9f4ea"/><path d="M9 8L22 4L23 9L8 14Z" fill="#75798a"/><path d="M2 10L4 5L9 8L8 13Z" fill="#c2bfd0"/>'
 return n==5?'<svg class="heap" viewBox="0 0 58 38">'+[[0,19],[16,21],[32,18],[8,8],[24,6]].map(([x,y])=>'<g transform="translate('+x+' '+y+')">'+b+'</g>').join('')+'</svg>':('<svg viewBox="0 0 24 15">'+b+'</svg>').repeat(n)
}
// A page is four recipes. Extra weapon pages can be added without changing the menu.
const weaponPages=[[0,1,2,3]]
const recipePage={weapon:0,armor:0}
function changeRecipePage(page){
 const o=O(obj)
 if(panel!=='forge'||!o)return
 recipePage[o.k===4?'armor':'weapon']=page
 forge(o)
}
function forge(o){
 const el=$('craft'),armor=o.k===4,pages=armor?armorPages:weaponPages
 const page=recipePage[armor?'armor':'weapon']
 el.hidden=false;$('shade').hidden=true
 el.classList.toggle('armor',armor)
 const tabs=pages.length>1?'<div class="materialTabs">'+pages.map((_,i)=>{
  const material=armor?['54d12','leather'][i]:null
  const label=material?['Demir','Deri'][i]:String(i+1)
  return '<button aria-label="'+label+'" aria-pressed="'+(page===i)+'" onclick="changeRecipePage('+i+')">'+(material?img(material):label)+'</button>'
 }).join('')+'</div>':''
 const recipes=pages[page].map(i=>{
  const missing=available(0)<cost[i]||available(1)<wood[i]||available(3)<hides[i]
  const label=hides[i]?hides[i]+' deri':cost[i]+' demir'+(wood[i]?' ve '+wood[i]+' odun':'')
  const materials=hides[i]?img('leather').repeat(hides[i]):bars(cost[i])+img('54d13').repeat(wood[i])
  return '<button aria-label="'+products[i]+' · '+label+'" class="'+(known(i)?'':'sealed')+'" onclick="add('+i+')">'+productIcon(i)+'<span class="need '+(missing?'missing':'')+'">'+materials+'</span>'+(known(i)?'':'<small>🔒 '+S.xp+'/'+thresholds[i]+'</small>')+'</button>'
 }).join('')
 el.innerHTML=tr(tabs+recipes+`<div class="tools"><button aria-label="Tezgah ayrıntıları" onclick="openP('upgrade',obj)">⚙</button><button aria-label="Üretimi kapat" onclick="closeP()">×</button></div>`)
 hud()
}
let bagPage=0
function inspectItem(i){
 const it=S.bag[i]
 if(it)say(products[it.id]+' · '+grade[it.q])
}
function chest(o){
 const el=$('chest'), pages=Math.ceil(cap()/12)
 el.hidden=false;$('shade').hidden=true
 el.style.left=Math.min(72,Math.max(28,X(o.p)/5.4))+'%'
 const above=Y(o.p)>530
 el.style.top=(Y(o.p)+(above?-58:32))/9.6+'%'
 el.style.transform=above?'translate(-50%,-100%)':'translateX(-50%)'
 let html='<div class=line><button aria-label="Kasayı yönet" onclick="openP(\'storage\',2)">⚙</button>'
 if(pages>1)html+=btn('‹','bagPage--;refresh()','',bagPage===0)
 html+='<b>'+S.bag.length+'/'+cap()+(pages>1?' · '+(bagPage+1)+'/'+pages:'')+'</b>'
 if(pages>1)html+=btn('›','bagPage++;refresh()','',bagPage===pages-1)
 html+='<button aria-label="Kapat" onclick="closeP()">×</button></div><div id=cells>'
 for(let k=0;k<12;k++){
 const i=bagPage*12+k,it=S.bag[i]
 html+=it?'<button aria-label="'+products[it.id]+' · '+grade[it.q]+'" style="--quality:'+colors[it.q]+'" onclick="inspectItem('+i+')">'+productIcon(it.id)+'</button>':i<cap()?'<span></span>':'<span class=void></span>'
 }
 el.innerHTML=tr(html+'</div>');hud()
}
function refresh(){
 if(!panel)return
 let o=O(obj),html='',title=names[o.k],bag=()=>S.bag.filter(it=>accepts(o,it.id)).map(it=>row(products[it.id],info(it),'')).join('')||paragraph('Kasa boş.'),up=()=>o.l<2?wide('Geliştir · '+45*(o.l+1)+' altın','upgrade()'):''
 $('craft').hidden=panel!='forge';$('chest').hidden=panel!='bag';if(panel=='bag')return chest(o)
 if(panel=='forge'){$('shade').hidden=true;return forge(o)}
 if(panel==='build'){
  title=lang==='tr'?'İnşa':'Build'
  html=buildMenu()
 }else if(panel==='fitting'){
  title='Human · Erkek'
  html='<canvas id="fitView" width="600" height="530"></canvas><div class="fitGrid">'+metalIcons.map((_,i)=>btn(productIcon(i+5)+'<br>'+products[i+5],'togglePiece('+i+')',fitGear&(1<<i)?'hot':'')).join('')+'</div><div class="tabs">'+btn('Kumaş','fitGear=0;refresh()')+btn(fitWalk?'Bekle':'Yürü','fitWalk=!fitWalk;refresh()')+btn('Tam takım','fitGear=15;refresh()')+'</div>'
 }else if(panel=='settings'){
 title='Ayarlar';html=wide(lang==='tr'?'Ses dene · Çekiç ve altın':'Test sound · Hammer and coins','previewAudio()')+wide('Human · Ekipman denemesi',"openP('fitting')")+paragraph('Dil')+['en','tr'].map((l,i)=>btn(i?'Türkçe':'English',"setLang('"+l+"')",'wide '+(lang===l?'hot':''))).join('')+wide('Yardım',"openP('help')")
 }else if(panel=='upgrade'&&o.k===4){
 const bin=materials(true)
 html=paragraph('Zırh kasası · '+bin[0]+'/18 demir · '+bin[3]+'/12 deri')+
  paragraph('Sıra '+waiting(obj)+'/'+(2+o.l)+' · '+S.armor.length+'/2')+
  (o.compact?paragraph('Tezgâhı 2×2 alana taşı'):'')+
  armorPages[recipePage.armor].map(i=>row(productIcon(i)+' '+products[i],dur[i]+' sn',hides[i]?hides[i]+' deri':cost[i]+' demir')).join('')+up()+wide('Üretime dön',"openP('forge',obj)")
 }else if(panel=='upgrade'){
 html=paragraph('Örste hazır · '+S.output.length+'/2')+benchStatus()+paragraph('Sıra '+waiting(0)+'/'+queueMax()+' · '+S.xp+' üretim')+products.slice(0,4).map((p,i)=>row(productIcon(i)+' '+p,dur[i]+' sn',known(i)?'Açık':S.xp+'/'+thresholds[i])).join('')+up()+wide('Üretime dön',"openP('forge',0)")
 }else if(panel=='storage'){html=paragraph(S.bag.length+' / '+cap()+' ürün · Ürünler kendi raflarına taşınır.')+wide('Yuvalara dön',"openP('bag',2)")+up()+(armIndex()<0?wide('Zırh tezgahı · 4 odun','newRack(true)'):'')+wide('Silah rafı · 4 odun','newRack()')+wide('Deri zırh standı · 4 odun','newRack(false,true)')+wide('Demir zırh rafı · 4 odun','newRack(false,true,true)')}
 else if(panel=='mat'){
  const i=o.mat
  title=['Demir kasası','Odun istifliği','Ot sepeti','Deri kasası'][i]
  html=row(img('store'+i)+' '+res[i],(lang==='en'?'Chest · Level '+(o.l+1):'Kasa · '+(o.l+1)+'. seviye'),S.m[i]+' / '+maxM(i))+
  (i<2?paragraph('Örs · '+S.bench[i]+' / '+limits[i]+' &nbsp; · &nbsp; Yolda '+(S.haul?.load?.[i]||0)+' &nbsp; · &nbsp; Ayrılan '+held(i)):'')+
  ((i===0||i===3)&&armIndex()>=0?paragraph('Zırh kasası · '+materials(true)[i]+' / '+armorLimits[i]):'')+
  paragraph('Kullanılabilir toplam · '+available(i))+(i===3&&armIndex()<0?wide('Zırh tezgahı · 4 odun','newRack(true)'):'')+up()
 }
 else if(panel=='book'){
 title='Ustanın defteri'
 html=paragraph('Gün '+day()+' · '+S.sales+' satış · '+(S.xp+S.armorXP)+' üretim')+(S.worker?paragraph('Düz işçi · Günlük '+pay+' altın · Bekleyen maaş '+due()+' altın'):'')+row('Silah ustalığı',S.xp+' XP','Sv. '+(1+Math.floor(S.xp/20)))+row('Kılıç ustalığı',(S.xp-S.spearXP)*3+' XP','Sv. '+(1+Math.floor((S.xp-S.spearXP)/6)))+row('Mızrak ustalığı',S.spearXP*3+' XP','Sv. '+(1+Math.floor(S.spearXP/6)))+row('Zırh ustalığı',S.armorXP+' XP','Sv. '+(1+Math.floor(S.armorXP/20)))+row('Tüccarlık',S.sales*2+' XP','Sv. '+(1+Math.floor(S.sales/8)))+paragraph('İtibar · '+groups.map((r,i)=>r+' '+S.rep[i]).join(' / '))+S.log.map(paragraph).join('')+paragraph(stored?'Bu tarayıcıya otomatik kaydedilir.':'Tarayıcı kayda izin vermedi.')+wide('Yeni oyun','openP(\'reset\')')}
 else if(panel=='reset'){title='Kayıt silinsin mi?';html=paragraph('Yeni oyun mevcut dükkânın yerine geçer.')+wide('Evet, sıfırla','resetGame()')}
 else if(panel=='help'){title='İlk satışın';html=paragraph('1. Örse dokun ve ilk simgeden Kısa Kılıç üret. Büyük külçe yığını beş demirdir. İlk raf yuvası hazır.')+paragraph('2. Her raf kendi ürünlerini satar: silah rafı kılıç ve mızrak, demir standı demir zırh, deri standı deri zırh. Ürünler kendiliğinden rafa taşınır. Müşteriler otomatik ödeme yapar.')+paragraph('3. Kırmızı kasa ürünler içindir. Demir, odun, deri ve şifalı ot ayrı kasalarda tutulur. Kapıdan kasabaya çıkıp madenden külçe ve keresteciden odun al.')+paragraph('4. Eşyayı taşımak için basılı tut. Zemine dokunarak yürü. Bekleyen üretimi örs üstündeki simgeden iptal et.')+paragraph('Örste iki ürün birikince ya da sıra boşalınca ürünler taşınır. Örste 8 demirden veya 2 odundan az kaldığında ikmal yapılır. Üst çubukta kasalar, taşınan ve örsteki kullanılabilir toplam görünür. Kasabada satış sürer. Defter, yardım ve yerleşim açıkken zaman durur.')+paragraph('Zırh tezgâhı ve demir zırh standı sol alttaki inşa menüsünde.')+wide('Anladım','closeP()')}
 else if(panel=='saloon'){
 title='Han'
 html=row('<b>◆</b> Düz işçi','Tezgâhlara malzeme, satış raflarına ürün taşır.','')+paragraph('İşe alım · '+hireCost+' altın &nbsp; • &nbsp; Günlük ücret · '+pay+' altın')+paragraph('Her yeni gün yanına gelip ücretini alır. Kasabadaysan dönüşünü bekler. Ücreti ödenene kadar çalışmaz.')+(S.worker?paragraph('Ekibinde · Bekleyen maaş '+due()+' altın'):btn('İşe al · '+hireCost+' altın','hire()','wide hot',S.gold<hireCost))
 }
 else if(panel=='worker'){title='Düz işçi';html=paragraph('Tezgâhlara malzeme, satış raflarına ürün taşır.')+paragraph('Günlük ücret · '+pay+' altın · Bekleyen maaş '+due()+' altın')+wide('İşten çıkar',"openP('fire')")}
 else if(panel=='fire'){title='İşçi çıkarılsın mı?';html=paragraph('Bekleyen maaş altının yettiği kadar ödenir. Taşıdığı yükü usta devralır.')+btn('Evet, işten çıkar','fire()','wide hot')+wide('Vazgeç',"openP('worker')")}
 else if(panel=='bank'){title='Kasaba bankası';html=paragraph('50 altın borç · Her yeni gün 5 altın basit faiz.')+wide(S.loan?'Borcu kapat · '+loan():'50 altın al','bank()')}
 else {let tr=panel=='trade';title=tr?'Gezgin tüccar':places[obj];let material=tr?S.vendor.id:obj;html=paragraph(res[material]+' · Kasada '+S.m[material]+' / '+maxM(material))
 if(tr&&S.vendor){
 let {id,left}=S.vendor,costAll=left*[2,1,1,3][id],room=maxM(id)-S.m[id]
 html+=row(img(matIcon(id))+' '+res[id],'Tek parti · '+left+' adet',costAll+' altın')+btn('Tümünü al · '+costAll+' altın','buy('+id+','+left+')','wide hot',costAll>S.gold||left>room)
 if(costAll>S.gold||left>room)html+=paragraph(left>room?'Sandıkta yeterli yer yok.':'Altın yetersiz.')
 }else res.forEach((r,i)=>{if(obj==i)html+=row(img(matIcon(i))+' '+r,rates[i]+' altın / adet · Stok '+available(i),btn('+1','buy('+i+',1)')+btn('+5','buy('+i+',5)','hot'))})}
 $('shade').hidden=false;$('title').textContent=tr(title);$('body').innerHTML=panel==='build'?html:tr(html);hud()
}
function resetGame(){S=fresh();town=false;stop=false;speed=1;manual=null;lastSave=0;closeP();hud()}
function buildTown(){
$('town').innerHTML=places.map((p,i)=>'<button style="left:'+[26,74,26,50,74][i]+'%;top:'+ [38,38,74,62,74][i]+'%" onclick="openP(\''+(i==4?'bank':'shop')+'\','+i+')">'+tr(p)+'</button>').join('')
$('town').innerHTML+=`<button style="left:50%;top:53%" onclick="openP('saloon',0)">`+tr('Han')+`</button>`
}
labels()
function exitTown(){town=!town;manual=null;closeP();hud()}
function hud(){
 S.m.forEach((v,i)=>{$('m'+i).textContent=available(i)})
 $('clock').style.setProperty('--turn',(S.t%360)+'deg')
 $('clock').setAttribute('aria-label',tr('Gün '+day()+' · '+(night()?'Gece':'Gündüz')))
 $('clock').textContent=night()?'☾':'☀'
 $('gold').textContent=fmt(S.gold);$('stat').textContent=tr(fmt(S.gold)+' altın'+(locked()?' · Zaman durdu':''))
 $('build').hidden=town
 $('pause').textContent=stop?'▶':'❚❚';$('rate').textContent=speed+'×';$('town').hidden=!town;$('door').textContent=tr(town?'Dükkâna dön':'Kasaba ›')
 if(trade())$('merchant').textContent=tr('Tüccar · '+res[S.vendor.id]+' · '+S.vendor.left+' adet · '+Math.ceil(S.vendor.end-S.t)+' sn');$('merchant').hidden=town||!trade()||!!edit
 $('note').textContent=tr(edit?'Yeşil alana dokun, ardından onayla':stop?'Zaman durdu':town?'Kasabada satışlar sürüyor':due()?'İşçi maaş bekliyor · '+due()+' altın':S.delivery?'Ürün taşınıyor':S.armor.length===2?'Zırh tezgahı dolu':S.output.length===2?(planGoods(0).length?'Örste iki ürün hazır':'Örs dolu · Rafta veya kasada yer aç'):S.haul&&!S.jobs[0]?.run?(S.haul.role==='worker'?'İşçi':'Usta')+(S.haul.armor?' · Zırh ikmali':' · Örs ikmali'):S.jobs.length?(S.jobs[0].picked&&!S.jobs[0].run?(S.jobs[0].id>=5?'Demir taşıyor':'Deri taşıyor'):S.jobs[0].run?'Üretiliyor · '+Math.ceil(dur[S.jobs[0].id]-S.jobs[0].time)+' sn':'Tezgaha gidiliyor'):S.xp+S.armorXP==0?'İlk üretim için örse dokun':available(0)<2||available(1)<1?'Eksik malzemeler için kasabaya git':!S.sales?'İlk müşteriyi bekle':'')
 let q=town||edit?'':S.jobs.map((j,i)=>j.run||j.id>=4?'':ticket(j,i)).join('')
 const aq=$('aq')
 if(armIndex()>0){
 const p=O(armIndex()).p,h=town||edit?'':S.jobs.map((j,i)=>j.run||j.id<4?'':ticket(j,i)).join('')
 if(aq._h!==h){aq.innerHTML=h;aq._h=h}
 aq.style.left=Math.min(84,Math.max(16,(X(p)+27)/5.4))+'%';aq.style.top=(Y(p)-54)/9.6+'%'
 }else {aq.innerHTML='';aq._h=''}
 if(lastQ!==q){$('q').innerHTML=q;lastQ=q}
 $('q').style.left=Math.max(26,Math.min(74,(X(O(0).p)+27)/5.4))+'%';$('q').style.top=(O(0).p<8?Y(O(0).p)+132:Y(O(0).p)-49)/9.6+'%'
 if(performance.now()>toastEnd)$('msg').textContent=''
}
function valid(p){
 let o={...edit.o,p},os=S.objects.slice();os[edit.i]=o
 if(p<0||p>=96||large(o)&&(p%8==7||p>=88))return false
 let block=os.flatMap(cells)
 if(S.jobs[0]?.run&&block.includes(S.hero.p))return false
 if(new Set(block).size<block.length||block.some(c=>[91,92,...people().map(a=>a.p)].includes(c)))return false
 return os.every(m=>path(91,near(m),os))&&people().every(a=>path(a.p,[91],os))
}
function startEdit(i,o){
 if((S.jobs[0]?.run||S.jobs[0]?.picked)&&i===benchId(S.jobs[0].id))return say('Üretim bitince tezgahı taşı')
 closeP();edit={i,o:o.k===4?{...o,compact:false,size:2}:{...o},p:o.p};$('edit').hidden=false
 document.querySelector('footer').hidden=true;document.querySelector('header').hidden=true
 edit.valid=Array.from({length:96},(_,p)=>!!valid(p));selectSpot(o.compact?-1:o.p)
}
function buildMenu(){
 const trMode=lang==='tr',woodCount=available(1),built=armIndex()>=0
 const label=(tr,en)=>trMode?tr:en
 const show=(image,title,detail,action,placed=false)=>{
  const cost=placed?label('Kurulu','Built'):label('4 odun','4 wood')
  return btn('<img alt="" src="assets/'+image+'"><span><b>'+title+'</b><small>'+detail+'</small></span><em>'+cost+'</em>',action,'',placed||woodCount<4)
 }
 const note=woodCount<4?label('Keresteciden odun al.','Buy wood at the lumberyard.'):label('Bir eşya seç, yeşil alana dokun ve onayla.','Choose an item, tap a green tile and confirm.')
 return paragraph(label('Odun','Wood')+' · '+woodCount)+'<div class="buildList">'+
  show('armbench.svg',label('Zırh tezgâhı','Armor bench'),label('2×2 · Deri ve demir zırh üret.','2×2 · Craft leather and iron armor.'),'newRack(true)',built)+
  show('stand.svg',label('Demir zırh standı','Iron armor stand'),label('Miğfer, gövde, bot ve eldiven sat.','Sell helmets, armor, boots and gauntlets.'),'newRack(false,true,true)')+
  show('stand.svg',label('Deri zırh standı','Leather armor stand'),label('Dört deri parçasını sat.','Sell all four leather pieces.'),'newRack(false,true)')+
  show('3411.webp',label('Silah rafı','Weapon rack'),label('Kılıç ve mızrak sat.','Sell swords and spears.'),'newRack()')+
  '</div>'+paragraph(note)
}
function newRack(armor=false,armorRack=false,ironRack=false){
 if(armor&&armIndex()>=0)return
 if(available(1)<4)return say('Keresteciden 4 odun al')
 startEdit(S.objects.length,armor?{k:4,p:-1,l:0,size:2}:{k:1,armorRack,ironRack,p:-1,l:0,slots:ironRack?[...armorPages[0]]:armorRack?[...armorPages[1]]:[...weaponSlots],items:[null,null,null,null]})
}
function selectSpot(p){
 edit.p=p;$('ok').disabled=!edit.valid[p]
 $('edit').style.left=p<0?'50%':Math.min(82,Math.max(18,X(p)/5.4))+'%'
 $('edit').style.top=p<0?'15%':(Y(p)-64)/9.6+'%'
}
function rotate(){edit.o.rot=!edit.o.rot; say(edit.o.rot?'Dikey':'Yatay')}
function endEdit(ok){
 if(ok){if(!edit.valid[edit.p])return;if(edit.i==S.objects.length){
 if(S.m[1]+S.bench[1]<4)return say('Taşıma bitince tekrar dene')
 const n=Math.min(S.m[1],4);S.m[1]-=n;S.bench[1]-=4-n
 }
 S.objects[edit.i]={...edit.o,p:edit.p};manual=null;clearPaths()}
 edit=null;$('edit').hidden=true;document.querySelector('header').hidden=false;document.querySelector('footer').hidden=false;save();hud()
}
function onWorker(x,y){
 const a=S.worker
 if(!a||town)return false
 const ax=a.x??X(a.p),ay=(a.y??Y(a.p))+18
 return Math.abs(x-ax)<28&&y>ay-118&&y<ay+10
}
function point(e){let r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*540/r.width,(e.clientY-r.top)*960/r.height]}
function hit(x,y){
 return S.objects.findIndex(o=>cells(o).includes(at(x,y))&&x>=54&&x<486||Math.abs(x-X(o.p))<27&&Math.abs(y-Y(o.p)+11)<33)
}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onpointerdown=e=>{
 let [x,y]=point(e),w=!edit&&onWorker(x,y),i=w?-1:hit(x,y);canvas.setPointerCapture(e.pointerId)
 press={x,y,i,w}
 if(!edit&&i>=0)press.timer=setTimeout(()=>{if(press){startEdit(i,O(i));press.long=true}},480)
}
canvas.onpointermove=e=>{if(!press)return;let [x,y]=point(e);if(Math.hypot(x-press.x,y-press.y)>10){clearTimeout(press.timer);press.drag=true;if(edit&&x>=54&&x<486&&y>=166&&y<874)selectSpot(at(x,y))}}
canvas.onpointercancel=()=>{clearTimeout(press?.timer);press=null}
canvas.onpointerup=e=>{
 if(!press)return
 let {x,y,i,w,long,drag}=press;canvas.onpointercancel()
 if(drag||long)return
 let p=at(x,y)
 if(edit){if(x>=54&&x<486&&y>=166&&y<874)selectSpot(p);return}
 if(w){closeP();return openP('worker')}
 if(panel=='bag'&&i===2)return closeP()
 if(panel=='bag'){closeP();if(i<0)return}
 if(panel=='forge'&&i===obj)return closeP()
 if(panel=='forge')closeP()
 // Sales units open nothing on tap. Holding still moves them.
 if(i>=0&&O(i).k===1)return
 if(i>=0){openP(['forge',null,'bag','mat','forge'][O(i).k],i);return}
 if(y>=874&&Math.abs(x-270)<80)return exitTown()
 if(x>=54&&x<486&&p>=0&&p<96){if(path(S.hero.p,[p])){manual=p;if(S.jobs[0]?.run)say('İş bitince yürüyecek')}}
}
function shadow(x,y,w,h){g.save();g.translate(x,y);g.scale(w,h);let f=g.createRadialGradient(0,0,.1,0,0,1);f.addColorStop(0,'#2b1009ac');f.addColorStop(1,'#32110600');g.fillStyle=f;g.fillRect(-1,-1,2,2);g.restore()}
function station(o){
 // Coordinates follow the top of the original anvil sprite, independently of its old stand.
 const skin=art['8bd0']
 shadow(0,-50,54,12)
 g.save()
 g.translate(-49.5,-100);g.scale(99/227,44/127)
 const contour=new Path2D('M0 0H227V47L173 51L158 65L160 82L176 86L182 127H154L151 121Q120 111 92 121L88 127H60L67 86L81 82L78 70L0 65Z')
 g.clip(contour)
 if(o.l===1)g.filter='brightness(1.17) saturate(.54)'
 if(o.l===2)g.filter='brightness(1.25) sepia(.44)'
 g.drawImage(skin,0,0);g.restore()
 g.drawImage(art.bin,-50,-42,100,43)
 g.fillStyle='#331d13';g.fillRect(-49,-57,98,17)
 for(let i=0;i<2;i++){
  const left=-47+i*48,it=S.output[i]
  g.fillStyle='#170e0a';g.fillRect(left,-56,45,14)
  g.strokeStyle=it?colors[it.q]:'#775139';g.lineWidth=1.2;g.strokeRect(left,-56,45,14)
  if(it)g.drawImage(art[icon(it.id)],left+2,-56,Math.min(41,35+3*it.id),14)
 }
 for(let i=0;i<2;i++){
  const f=S.bench[i]/limits[i],x=i?21:-21
  if(f>0){
   const w=16+21*f,h=11+19*f
   g.drawImage(art['54d'+(12+i)],x-w/2,-15-h,w,h)
  }
  g.fillStyle='#271912';g.fillRect(x-17,-10,34,5)
  g.fillStyle=S.bench[i]<triggers[i]?'#ff854d':'#aada81';g.fillRect(x-16,-9,Math.round(32*f),3)
  if(S.bench[i]<triggers[i]){
   g.fillStyle='#8c2e15';g.beginPath();g.arc(x+14,-28,7,0,Math.PI*2);g.fill()
   g.textAlign='center';g.fillStyle='#ffec99';g.font='bold 12px system-ui';g.fillText('!',x+14,-24)
  }
 }
}
// Dedicated front-facing layers in one 60 × 100 coordinate system.
// The shop icons remain independent of the mannequin's anatomy.
const standParts=[[0,-84],[0,-54],[0,-23],[22,-41]]
const standLayers=new Map()
function standLayer(material,part){
 const key=material+':'+part
 if(standLayers.has(key))return standLayers.get(key)
 const canvas=document.createElement('canvas')
 canvas.width=240;canvas.height=400
 const c=canvas.getContext('2d')
 c.scale(4,4);c.lineJoin='round';c.lineCap='round'
 const steel=material==='iron'
 const edge=steel?'#261f32':'#381a0e'
 function gradient(x,w,colors){
  const fill=c.createLinearGradient(x,0,x+w,3)
  colors.forEach((v,i)=>fill.addColorStop(i/(colors.length-1),v))
  return fill
 }
 const oak=gradient(12,36,['#61311b','#c77c38','#f6b458','#92461c','#53260e'])
 const brass=gradient(17,26,['#995522','#ffdc76','#ba712a'])
 const trim=steel?'#f3c45e':'#f5b659'
 const dark=steel?'#4b465e':'#69321b'
 const light=steel?'#fff4d9':'#f7bd72'
 const finish=(x,w)=>gradient(x,w,steel?
  ['#474056','#9ea2b2','#fff4d9','#a4abc2','#676780','#383445']:
  ['#592616','#a84e24','#df8940','#b45b26','#7f351a','#4b2013'])
 function shape(d,fill,stroke=edge,width=1.65){
  const path=new Path2D(d)
  if(fill){c.fillStyle=fill;c.fill(path)}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(path)}
 }
 function line(d,color,width=1){shape(d,null,color,width)}
 function mirror(fn){c.save();fn();c.translate(60,0);c.scale(-1,1);fn();c.restore()}
 if(part===-1){
  shape('M7 89L12 85H48L53 89V97H7Z',oak)
  shape('M7 89L12 85H48L53 89L49 92H11Z','#b86e30')
  line('M10 92H50','#efb65d')
  mirror(()=>{
   shape('M17 53H26L25 87H16Z',gradient(16,10,['#562b15','#d68a41','#6d3115']))
   shape('M17 82H25L26 89H11V86Z','#88431e')
   shape('M7 34L16 35L11 65Q8 72 4 65Z',gradient(4,10,['#653014','#cc7d38','#623415']))
   line('M6 49L13 50','#54301c',2)
  })
  shape('M26 17H34V31H26Z',oak)
  shape('M22 15Q22 6 30 6Q38 6 38 15V19Q38 24 30 24Q22 24 22 19Z',gradient(22,16,['#66351c','#ffbc62','#87471d']))
  shape('M23 26L10 30L6 39L15 41L19 50L17 60Q30 64 43 60L41 50L45 41L54 39L50 30L37 26Z',oak)
  line('M19 32Q27 40 22 53M24 30Q34 40 33 58M40 33L37 46','#803f20',1.1)
  shape('M18 53H42V57H18Z','#63341c')
  line('M21 55H39','#ba7337')
 }else if(part===0){
  shape('M15 19Q15 2 30 2Q45 2 45 19L43 28L37 31H23L17 28Z',finish(15,30))
  shape('M16 17Q30 12 44 17L40 27L30 30L20 27Z','#291823')
  shape('M14 14Q30 9 46 14V18Q30 14 14 18Z',brass)
  if(steel){
   shape('M18 21L30 19L42 21L39 29L30 33L21 29Z',finish(18,24))
   line('M24 23L25 27M29 22V29M34 23L33 28',edge,1.6)
  }else{
   shape('M27 14H33L32 24L30 26L28 24Z',brass)
   mirror(()=>shape('M15 18H21L23 28L18 31L15 27Z',dark))
  }
  line('M19 11Q21 6 27 5',light,1.6)
 }else if(part===1){
  shape('M19 26Q30 32 41 26L52 32L45 49L47 62L30 66L13 62L15 49L8 32Z',finish(11,38))
  shape('M17 26L30 31L43 26L40 33L30 38L20 33Z',dark)
  mirror(()=>{
   shape('M3 41Q1 29 15 26L20 32L15 43Z',finish(2,17))
   line('M6 35Q7 30 14 29',light,1.5)
   line('M4 39L15 41',trim,1.5)
   line('M17 45L29 51',dark,1.5)
  })
  if(steel){
   shape('M30 36L33 41L39 38L30 49L21 38L27 41Z',brass,'#814e23',1)
   line('M15 59L30 63L45 59',trim,1.6)
  }else{
   c.setLineDash([1.6,2]);line('M17 37L30 43L43 37M16 60L30 63L44 60',trim,1.4);c.setLineDash([])
   line('M20 30L39 52','#62301b',4)
   line('M20 30L39 52','#cb8649',1)
  }
  shape('M15 51Q30 54 45 51V57H15Z','#492415')
  shape('M25 51H35V58H25Z',brass)
  line('M28 54H32',edge,2)
 }else if(part===2){
  mirror(()=>{
   shape('M11 64H28L26 80L28 89H4V84L13 79Z',finish(6,22))
   shape('M10 63L20 65L29 63L27 71L19 74L12 71Z',finish(10,19))
   line('M12 65L20 67L27 65',trim,1.5)
   shape('M4 85Q8 78 16 82L20 88H4Z',finish(4,16))
   line('M5 89H27',edge,2.5)
   line(steel?'M13 76L25 78M13 79L25 81':'M15 74L23 78L15 81',steel?dark:trim,1.3)
  })
 }else if(part===3){
  mirror(()=>{
   shape('M2 43L16 45L13 57L16 62L12 69L4 68L1 61L4 55Z',finish(1,15))
   shape('M2 42L17 44L15 49L2 47Z',brass)
   line('M4 55L13 57M3 60L13 62M7 62L7 67M11 63L10 68',edge,1.3)
   line('M6 50L5 54',light,1.5)
  })
 }
 standLayers.set(key,canvas)
 return canvas
}
function drawStand(o){
 const layer=(material,part)=>g.drawImage(standLayer(material,part),-30,-98,60,100)
 layer('wood',-1)
 for(const part of [2,1,3,0]){
  const id=standSlots(o)[part],it=o.items.find(item=>item?.id===id)
  if(!it)continue
  g.save()
  if(it.q>=4){g.shadowColor=colors[it.q];g.shadowBlur=it.q===5?12:6}
  layer(o.ironRack?'iron':'leather',part)
  g.restore()
 }
}
function armorStation(o){
 const bin=materials(true)
 g.save()
 g.translate(X(o.p)+27,Y(o.p)+73)
 if(o.compact){g.translate(-27,-53);g.scale(.5,.58)}
 if(o.rot){g.scale(.77,1.08);g.transform(1,-.22,0,1,0,-4);g.scale(-1,1)}
 shadow(0,-8,63,13)
 g.drawImage(art.armbench,-54,-114,108,78)
 g.drawImage(art.bin,-50,-40,100,42)
 for(let k=0;k<2;k++){
  const x=k?24:-24,it=S.armor[k],mat=k?3:0
  g.fillStyle='#26150f';g.fillRect(x-24,-65,48,26)
  g.fillStyle='#110b0a';g.fillRect(x-21,-63,42,22)
  g.lineWidth=1.5;g.strokeStyle=it?colors[it.q]:'#b9864b'
  g.strokeRect(x-21,-63,42,22)
  if(it)g.drawImage(art[icon(it.id)],x-11,-63,22,22)
  const f=bin[mat]/armorLimits[mat]
  g.globalAlpha=f?1:.34
  g.drawImage(art[matIcon(mat)],x-13,-36,26,24)
  g.globalAlpha=1
  g.fillStyle='#20120e';g.fillRect(x-18,-10,36,6)
  // Like the anvil, the bench shows stock as a bar only, without a number.
  g.fillStyle=bin[mat]<(k?4:8)?'#ff884b':'#b3d476';g.fillRect(x-17,-9,34*f,4)
 }
 g.restore()
}
function drawObject(o){
 let k=o.k,x=X(o.p)+(k?0:27),y=Y(o.p)+(k?19:73),w=[99,55,54,55][k],h=[98,68,50,53][k]
 if(k===4)return armorStation(o)
 let im=k===3?art['store'+o.mat]:art[[['8bd0','8bd0','3412'],['3411','8bd1','3413'],['3414','8bd2','3416'],['3415','8bd3','3417']][k][o.l]]
 shadow(x+2,y,w*.77,h*.26)
 g.save();g.translate(x,y);if(o.rot){g.scale(.77,1.08);g.transform(1,-.22,0,1,0,-4);g.scale(-1,1)}
 if(!k)station(o);else if(k===1&&o.armorRack)drawStand(o);else g.drawImage(im,-w/2,-h,w,h)
 if(k===3){
  let fraction=S.m[o.mat]/maxM(o.mat)
  g.fillStyle='#26160e';g.fillRect(-20,0,40,5)
  g.fillStyle=['#d4e5ff','#ffbd67','#a6e663','#ec994f'][o.mat];g.fillRect(-19,1,Math.ceil(38*fraction),3)
 }
 if(k===1&&!o.armorRack)o.slots.forEach((id,i)=>{
 if(id<0&&!o.items[i])return
 g.save();g.translate(-17+i*11.5,-31);g.rotate(-Math.PI/2);g.globalAlpha=o.items[i]?1:.37;const type=o.items[i]?.id??id;g.drawImage(art[icon(type)],-18,-5,type===4?17:32+type*5,10)
 if(o.items[i]){g.fillStyle=colors[o.items[i].q];g.fillRect(-21,-2,4,4)}g.restore()})
 
 g.restore()
}
function workPoint(o,dir){
 if(o.k===4&&o.compact)return {x:X(o.p)-dir*10,y:Y(o.p)-30}
 const side=o.rot?16:21
 return {x:X(o.p)+27-dir*side,y:Y(o.p)+(o.rot?-31+dir*5:-19)}
}
function gazeTarget(a,s,x,y){
 const next=a.walk&&a.route?.[0]
 if(next){
  const slope=Math.atan2(next.y-a.y,Math.abs(next.x-a.x))
  return [s.neck[0]+s.w,s.neck[1]+s.w*(.28*slope-.06)]
 }
 if(a.inspectAt==null||a.leave)return null
 const rack=O(a.shop)
 if(!rack?.items)return null
 const occupied=rack.items.flatMap((it,i)=>it?[i]:[])
 if(!occupied.length)return null
 const i=occupied[Math.floor((S.t-a.inspectAt)/.92)%occupied.length]
 let u=rack.armorRack ? -11.5+i%2*23 : -17+i*11.5
 let v=rack.armorRack ? -48.5+Math.floor(i/2)*24 : -31
 if(rack.armorRack){
  const part=standSlots(rack).indexOf(rack.items[i].id)
  if(part>=0)[u,v]=standParts[part]
 }
 if(rack.rot){v=1.08*(v-4+.22*u);u*=-.77}
 return [s.center+(X(rack.p)+u-x)*a.dir/s.scale,s.floor+(Y(rack.p)+19+v-y)/s.scale]
}
function actorPosition(a){
 let x=a.x??X(a.p),y=(a.y??Y(a.p))+18
 if(a===S.hero&&S.jobs[0]?.run){
 let o=O(benchId(S.jobs[0].id)),dir=a.dir
 const point=workPoint(o,dir);x=point.x-dir*46;y=point.y+34
 }
 return {x,y}
}
function actor(a){
 const {x,y}=actorPosition(a)
 shadow(x,y,32,9);g.save();g.translate(x,y)
 const employee=a===S.worker,hero=a===S.hero,visitor=!hero&&!employee
 const j=S.jobs[0],work=hero&&j?.run
 const load=!visitor&&!work&&S.delivery?.role===courier(a)?S.delivery.goods:null
 const crate=!visitor&&!work&&((hero&&j?.picked&&!load?.length)||
  (S.haul?.load&&a===(S.haul.role==='hero'?S.hero:S.worker)))
 if(employee){
  g.fillStyle='#251910';g.beginPath();g.arc(0,-106,12,0,7);g.fill()
  g.fillStyle='#ffc561';g.font='bold 16px system-ui';g.textAlign='center'
  g.fillText(due()?'!':'◆',0,-100)
 }
 g.scale(a.dir,1)
 if(work){
  // Preserve the original main atlas, anchor, scale and 32 fps hammer cycle.
  const frame=64+Math.floor(j.time%1*32)
  g.scale(.34,.34)
  g.drawImage(art[1],frame%10*160,Math.floor(frame/10)*160,160,160,-240,-373,480,460)
 }else Rig.draw(g,art,visitor?a.type+1:0,{
  gear:a.gear??(a.type===2?15:0),actor:a,look:a.receipt&&S.t-a.receipt.at<Sale.duration?null:gazeTarget(a,Rig.skins[visitor?a.type+1:0],x,y),
  purchase:a.receipt?Sale.pose(a.receipt,S.t):null,
  employee,time:S.t,dist:a.dist,walk:a.walk&&!work,work,
  sway:Rig.state(a).sway,product:j?.id,progress:work?j.time/dur[j.id]:0,
  phase:work?j.time%1:0,impact:impactTime,inspect:visitor&&!a.walk&&!a.leave,
  crate,carry:!!load?.length,items:crate?[]:load?.map(part=>({...part,image:art[icon(part.it.id)]}))
 })
 g.restore()
 if(work){
 let p=j.time/dur[j.id];g.save();g.translate(x,Math.max(134,y-131))
 g.beginPath();g.arc(0,0,22,0,7);g.fillStyle='#241116e8';g.fill();g.strokeStyle='#ffca64';g.lineWidth=2;g.stroke()
 if(j.id<3){
  const stage=Rig.stage(p)
  for(let i=0;i<4;i++){
   g.fillStyle=i<=stage?'#ffcc62':'#65432a'
   g.fillRect(-17+i*9,25,7,3)
  }
 }
 if(p>.9)glow(0,0,30,'#ffe39599')
 for(let i=0;i<2;i++){g.save();if(i){g.beginPath();g.rect(-22,17-34*p,44,34*p);g.clip()}g.globalAlpha=i?1:.22;if(j.id>=4)g.drawImage(art[icon(j.id)],-16,-16,32,32);else{g.rotate(-.8);g.drawImage(art[icon(j.id)],-20,-8,40,16)};g.restore()}g.restore()
 }
}
function glow(x,y,r,c){let b=g.createRadialGradient(x,y,0,x,y,r);b.addColorStop(0,c);b.addColorStop(1,'#ff9b2300');g.fillStyle=b;g.fillRect(x-r,y-r,r*2,r*2)}
function windowSky(fade){
 if(fade<=0)return
 const sky=g.createLinearGradient(0,50,0,114)
 sky.addColorStop(0,'#060c26');sky.addColorStop(.63,'#21366c');sky.addColorStop(1,'#727fbb')
 for(const cx of [164,375]){
  g.save();g.translate(cx,0);g.globalAlpha=fade
  g.beginPath();g.moveTo(-24,113);g.lineTo(-24,69);g.quadraticCurveTo(0,36,24,69);g.lineTo(24,113);g.closePath();g.clip()
  g.fillStyle=sky;g.fillRect(-25,49,50,66)
  for(let i=0;i<26;i++){
   let x=((i*23+cx)%47)-23,y=54+(i*19+cx)%52
   g.globalAlpha=fade*(.68+.32*Math.sin(S.t*1.6+i));g.fillStyle='#e0efff'
   g.fillRect(x,y,i%4?1:1.65,i%4?1:1.65)
  }
  g.globalAlpha=fade
  if(cx===375){
   g.fillStyle='#fff1be';g.beginPath();g.arc(10,95,5,0,Math.PI*2);g.fill()
   g.fillStyle='#13204a';g.beginPath();g.arc(12,93,4.6,0,Math.PI*2);g.fill()
  }
  for(let i=0;i<10;i++){
   let x=i*5-22,y=104+Math.sin(i+cx)*5+7*Math.cos(i*.75)
   g.fillStyle=i%2?'#0b1835':'#101f43'
   for(let k=0;k<4;k++){let w=k*1.6+2;g.beginPath();g.moveTo(x,y+k*5);g.lineTo(x+w,y+k*5+11);g.lineTo(x-w,y+k*5+11);g.fill()}
  }
  for(let side of [-1,1])for(let y of [46,67,88,109]){
   g.beginPath();g.moveTo(-25,y-side*21);g.lineTo(25,y+side*21);g.strokeStyle='#1a1015';g.lineWidth=2.6;g.stroke()
   g.strokeStyle='#745348';g.lineWidth=.85;g.stroke()
  }
  g.fillStyle='#25171b';g.fillRect(-1.9,48,3.8,67);g.fillStyle='#704f40';g.fillRect(-1.25,48,.85,66)
  g.restore()
  g.save();g.globalAlpha=fade*.85;g.fillStyle='#382739';g.fillRect(cx-23,113,46,4);g.fillStyle='#758ac1';g.fillRect(cx-20,115,40,1);g.restore()
 }
}

// The reference scene is 940 x 1672. Mirror the mount, offset the two clocks.
const torchLayers=[]
function wallTorch(x,y,side,time,nightLevel){
 const frame=Math.floor(time*24)%288,t=frame/24,tau=Math.PI*2
 const w=t*tau/12,osc=(k,b=0)=>Math.sin(k*w+b)
 const lean=3.8*osc(11)+1.6*osc(21,.5),p=(torchPower(time)-1)/.16
 g.save();g.translate(x,y);g.scale(side,1)
 function glow(a,b,r,u){const gr=g.createRadialGradient(a,b,0,a,b,r);gr.addColorStop(0,'rgba(255,157,50,'+u+')');gr.addColorStop(1,'rgba(255,152,44,0)');g.fillStyle=gr;g.fillRect(a-r,b-r,2*r,2*r)}
 g.globalAlpha=(.22+.78*nightLevel)*torchPower(time)*.82
 glow(3,-10,46,.19)
 g.globalAlpha=1
 // Fasten the collar to the inward face of the timber, below the top edge.
 g.fillStyle='#26191abf';g.fillRect(-24,34,10,14)
 g.fillStyle='#50403a';g.fillRect(-23,34,8,12)
 g.fillStyle='#856049';g.fillRect(-23,34,8,1)
 g.fillStyle='#302126';g.fillRect(-21,38,9,6)
 g.fillStyle='#c18e5c'
 for(const y of [36,44]){
  g.beginPath();g.arc(-21,y,1,0,tau);g.fill()
 }
 g.drawImage(art.torch,-21,-5)
 // Reuse a small transparent buffer. Never sample the game canvas.
 const key=side===1?0:1
 if(!torchLayers[key]){
  const canvas=document.createElement('canvas')
  canvas.width=44;canvas.height=62
  const ctx=canvas.getContext('2d')
  torchLayers[key]={canvas,ctx,rect:ctx.createImageData(44,62)}
 }
 const layer=torchLayers[key]
 if(layer.frame!==frame){
  const pix=layer.rect.data
  const clamp=v=>Math.min(1,Math.max(0,v))
  for(let j=0;j<62;j++){
   const h=56-j, z=Math.max(0,h), row=176*j
   const curve=z*.31, sway=lean*z/30+Math.sin(19*w-curve)*z*.102+Math.sin(29*w-curve*.7)*z*.044
   let H=29+7*p+3*osc(9),u=z/H
   for(let i=-19;i<=19;i++){
    const X=i,idx=row+4*(i+22),d=X-sway
    let bottom=h+1.2-X*.23
    const flick=Math.sin(2*X+.32*h-26*w)*.35
    const width=(6+.7*osc(26,-curve))*Math.pow(clamp(1-u),.72)*(.83+.25*Math.sin(6*u+.35*osc(17)))
    let heat=(width-Math.abs(d)+flick)*.39
    for(let l of [-1,1]){
     let v=z/(20+6*osc(23,l*2)+3*l)
     if(v<1)heat=Math.max(heat,(-1.2*clamp((v-.8)*5))+(3.4*Math.pow(clamp(1-v),.63)-Math.abs(X-l*(3.2+v*2.1)-sway*.44-1.3*osc(18,l-curve))+flick)*.5- .15)
    }
    heat=Math.min(heat,(H-z)*.35)*(1+.07*osc(27,-curve))
    if(h>H)heat=-2
    let alpha=clamp((heat+.84)*.78)*clamp(bottom+.8)*(.9+.04*osc(19,-curve))
    let core=clamp(heat*.62+.08*Math.sin(X*2+curve-24*w))
    pix[idx]=235+20*core
    pix[idx+1]=123+84*core
    pix[idx+2]=32+73*core
    pix[idx+3]=255*alpha
   }
  }
  layer.ctx.putImageData(layer.rect,0,0)
  layer.frame=frame
 }
 g.drawImage(layer.canvas,-22,-56)
 g.globalAlpha=1;glow(0,-8,24,.16+p*.09)
 for(let j=0;j<3;j++){
 const a=(t*(4+j)/12+.37*j)%1
 g.globalAlpha=.78*Math.sin(Math.PI*a)*(1-a)
 g.fillStyle='#ffcb75';g.beginPath();g.ellipse(lean+Math.sin(a*6+j*4)*5+a*5,-17-a*39,.75,1.4,.3,0,tau);g.fill()
 }
 g.restore()
}
// Coordinates in the torch artwork. The plate sits on the post rising from
// the floor, one bay away from the corner bay on each inner wall.
const mounts=[[84,1142,1,0],[856,1142,-1,3.39]]
function torchPower(time){
 const angle=Math.floor(time*24)%288*Math.PI/144
 return 1+.16*(.5*Math.sin(17*angle)+.3*Math.sin(26*angle)+.2*Math.sin(37*angle))
}
function lightSource([x,y,side,offset],night){
 const power=(.14+.86*night)*torchPower(S.t+offset)
 return {x:x*540/940,y:y*960/1672-7,power}
}
function lightAmount(target,light,scene){
 const dx=target.x-light.x,dy=target.y-target.height*.43-light.y
 const distance=Math.hypot(dx,dy)
 if(distance>=215)return 0
 let strength=light.power*(1-distance/215)**1.4
 // Trace toward the target in floor space. Partial overlap softens the edge.
 const vx=target.x-light.x,vy=target.y-(light.y+36)
 for(const b of scene){
  if(b===target)continue
  const bx=b.x-light.x,by=b.y-light.y-36
  const t=(bx*vx+by*vy)/(vx*vx+vy*vy||1)
  if(t<=0||t>=1)continue
  const gap=Math.hypot(bx-vx*t,by-vy*t)
  const cover=Math.min(1,Math.max(0,1.5-gap/b.radius))
  const rayHeight=54*(1-t)+target.height*.45*t
  strength*=1-.85*cover*Math.min(1,b.height/rayHeight)
 }
 return strength
}
function castShadow(o,light){
 const dx=o.x-light.x,dy=o.y-light.y-36
 const length=Math.min(94,o.height*.79)*(.72+.28*light.power)
 g.save()
 g.translate(o.x,o.y)
 g.rotate(Math.atan2(dy,dx))
 g.scale(length,o.radius*1.24)
 const fade=g.createRadialGradient(.32,0,.04,.39,0,.85)
 fade.addColorStop(0,'#201427');fade.addColorStop(.55,'#271624ab');fade.addColorStop(1,'#28142300')
 g.globalAlpha=Math.min(.6,o.strength*.69)
 g.fillStyle=fade;g.fillRect(-.5,-1,1.8,2)
 g.restore()
}
// Isolate one nearby sprite at native resolution. source-atop confines the
// warm edge light to its actual silhouette, including carried equipment.
let lightBuffer
function litSprite(o){
 if(!o.strength)return o.paint()
 if(!lightBuffer){
  const c=document.createElement('canvas')
  c.width=448;c.height=440
  lightBuffer=c.getContext('2d')
 }
 const screen=g,left=Math.floor(o.x)-112,top=Math.floor(o.y)-168
 g=lightBuffer
 g.save()
 try{
  g.clearRect(0,0,448,440)
  g.setTransform(2,0,0,2,-2*left,-2*top)
  o.paint()
  g.globalCompositeOperation='source-atop'
  const cx=o.x,cy=o.y-.48*o.height
  const angle=Math.atan2(o.light.y-cy,o.light.x-cx)
  const dx=Math.cos(angle)*o.radius,dy=Math.sin(angle)*o.height*.52
  const shade=g.createLinearGradient(cx+dx,cy+dy,cx-dx,cy-dy)
  shade.addColorStop(0,'#ffce80')
  shade.addColorStop(.34,'#ff963b87')
  shade.addColorStop(.67,'#e576380c')
  shade.addColorStop(1,'#24173170')
  g.globalAlpha=Math.min(.75,1.03*o.strength)
  g.fillStyle=shade;g.fillRect(left,top,224,220)
 }finally{g.restore();g=screen}
 g.drawImage(lightBuffer.canvas,left,top,224,220)
}
function drawScene(n){
 const lights=mounts.map(m=>lightSource(m,n)),scene=[]
 for(const [i,o] of S.objects.entries()){
  if(edit&&i===edit.i)continue
  const big=large(o)
  scene.push({x:X(o.p)+(big?27:0),y:Y(o.p)+(big?69:19),
   depth:Y(o.p)+(big?58:18),height:big?108:o.armorRack?98:o.k===1?68:50,
   radius:big?48:26,paint:()=>drawObject(o)})
 }
 for(const a of people()){
  const {x,y}=actorPosition(a)
  scene.push({x,y,depth:a===S.hero&&S.jobs[0]?.run?Y(O(benchId(S.jobs[0].id)).p)+59:y,
   height:82,radius:19,paint:()=>actor(a)})
 }
 g.save()
 for(const l of lights){
  g.globalAlpha=Math.min(1,l.power*.91)
  glow(l.x,l.y,205,'#ffad5170')
  glow(l.x,l.y,92,'#ffb45293')
 }
 g.beginPath();g.rect(44,165,452,712);g.clip()
 for(const o of scene){
  o.light=lights[o.x<270?0:1]
  o.strength=lightAmount(o,o.light,scene)
  if(o.strength)castShadow(o,o.light)
 }
 g.restore()
 scene.sort((a,b)=>a.depth-b.depth).forEach(litSprite)
}
function draw(){
 if(town)return
 g.setTransform(2,0,0,2,0,0);g.drawImage(art.bg,0,0,540,960)
 const phase=S.t%360;windowSky(Math.max(0,Math.min(1,(phase-225)/15,(360-phase)/19)))
 let d=S.t%360,n=Math.min(1,Math.max(0,(d-225)/23),Math.max(0,(360-d)/19))
 drawScene(n)
 g.fillStyle='rgba(15,23,68,'+n*.53+')';g.fillRect(0,0,540,960)
 g.save();g.scale(540/940,960/1672)
 for(const [x,y,side,offset] of mounts)wallTorch(x,y,side,S.t+offset,n)
 g.restore()
 if(!n)for(let i=0;i<26;i++){g.fillStyle='#fff7ba99';g.fillRect(110+i*43%340+10*Math.sin(S.t+i),370-(S.t*6+39*i)%220,2,2)}
 if(!S.xp&&!S.armorXP&&!S.jobs.length&&!edit&&panel!='forge'){let x=X(O(0).p)+27,y=Y(O(0).p)-47+4*Math.sin(S.t*4);g.fillStyle='#fff09a';g.strokeStyle='#6e351b';g.lineWidth=3;g.beginPath();g.moveTo(x-13,y);g.lineTo(x+13,y);g.lineTo(x,y+16);g.closePath();g.fill();g.stroke()}
 if(!edit&&S.jobs[0]?.run){
 let j=S.jobs[0],o=O(benchId(j.id)),t=j.time%1,{x,y}=workPoint(o,S.hero.dir)
 if(t>=impactTime&&t<.94){
  const k=(t-impactTime)*4
  g.save();g.globalAlpha=1-k*k
  if(k<.44)glow(x,y,24*(1-k),'#ffdf87ec')
  for(let r=0;r<9;r++){
   const dx=Math.sin(8*r)*27,dy=22+r*4
   g.strokeStyle=r%2?'#fff6ba':'#ffad45';g.lineWidth=2.2
   g.beginPath();g.moveTo(x+dx*k,y-k*dy+31*k*k)
   g.lineTo(x+dx*(k+.14),y-(k+.14)*dy+31*k*k);g.stroke()
  }
  g.restore()
 }
 }
 for(const a of S.vis)if(a.receipt){
  const x=a.x??X(a.p),y=(a.y??Y(a.p))+18
  Sale.reward(g,x,Math.max(155,y-115),a.receipt,S.t)
 }
 if(edit){for(let i=0;i<96;i++){g.fillStyle=edit.valid[i]?'#23794366':'#ae242278';g.fillRect(X(i)-26,Y(i)-28,52,56)}
 if(edit.p>=0){drawObject({...edit.o,p:edit.p});g.strokeStyle=edit.valid[edit.p]?'#8eff89':'#ff5444';g.lineWidth=3;for(let p of cells({...edit.o,p:edit.p}))g.strokeRect(X(p)-26,Y(p)-28,52,56)}}
}
let last=0,nextHUD=0
let fitGear=0,fitWalk=false
const fitActor={}
function togglePiece(i){fitGear^=1<<i;refresh()}
function fitting(t){
 const c=$('fitView')
 if(!c)return
 const ctx=c.getContext('2d')
 ctx.clearRect(0,0,c.width,c.height)
 ctx.save();ctx.translate(300,490);ctx.scale(4.9,4.9)
 ctx.fillStyle='#38180444';ctx.beginPath();ctx.ellipse(0,0,26,4,0,0,Math.PI*2);ctx.fill()
 Rig.draw(ctx,art,3,{actor:fitActor,time:t,walk:fitWalk,dist:fitWalk?t*90:0,gear:fitGear})
 ctx.restore()
}
function frame(t){
 if(panel==='fitting')fitting(t/1000)
 let dt=last?Math.min(.1,(t-last)/1000):0;last=t
 if(!stop&&!locked()&&!document.hidden)for(let i=0;i<speed;i++)tick(dt)
 draw();if(t>nextHUD){hud();nextHUD=t+100}requestAnimationFrame(frame)
}
document.addEventListener('visibilitychange',()=>{save();last=0});window.addEventListener('pagehide',save)
function fail(reason,file,line){
 const el=$('start')
 el.hidden=false
 el.innerHTML=tr('<div>Atölye açılamadı<p></p>'+btn('Yeniden dene','location.reload()')+'</div>')
 el.querySelector('p').textContent=tr('Sürüm 18.0 · '+(line?'Satır '+line+' · ':'')+String(reason?.message||reason).slice(0,120))
}
window.onerror=fail
Promise.all(['stand','human',...leatherIcons,...metalIcons,'bg','torch','bin','store0','store1','store2','store3','armbench','spear','armor','leather',1,2,'54d1','54d5','54d9','54d12','54d13',...Array.from({length:8},(_,i)=>'341'+i),...Array.from({length:4},(_,i)=>'8bd'+i)].map(id=>new Promise((yes,no)=>{
 const url='assets/'+id+(id=='bg'?'.webp':['stand','store3','armbench','spear','armor','leather',...leatherIcons,...metalIcons].includes(id)?'.svg':'.webp')
 let tries=0
 function start(){
 const im=art[id]=new Image()
 im.onload=yes
 im.onerror=()=>{if(++tries<3)setTimeout(start,tries*600);else no(new Error('Görsel yüklenemedi · '+url))}
 im.src=url+(tries?'?retry='+Date.now():'')
 }
 start()
}))).then(()=>{$('start').hidden=true;hud();requestAnimationFrame(frame)}).catch(fail)
