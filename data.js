/* SELLTIK prototype: data, artwork and icons */
let UID=0;
const STORES={
 awa:{n:'Nova Style',c:'#E4572E',ini:'NS',f:12400,cat:'fashion',city:'ACI 2000',rt:4.9,sales:1840,bio:['Wax and bazin made to measure in Bamako since 2016.','Wax et bazin sur mesure à Bamako depuis 2016.'],cov:'linear-gradient(135deg,#E4572E,#F5B43C)'},
 kar:{n:"Pure Glow",c:'#C98A1B',ini:'PG',f:6100,cat:'beauty',city:'Sikasso',rt:4.8,sales:2310,bio:['Pure shea butter and natural care, hand-made by a women\u2019s cooperative.','Karité pur et soins naturels, faits main par une coopérative de femmes.'],cov:'linear-gradient(135deg,#F5B43C,#B5651D)'},
 tec:{n:'TechHub',c:'#2E5BBA',ini:'TH',f:21800,cat:'tech',city:'Hamdallaye',rt:4.7,sales:3920,bio:['Phones, audio and accessories with a warranty. Delivered across Bamako.','Téléphones, audio et accessoires garantis. Livrés dans tout Bamako.'],cov:'linear-gradient(135deg,#2E5BBA,#0D1630)'},
 bog:{n:'Urban Nest',c:'#7A4A2A',ini:'UN',f:4300,cat:'home',city:'Badalabougou',rt:4.9,sales:610,bio:['Real bogolan cloth, bags and decor from Malian artisans.','Vrai bogolan, sacs et déco d\u2019artisans maliens.'],cov:'linear-gradient(135deg,#A0522D,#3B2414)'},
 snk:{n:'Stride',c:'#17233F',ini:'ST',f:9700,cat:'shoes',city:'Kalaban Coura',rt:4.6,sales:1270,bio:['Trainers and street style, sizes 36 to 46.','Baskets et style urbain, du 36 au 46.'],cov:'linear-gradient(135deg,#FF5A3C,#17233F)'},
 sav:{n:'Fresh Press',c:'#B0213A',ini:'FP',f:5200,cat:'food',city:'Médina Coura',rt:4.8,sales:2750,bio:['Bissap, ginger and baobab juices, fresh every morning.','Bissap, gingembre et jus de baobab, frais chaque matin.'],cov:'linear-gradient(135deg,#B0213A,#5A0F1D)'}};
const CATS=[['fashion',['Fashion','Mode']],['beauty',['Beauty','Beauté']],['tech',['Tech','Tech']],['shoes',['Shoes','Chaussures']],['home',['Home','Maison']],['food',['Food','Alimentation']],['bags',['Bags','Sacs']],['kids',['Kids','Enfants']]];
const P0=[
 {id:'p1',s:'awa',cat:'fashion',n:['Wax print dress','Robe en wax'],p:12500,old:15000,art:'dress',v:[0,1,2],g:'linear-gradient(180deg,#22A08C 0%,#178270 60%,#0F6155 100%)',c1:'#F5B43C',c2:'#13B39C',sz:['S','M','L','XL'],col:['#F5B43C','#13B39C','#E4572E'],lk:4210,cm:186,sh:302,st:14,rt:4.9,rv:128,
  cap:['New wax collection, cut and sewn in Bamako','Nouvelle collection wax, coupée et cousue à Bamako'],tags:'#wax #bamako #mode',stk:[['New collection','Nouvelle collection'],['Made in Bamako','Fait à Bamako'],['Delivered today','Livrée aujourd\u2019hui']]},
 {id:'p2',s:'kar',cat:'beauty',n:['Pure shea butter 250 g','Beurre de karité pur 250 g'],p:3000,art:'jar',v:[0],g:'linear-gradient(180deg,#EDB54C 0%,#CE8E27 60%,#A56C15 100%)',c1:'#fff3cf',c2:'#E4572E',sz:[],col:[],lk:1890,cm:64,sh:120,st:60,rt:4.8,rv:342,
  cap:['Hand-made in Sikasso. For skin, hair and babies','Fait main à Sikasso. Pour la peau, les cheveux et bébé'],tags:'#karité #naturel',stk:[['100% natural','100 % naturel'],['Women\u2019s cooperative','Coopérative de femmes'],['From Sikasso','De Sikasso']]},
 {id:'p3',s:'tec',cat:'tech',n:['Wireless earbuds Pro','Écouteurs sans fil Pro'],p:9000,old:11500,art:'buds',v:[0],g:'linear-gradient(180deg,#4468BC 0%,#2F4F9A 60%,#213A76 100%)',c1:'#6aa0ff',c2:'#13B39C',sz:[],col:['#ffffff','#17233F'],lk:2760,cm:98,sh:211,st:22,rt:4.7,rv:96,
  cap:['24 h battery and a 3-month warranty','Batterie 24 h et garantie 3 mois'],tags:'#tech #audio',stk:[['24 h battery','Batterie 24 h'],['3-month warranty','Garantie 3 mois'],['−22% this week','−22 % cette semaine']]},
 {id:'p4',s:'bog',cat:'bags',n:['Bogolan tote bag','Sac cabas bogolan'],p:15000,art:'bag',v:[0],g:'linear-gradient(180deg,#B5703F 0%,#93532D 60%,#6E3B1F 100%)',c1:'#EADBC4',c2:'#F5B43C',sz:[],col:[],lk:980,cm:41,sh:77,st:6,rt:4.9,rv:37,
  cap:['Real bogolan cloth, lined inside. Each one is unique','Vrai bogolan, doublé. Chaque sac est unique'],tags:'#bogolan #artisanat',stk:[['Hand-painted mud cloth','Peint à la main'],['Only 6 left','Plus que 6'],['Unique piece','Pièce unique']]},
 {id:'p5',s:'snk',cat:'shoes',n:['Street runner sneakers','Baskets street runner'],p:18000,art:'shoe',v:[0,1],g:'linear-gradient(180deg,#E3603F 0%,#C4462C 60%,#9B331F 100%)',c1:'#FF5A3C',c2:'#F5B43C',sz:['40','41','42','43','44'],col:['#FF5A3C','#13B39C'],lk:3330,cm:142,sh:260,st:11,rt:4.6,rv:73,
  cap:['Light, comfortable and made for Bamako streets','Légères, confortables, faites pour les rues de Bamako'],tags:'#sneakers #style',stk:[['Sizes 40 to 44','Du 40 au 44'],['Ultra light','Ultra légères'],['Cash on delivery','Paiement à la livraison']]},
 {id:'p6',s:'tec',cat:'tech',n:['Smartphone S12 128 GB','Smartphone S12 128 Go'],p:85000,old:95000,art:'phone',v:[0],g:'linear-gradient(180deg,#647289 0%,#4B586F 60%,#354054 100%)',c1:'#13B39C',c2:'#3B6AD0',sz:[],col:['#17233F','#13B39C'],lk:5120,cm:301,sh:488,st:9,rt:4.7,rv:58,
  cap:['128 GB, dual SIM, 5,000 mAh battery','128 Go, double SIM, batterie 5 000 mAh'],tags:'#smartphone #promo',stk:[['Dual SIM','Double SIM'],['5,000 mAh','5 000 mAh'],['Save 10,000 FCFA','10 000 FCFA d\u2019économie']]},
 {id:'p7',s:'awa',cat:'fashion',n:['Bazin riche boubou','Boubou en bazin riche'],p:35000,art:'boubou',v:[0,1],g:'linear-gradient(180deg,#4F5FAE 0%,#3A4990 60%,#2A366F 100%)',c1:'#6f86ff',c2:'#F5B43C',sz:['M','L','XL'],col:['#3B4FA8','#E8E2D4'],lk:2240,cm:93,sh:180,st:5,rt:5.0,rv:41,
  cap:['Hand-dyed bazin with gold embroidery, for celebrations','Bazin teint à la main, broderie dorée, pour les fêtes'],tags:'#bazin #fête',stk:[['Hand-dyed bazin','Bazin teint main'],['Gold embroidery','Broderie dorée'],['Made to measure','Sur mesure']]},
 {id:'p8',s:'sav',cat:'food',n:['Bissap juice 1 L','Jus de bissap 1 L'],p:1500,art:'bottle',v:[0],g:'linear-gradient(180deg,#CB3D58 0%,#A62A44 60%,#7E1B32 100%)',c1:'#ff7b91',c2:'#F5B43C',sz:[],col:[],lk:1460,cm:52,sh:95,st:40,rt:4.8,rv:219,
  cap:['Fresh hibiscus juice, pressed every morning','Jus d\u2019hibiscus frais, pressé chaque matin'],tags:'#bissap #frais',stk:[['Fresh every morning','Frais chaque matin'],['No preservatives','Sans conservateurs'],['From 1,500 FCFA','Dès 1 500 FCFA']]}];
const SHOPPERS=['Sarah K.','David M.','Emma T.','Michael C.','Sophie L.','Daniel B.','Laura P.','James R.','Anna W.','Lucas H.','Olivia S.','Ryan F.'];
const AVC=['#E4572E','#2E5BBA','#13B39C','#7A4A2A','#B0213A','#6B4FA8','#C98A1B','#17233F'];
const CMTS=[
 [['Is size M still available?','La taille M est encore dispo ?'],34],
 [['I ordered last week, arrived the same day 👏','Commandé la semaine dernière, livré le jour même 👏'],128],
 [['The colours are even nicer in real life','Les couleurs sont encore plus belles en vrai'],57],
 [['Do you deliver to Kati?','Vous livrez à Kati ?'],12],
 [['Price for 2?','Prix pour 2 ?'],8]];
const REVS=[
 [5,['Exactly like the video. Delivered in 3 hours.','Exactement comme dans la vidéo. Livré en 3 heures.']],
 [5,['Very good quality, I will order again.','Très bonne qualité, je recommanderai.']],
 [4,['Nice, but a little big. Exchange was easy.','Joli, mais un peu grand. L\u2019échange a été facile.']]];
const LIVECHAT=[
 ['Sarah K.',['How much is the yellow one?','Combien la jaune ?']],
 ['David M.',['Delivery to Kalaban?','Livraison à Kalaban ?']],
 ['Emma T.',['So beautiful 😍','Trop belle 😍']],
 ['Michael C.',['Is XL left?','Il reste du XL ?']],
 ['Sophie L.',['I just ordered one!','Je viens d\u2019en commander une !']],
 ['Daniel B.',['Do you take Moov Money?','Vous prenez Moov Money ?']],
 ['Olivia S.',['Show the back please','Montrez le dos svp']],
 ['Ryan F.',['Can I pay on delivery?','Je peux payer à la livraison ?']]];
const GIFTS={
 rose:{c:10,n:['Rose','Rose']},
 heart:{c:50,n:['Heart','Cœur']},
 drum:{c:150,n:['Djembe','Djembé']},
 lion:{c:500,n:['Lion','Lion']}};

/* ---------- artwork ---------- */
function art(k,v=0,cls=''){
 const u='a'+(UID++);
 const C=cls?` class="${cls}"`:'';
 switch(k){
 case 'dress':{const pal=[['#F5B43C','#E4572E','#17233F','#13B39C'],['#13B39C','#17233F','#F5B43C','#fff'],['#E4572E','#F5B43C','#17233F','#fff']][v%3];
  return `<svg${C} viewBox="0 0 200 260"><defs><pattern id="${u}p" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="${pal[0]}"/><circle cx="15" cy="15" r="10" fill="${pal[1]}"/><circle cx="15" cy="15" r="5" fill="${pal[2]}"/><circle cx="15" cy="15" r="2" fill="${pal[0]}"/><path d="M0 0l6 6M30 0l-6 6M0 30l6-6M30 30l-6-6" stroke="${pal[3]}" stroke-width="4"/></pattern><linearGradient id="${u}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset=".6" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient></defs>
  <path d="M100 8c-6 0-10 4-10 10" stroke="#8a95ab" stroke-width="3" fill="none"/><path d="M60 28l40-12 40 12" stroke="#8a95ab" stroke-width="3" fill="none"/>
  <g><path d="M76 26h48l8 22c-8 9-19 13-32 13s-24-4-32-13z" fill="url(#${u}p)"/><path d="M70 48c9 11 19 15 30 15s21-4 30-15l14 40-15 7 38 158H34L71 95l-15-7z" fill="url(#${u}p)" stroke-linejoin="round"/><path d="M70 48c9 11 19 15 30 15s21-4 30-15l14 40-15 7 38 158H34L71 95l-15-7z" fill="url(#${u}s)"/><path d="M72 100h56" stroke="${pal[2]}" stroke-width="6" stroke-linecap="round"/></g></svg>`}
 case 'boubou':{const f=v%2?['#EDE6D6','#C9BFA8']:['#3B4FA8','#22306E'];
  return `<svg${C} viewBox="0 0 200 260"><defs><linearGradient id="${u}g" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${f[0]}"/><stop offset="1" stop-color="${f[1]}"/></linearGradient><linearGradient id="${u}h" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".28"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>
  <path d="M100 22c-14 0-22 6-28 10L10 70l16 34 34-14-4 160h88l-4-160 34 14 16-34-62-38c-6-4-14-10-28-10z" fill="url(#${u}g)"/>
  <path d="M100 22c-14 0-22 6-28 10L10 70l16 34 34-14-4 160h88l-4-160 34 14 16-34-62-38c-6-4-14-10-28-10z" fill="url(#${u}h)"/>
  <path d="M84 30c4 14 28 14 32 0" stroke="#F5B43C" stroke-width="4" fill="none"/><path d="M86 38c2 26 6 52 14 70 8-18 12-44 14-70" stroke="#F5B43C" stroke-width="3" fill="none" stroke-dasharray="4 4"/>
  <g fill="#F5B43C">${[0,1,2,3,4].map(i=>`<circle cx="100" cy="${52+i*12}" r="2.4"/>`).join('')}</g><path d="M56 246h88" stroke="#F5B43C" stroke-width="3" stroke-dasharray="6 4"/></svg>`}
 case 'jar':
  return `<svg${C} viewBox="0 0 200 260"><defs><linearGradient id="${u}g" x1="0" x2="1"><stop offset="0" stop-color="#f3e6c4"/><stop offset=".5" stop-color="#fffaf0"/><stop offset="1" stop-color="#e4d3a8"/></linearGradient><linearGradient id="${u}l" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2a3657"/><stop offset="1" stop-color="#121b33"/></linearGradient></defs>
  <rect x="50" y="44" width="100" height="38" rx="12" fill="url(#${u}l)"/><rect x="50" y="64" width="100" height="6" fill="#0a1124" opacity=".5"/>
  <rect x="40" y="78" width="120" height="160" rx="30" fill="url(#${u}g)" stroke="#d8c493" stroke-width="2"/>
  <rect x="40" y="122" width="120" height="70" fill="#13B39C"/><rect x="40" y="122" width="120" height="70" fill="url(#${u}g)" opacity=".15"/>
  <circle cx="100" cy="140" r="9" fill="#F5B43C"/><path d="M100 131c4 4 4 14 0 18-4-4-4-14 0-18z" fill="#E4572E"/>
  <text x="100" y="170" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="16" fill="#fff" letter-spacing="1">KARITÉ</text><text x="100" y="185" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="10" fill="#E7F5F2">PUR · 250 g</text>
  <path d="M58 96c6-6 14-8 20-8" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></svg>`;
 case 'buds':
  return `<svg${C} viewBox="0 0 200 260"><defs><linearGradient id="${u}g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfd6e4"/></linearGradient><radialGradient id="${u}r"><stop offset="0" stop-color="#3b4a6b"/><stop offset="1" stop-color="#17233F"/></radialGradient></defs>
  <rect x="40" y="118" width="120" height="96" rx="44" fill="url(#${u}g)" stroke="#b9c2d4" stroke-width="2"/><path d="M40 160h120" stroke="#b9c2d4" stroke-width="2"/><rect x="88" y="176" width="24" height="5" rx="3" fill="#13B39C"/>
  <g transform="translate(52 34) rotate(-20)"><rect width="36" height="36" rx="18" fill="url(#${u}g)" stroke="#b9c2d4" stroke-width="2"/><circle cx="18" cy="18" r="8" fill="url(#${u}r)"/><rect x="11" y="30" width="14" height="46" rx="7" fill="url(#${u}g)" stroke="#b9c2d4" stroke-width="2"/></g>
  <g transform="translate(112 22) rotate(20)"><rect width="36" height="36" rx="18" fill="url(#${u}g)" stroke="#b9c2d4" stroke-width="2"/><circle cx="18" cy="18" r="8" fill="url(#${u}r)"/><rect x="11" y="30" width="14" height="46" rx="7" fill="url(#${u}g)" stroke="#b9c2d4" stroke-width="2"/></g></svg>`;
 case 'phone':
  return `<svg${C} viewBox="0 0 200 260"><defs><linearGradient id="${u}b" x1="0" x2="1"><stop offset="0" stop-color="#2a3657"/><stop offset="1" stop-color="#0D1630"/></linearGradient><linearGradient id="${u}s" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#13B39C"/><stop offset=".6" stop-color="#2E5BBA"/><stop offset="1" stop-color="#17233F"/></linearGradient></defs>
  <rect x="50" y="14" width="100" height="232" rx="20" fill="url(#${u}b)"/><rect x="56" y="20" width="88" height="220" rx="15" fill="url(#${u}s)"/>
  <rect x="86" y="26" width="28" height="8" rx="4" fill="#0a1124"/>
  <text x="100" y="78" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="26" fill="#fff">12:30</text>
  <g fill="#fff" opacity=".85">${[0,1,2,3].map(i=>`<rect x="${66+i*19}" y="190" width="14" height="14" rx="4"/>`).join('')}</g>
  <path d="M56 140c30-20 58 10 88-14v40H56z" fill="#fff" opacity=".12"/></svg>`;
 case 'bag':
  return `<svg${C} viewBox="0 0 200 260"><defs><pattern id="${u}p" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="#EADBC4"/><path d="M0 13l6.5-6.5 6.5 6.5 6.5-6.5 6.5 6.5" stroke="#3B2414" stroke-width="3" fill="none"/><circle cx="13" cy="21" r="2.2" fill="#3B2414"/><path d="M3 3h4M19 3h4" stroke="#3B2414" stroke-width="2"/></pattern><linearGradient id="${u}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs>
  <path d="M68 92c0-46 64-46 64 0" stroke="#3B2414" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M36 92h128l-10 150H46z" fill="url(#${u}p)" stroke-linejoin="round"/><path d="M36 92h128l-10 150H46z" fill="url(#${u}s)"/><rect x="36" y="92" width="128" height="22" fill="#3B2414"/><circle cx="68" cy="103" r="4" fill="#F5B43C"/><circle cx="132" cy="103" r="4" fill="#F5B43C"/></svg>`;
 case 'shoe':{const m=v%2?['#13B39C','#0B7E6F']:['#FF5A3C','#C9381F'];
  return `<svg${C} viewBox="0 0 200 260"><defs><linearGradient id="${u}g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe4ee"/></linearGradient></defs>
  <g transform="translate(0 20)"><path d="M14 156c0-22 12-44 34-54l34-22c10 15 26 22 44 22l32 5c22 4 32 20 32 38v18H14z" fill="url(#${u}g)" stroke="#17233F" stroke-width="3" stroke-linejoin="round"/>
  <path d="M14 162h176v14c0 8-5 12-12 12H26c-7 0-12-4-12-12z" fill="${m[0]}" stroke="#17233F" stroke-width="3"/><path d="M14 172h176" stroke="${m[1]}" stroke-width="3"/>
  <path d="M74 86l12 16M88 80l12 16M102 76l10 16" stroke="#17233F" stroke-width="3.5" stroke-linecap="round"/><path d="M112 134c18-10 40-8 56 6" stroke="${m[0]}" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="40" cy="140" r="5" fill="${m[0]}"/></g></svg>`}
 case 'bottle':
  return `<svg${C} viewBox="0 0 200 260"><defs><linearGradient id="${u}g" x1="0" x2="1"><stop offset="0" stop-color="#5a0f1d"/><stop offset=".45" stop-color="#c0223f"/><stop offset=".6" stop-color="#e0405b"/><stop offset="1" stop-color="#5a0f1d"/></linearGradient></defs>
  <rect x="84" y="12" width="32" height="22" rx="5" fill="#17233F"/><path d="M86 34h28v24c0 10 26 20 26 46v130c0 8-6 14-14 14H74c-8 0-14-6-14-14V104c0-26 26-36 26-46z" fill="url(#${u}g)"/>
  <rect x="60" y="128" width="80" height="70" fill="#fff8f0"/><g transform="translate(100 152)">${[0,1,2,3,4].map(i=>`<ellipse rx="7" ry="13" fill="#C0223F" transform="rotate(${i*72}) translate(0 -9)"/>`).join('')}<circle r="5" fill="#F5B43C"/></g>
  <text x="100" y="190" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="13" fill="#5a0f1d">BISSAP</text><path d="M70 70c4-6 8-8 12-9" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".5"/></svg>`;
 }
 return '';
}
function mark(cls='mark'){return `<svg class="${cls}" viewBox="0 0 40 40"><rect width="40" height="40" rx="12" fill="#0FA38F"/><path d="M14 13.5l14 6.5-14 6.5z" fill="#fff"/><path d="M11 30.5c3 1.6 6 2.2 9 2.2" stroke="#F5B43C" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>`}
function giftArt(k,cls=''){
 const C=cls?` class="${cls}"`:'';
 if(k==='rose')return `<svg${C} viewBox="0 0 64 64"><path d="M32 36v24" stroke="#0B7E6F" stroke-width="4"/><path d="M32 50c-9 0-13-7-13-7s7-2 13 2" fill="#13B39C"/><circle cx="32" cy="24" r="15" fill="#FF5A3C"/><path d="M23 22c4-7 14-7 18 0M25 29c4 4 10 4 14 0M28 17c2-3 6-3 8 0" stroke="#B8260E" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;
 if(k==='heart')return `<svg${C} viewBox="0 0 64 64"><defs><linearGradient id="hg${UID++}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a6b"/><stop offset="1" stop-color="#E8432A"/></linearGradient></defs><path d="M32 56S6 41 6 23a13 13 0 0126-7 13 13 0 0126 7c0 18-26 33-26 33z" fill="#FF5A3C"/><path d="M17 20a7 7 0 017-7" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`;
 if(k==='drum')return `<svg${C} viewBox="0 0 64 64"><ellipse cx="32" cy="14" rx="18" ry="6" fill="#f3e6c4" stroke="#7A4A2A" stroke-width="2.5"/><path d="M14 14c0 10 10 14 12 22l-4 20h20l-4-20c2-8 12-12 12-22" fill="#A0522D" stroke="#7A4A2A" stroke-width="2.5"/><path d="M16 18l16 18 16-18M22 26l10 10 10-10" stroke="#F5B43C" stroke-width="2" fill="none"/><path d="M24 56h16" stroke="#7A4A2A" stroke-width="3"/></svg>`;
 return `<svg${C} viewBox="0 0 64 64"><g fill="#E08A1E">${Array.from({length:16},(_,i)=>{const a=i/16*Math.PI*2;return `<circle cx="${(32+Math.cos(a)*21).toFixed(1)}" cy="${(33+Math.sin(a)*21).toFixed(1)}" r="8"/>`}).join('')}</g><circle cx="32" cy="33" r="19" fill="#F5B43C"/><circle cx="17" cy="16" r="5" fill="#E08A1E"/><circle cx="47" cy="16" r="5" fill="#E08A1E"/><circle cx="25" cy="29" r="2.8" fill="#17233F"/><circle cx="39" cy="29" r="2.8" fill="#17233F"/><path d="M28 37h8l-4 4.5z" fill="#17233F"/><path d="M32 41.5c-2 3-6 3-7.5 1M32 41.5c2 3 6 3 7.5 1" stroke="#17233F" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M22 10l3 5M32 6v6M42 10l-3 5" stroke="#F5B43C" stroke-width="2.5" stroke-linecap="round"/></svg>`;
}

/* ---------- icons ---------- */
const I=(d,o='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${o}>${d}</svg>`;
const IC={
 home:I('<path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>'),
 homeF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/></svg>',
 compass:I('<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
 search:I('<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'),
 bag:I('<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 016 0v2"/>'),
 bell:I('<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>'),
 user:I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5"/>'),
 heartF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8.5-5.3-8.5-11.3A4.7 4.7 0 0112 7a4.7 4.7 0 018.5 2.7C20.5 15.7 12 21 12 21z"/></svg>',
 heart:I('<path d="M12 20.5s-8.5-5.3-8.5-11A4.7 4.7 0 0112 6.8a4.7 4.7 0 018.5 2.7c0 5.7-8.5 11-8.5 11z"/>'),
 cmtF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c5 0 9 3.6 9 8s-4 8-9 8c-1.3 0-2.5-.2-3.6-.6L4 20l1.2-3.8C3.8 14.8 3 13 3 11c0-4.4 4-8 9-8z"/></svg>',
 bookF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 3h12a1 1 0 011 1v17l-7-4.5L5 21V4a1 1 0 011-1z"/></svg>',
 shareF:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 4l8 8-8 8v-5c-6 0-9.5 1.8-12 6 1-6 4-11.5 12-12.5z"/></svg>',
 plus:I('<path d="M12 5v14M5 12h14"/>','stroke-width="3"'),
 check:I('<path d="M5 12.5l4.5 4.5L19 7.5"/>','stroke-width="3"'),
 back:I('<path d="M15 5l-7 7 7 7"/>','stroke-width="2.4"'),
 chev:I('<path d="M9 5l7 7-7 7"/>'),
 x:I('<path d="M6 6l12 12M18 6L6 18"/>','stroke-width="2.4"'),
 send:I('<path d="M4 12l16-8-6 16-2.5-6.5z"/>'),
 shield:I('<path d="M12 3l8 3v6c0 5-3.5 8.2-8 9-4.5-.8-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
 truck:I('<path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
 star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>',
 play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>',
 eye:I('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
 mute:I('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l4 6M21 9l-4 6"/>'),
 gift:I('<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M12 9v12M3 13.5h18M12 9c-1.8-4-7-4.5-6.5-1.5S12 9 12 9zm0 0c1.8-4 7-4.5 6.5-1.5S12 9 12 9z"/>'),
 live:I('<circle cx="12" cy="12" r="2.5"/><path d="M7.8 7.8a6 6 0 000 8.4M16.2 7.8a6 6 0 010 8.4M5 5a10 10 0 000 14M19 5a10 10 0 010 14"/>'),
 wallet:I('<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M16 13h2M3 10h18"/>'),
 box:I('<path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5l9 4.5 9-4.5M12 12v9"/>'),
 chart:I('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
 cam:I('<rect x="2" y="6" width="14" height="12" rx="2"/><path d="M16 10l6-3v10l-6-3z"/>'),
 grid:I('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
 users:I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.8 3.4-5.5 6.5-5.5s5.7 1.7 6.5 5.5"/><path d="M16 4.6a3.5 3.5 0 010 6.8M18 14.8c1.8.7 3 2.3 3.5 5.2"/>'),
 store:I('<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 2 3s2-1.3 2-3c0 1.7 1.3 3 3 3s3-1.3 3-3"/>'),
 undo:I('<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>'),
 coin:I('<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.6 2.5 2 2.5.9 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5"/>'),
 flag:I('<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'),
 gear:I('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/>'),
 pin:I('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
 clock:I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
 tag:I('<path d="M3 12V4a1 1 0 011-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>'),
 chat:I('<path d="M4 5h16v11H9l-5 4z"/>'),
 phone:I('<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>'),
 doc:I('<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>'),
 hanger:I('<path d="M12 7a2 2 0 112-2M12 7v2L3 16h18l-9-7"/>'),
 drop:I('<path d="M12 3s6 6.5 6 11a6 6 0 01-12 0c0-4.5 6-11 6-11z"/>'),
 shoe:I('<path d="M2 16c0-3 1.5-6 4-7l3-2c1 2 3 3 5 3l4 1c2 .5 4 2 4 4v2H2zM2 16h20"/>'),
 lamp:I('<path d="M8 3h8l3 8H5zM12 11v7M8 21h8"/>'),
 food:I('<path d="M3 12h18a9 9 0 01-18 0zM8 8c0-2 2-2 2-4M13 8c0-2 2-2 2-4"/>'),
 baby:I('<circle cx="12" cy="9" r="5"/><path d="M10 9h.01M14 9h.01M10.5 11.5c1 .7 2 .7 3 0M6 21c1-3 3.5-4.5 6-4.5s5 1.5 6 4.5"/>'),
 sliders:I('<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>'),
 logout:I('<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11"/>'),
 money:I('<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>'),
 alert:I('<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>'),
 lock:I('<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>'),
 wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.4 14c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.6.3.1.2.1.8-.1 1.3z"/></svg>',
 fb:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.5c0-.8.2-1.5 1.5-1.5H17V2h-2.5C11.7 2 11 3.8 11 6v2H9v3h2v11h3V11h2.5l.5-3z"/></svg>',
 link:I('<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>'),
 dl:I('<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>'),
 sig:'<svg viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>',
 bat:'<svg viewBox="0 0 27 12" fill="none"><rect x=".5" y=".5" width="22" height="11" rx="3.5" stroke="currentColor" opacity=".45"/><rect x="2.5" y="2.5" width="16" height="7" rx="2" fill="currentColor"/><rect x="24" y="4" width="2" height="4" rx="1" fill="currentColor" opacity=".45"/></svg>'};
const CATIC={fashion:'hanger',beauty:'drop',tech:'phone',shoes:'shoe',home:'lamp',food:'food',bags:'bag',kids:'baby'};
