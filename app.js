/* SELLTIK prototype: state, screens and actions */
const $=id=>document.getElementById(id);
const L=()=>S.lang==='fr'?1:0;
const tr=(en,fr)=>S.lang==='fr'?fr:en;
const N=a=>a[L()];
const nf=n=>Math.round(n).toLocaleString('en-US').replace(/,/g,' ');
const fc=n=>nf(n)+' FCFA';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kfmt=n=>n>=1e6?(n/1e6).toFixed(1).replace('.0','')+'M':n>=1000?(n/1000).toFixed(n>=10000?0:1).replace('.0','')+'K':String(Math.round(n));
const clock=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const rate=()=>S.cfg.com/100;
function scrollToApp(){const st=document.querySelector('.stage'),t=$('vtabs');if(!st||!t)return;window.scrollTo({top:Math.max(0,st.offsetTop-t.offsetHeight-(window.innerWidth<=640?0:14)),behavior:'smooth'})}
const PP=id=>S.P.find(p=>p.id===id);
const ST=k=>STORES[k];
const avatar=(k,size=40,fs)=>{const s=ST(k);return `<span class="av" style="width:${size}px;height:${size}px;background:${s.c};font-size:${fs||Math.round(size*.34)}px">${s.ini}</span>`};
const pav=(name,size=34)=>{const c=AVC[[...name].reduce((a,ch)=>a+ch.charCodeAt(0),0)%AVC.length];return `<span class="av" style="width:${size}px;height:${size}px;background:${c};font-size:${Math.round(size*.36)}px">${esc(name.split(' ').map(w=>w[0]).join('').slice(0,2))}</span>`};
const thumb=(p,v=0)=>`<span class="th" style="background:${p.g}">${art(p.art,v)}</span>`;
const PHONE_RE=/(\+?223[\s.]?)?\b\d{2}[\s.]?\d{2}[\s.]?\d{2}[\s.]?\d{2}\b/g;

let S;
function fresh(){
 const lang=S?S.lang:((navigator.language||'').toLowerCase().startsWith('fr')?'fr':'en');
 return {lang,view:'S',rv:'A',web:{page:'home',pid:null,cat:null,bag:[],drawer:false,pay:'cod',sz:null,col:0,last:null,q:''},
 cfg:{com:10,ret:24,refuse:3,gift:50},
 P:JSON.parse(JSON.stringify(P0)),
 feed:[['p1',0],['p6',0],['p2',0],['p5',0],['p7',0],['p3',0],['p8',0],['p4',0]].map(([pid,v],i)=>({k:'v'+i,pid,v,views:[124,88,41,63,57,72,33,19][i]*1000})),
 sh:{auth:'welcome',phone:'76 12 34 31',otp:'',name:'Sarah',ints:['fashion','beauty'],tab:'home',ftab:'fy',vid:0,liked:{},saved:{},fol:{},cart:[],stack:[],anim:false,sheet:null,pay:'om',addr:0,coupon:false,chats:{},cmts:{},search:'',cat:null,notifs:[],unread:0,coins:0,giftSel:'rose',ret:null,stab:'videos',gal:0,sz:null,col:0,qty:1,itab:'n'},
 me:{tab:'home',stack:[],otab:'new',bal:15000,res:0,due:0,ledger:[],codeIn:'',codeFor:null,bad:false,gifts:0,giftVal:0,liveOrders:0,likes:0,low:false,sheet:null,
  add:{art:'dress',v:1,name:'',price:'',stock:'',cat:'fashion',sz:['M','L']},post:{clip:null,pid:'p1',cap:'',stage:0,pct:0},pin:'p1',liveStart:null},
 ad:{tab:'dash',gmv:868500,ord:84,com:86850,mer:132,users:4180,online:312,held:254000,bals:1960000,gifts:18500,omN:61,moN:17,hours:[1,2,4,6,8,9,10,9,8,9,10,8],modal:null,drawer:null,of:'all',q:'',paidOut:0},
 orders:[],
 apps:[{id:'a1',n:'Glow Cosmetics',cat:'beauty',doc:['Malian ID + photo of the shop','Carte NINA + photo de la boutique'],when:['2 h ago','il y a 2 h'],st:null},{id:'a2',n:'ElectroPlus',cat:'tech',doc:['Business registration (RCCM)','Registre du commerce (RCCM)'],when:['5 h ago','il y a 5 h'],st:null},{id:'a3',n:'CarePharma',cat:'beauty',doc:['Pharmacy licence missing','Licence de pharmacie manquante'],when:['yesterday','hier'],reg:1,st:null}],
 cases:[],
 flags:[{id:'f2',k:'price',st:null},{id:'f3',k:'fail',st:null}],
 others:[{id:'SK-4826',s:'tec',c:'Laura P.',sub:9000,amt:10000,pay:'om',st:'out'},{id:'SK-4825',s:'sav',c:'James R.',sub:4500,amt:5500,pay:'cod',st:'del'},{id:'SK-4824',s:'snk',c:'Anna W.',sub:18000,amt:19000,pay:'moov',st:'acc'},{id:'SK-4823',s:'bog',c:'Lucas H.',sub:15000,amt:16000,pay:'cod',st:'del'},{id:'SK-4822',s:'kar',c:'Olivia S.',sub:6000,amt:7000,pay:'om',st:'del'}],
 log:[{tm:'14:52',en:'Daily reconciliation passed: 61 Orange Money and 17 Moov Money payments match the providers\u2019 records.',fr:'Rapprochement du jour réussi : 61 paiements Orange Money et 17 Moov Money concordent avec les opérateurs.'},{tm:'14:47',en:'<span class="k">SK-4825</span> delivered, confirmed with the shopper\u2019s code. 10% commission (450 FCFA) deducted from the merchant\u2019s prepaid balance.',fr:'<span class="k">SK-4825</span> livrée, confirmée avec le code du client. Commission de 10 % (450 FCFA) déduite du solde prépayé du marchand.'},{tm:'14:41',en:'Automatic backup completed and copied to a second location.',fr:'Sauvegarde automatique terminée et copiée vers un second site.'}],live:false,viewers:0,lchat:[],lci:0,seq:4827,
 tour:{auth:0,prod:0,chat:0,order:0,acc:0,del:0,post:0,web:0,gift:0,admin:0},
 toast:{S:null,M:null}};
}
S=fresh();

function log(en,fr){S.log.unshift({tm:clock(),en,fr,n:1});S.log.forEach((l,i)=>{if(i)l.n=0});S.log=S.log.slice(0,50);if(S.ad.tab)paintA()}
function toast(p,html,ic='bell'){S.toast[p]={html,ic};clearTimeout(toast['t'+p]);paintT(p);toast['t'+p]=setTimeout(()=>{S.toast[p]=null;paintT(p)},3600)}
function notify(en,fr,ic,oid){S.sh.notifs.unshift({en,fr,ic,oid,tm:clock(),nw:1});S.sh.unread++;if(S.sh.auth==='done'){toast('S',tr(en,fr),ic);updBadges()}}
function mob(to,en,fr){if(window.innerWidth>900||S.view===to)return;let el=$('mobt');if(!el){el=document.createElement('div');el.id='mobt';document.body.appendChild(el)}
 el.innerHTML=`<span>${tr(en,fr)}</span><button data-a="view" data-v="${to}">${tr('Open','Ouvrir')}</button>`;el.className='mobt';clearTimeout(mob.t);mob.t=setTimeout(()=>el.className='mobt off',5500)}

/* ================= SHOPPER ================= */
const sbar=lt=>`<div class="sbar ${lt?'lt':''}"><span>9:41</span><span class="ic">${IC.sig}<b style="font-size:12px">4G</b>${IC.bat}</span></div>`;
function hdr(title,opt={}){return `<div class="apphd ${opt.tt?'tt':''}">${opt.back!==false?`<button class="icb" data-a="${opt.backA||'s-pop'}" aria-label="${tr('Back','Retour')}">${IC.back}</button>`:''}<h3>${title}</h3>${opt.right||''}</div>`}
function cartCount(){return S.sh.cart.reduce((a,c)=>a+c.q,0)}
function tabbarS(dark){const t=S.sh.tab,c=cartCount(),u=S.sh.unread;
 const b=(k,ic,en,fr,bd)=>`<button data-a="s-tab" data-v="${k}" class="${t===k?'on':''}" id="tb-${k}">${t===k&&k==='home'?IC.homeF:IC[ic]}${tr(en,fr)}${bd?`<span class="bd">${bd}</span>`:''}</button>`;
 return `<nav class="tabbar ${dark?'dk':''}">${b('home','home','Home','Accueil')}${b('disc','compass','Discover','Découvrir')}${b('bag','bag','Bag','Panier',c||'')}${b('inbox','bell','Inbox','Messages',u||'')}${b('me','user','Profile','Profil')}</nav>`}
function updBadges(){const set=(id,n)=>{const b=$(id);if(!b)return;let d=b.querySelector('.bd');if(n){if(!d){d=document.createElement('span');d.className='bd';b.appendChild(d)}d.textContent=n;b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')}else if(d)d.remove()};set('tb-bag',cartCount());set('tb-inbox',S.sh.unread)}

/* ---- auth ---- */
function authScreen(){const sh=S.sh;
 if(sh.auth==='welcome')return `<div class="screen auth fade">${sbar(1)}<div class="top3">${mark('mark" style="width:64px;height:64px')}<h3>${tr('Shop the videos you love','Achetez ce que vous voyez en vidéo')}</h3><p>${tr('Discover Malian stores, watch their products, and buy safely.','Découvrez les boutiques du Mali, regardez leurs produits, achetez en sécurité.')}</p></div>
 <div class="sheetc"><div class="row" style="justify-content:space-between"><b>${tr('Language','Langue')}</b><div class="seg"><button data-a="lang" data-v="fr" class="${S.lang==='fr'?'on':''}">Français</button><button data-a="lang" data-v="en" class="${S.lang==='en'?'on':''}">English</button></div></div>
 <button class="btn" data-a="s-auth" data-v="phone" style="margin-top:8px">${IC.phone}${tr('Continue with my phone number','Continuer avec mon numéro')}</button>
 <button class="btn line" data-a="s-skip">${tr('Explore without an account','Explorer sans compte')}</button>
 <p class="xs mut" style="text-align:center;margin:auto 0 18px">${tr('By continuing you accept the SELLTIK terms and privacy policy.','En continuant, vous acceptez les conditions et la politique de confidentialité de SELLTIK.')}</p></div></div>`;
 if(sh.auth==='phone')return `<div class="screen push">${sbar()}${hdr('',{backA:'s-authback'})}<div class="body"><h3 style="font-size:24px;font-weight:800">${tr('Your phone number','Votre numéro de téléphone')}</h3><p class="mut sm" style="margin:6px 0 18px">${tr('We will send you a 6-digit code by SMS. No password needed.','Nous vous envoyons un code à 6 chiffres par SMS. Pas de mot de passe.')}</p>
 <div class="phonein"><span class="cc">🇲🇱 +223</span><input id="s-ph" inputmode="tel" value="${esc(sh.phone)}" aria-label="${tr('Phone number','Numéro de téléphone')}"></div>
 <div class="prot" style="margin-top:14px">${IC.lock}<span>${tr('Your number is never shown to merchants. Chats and deliveries go through SELLTIK.','Votre numéro n\u2019est jamais montré aux marchands. Discussions et livraisons passent par SELLTIK.')}</span></div>
 <button class="btn" data-a="s-auth" data-v="otp" style="margin-top:18px">${tr('Send the code','Envoyer le code')}</button></div></div>`;
 if(sh.auth==='otp')return `<div class="screen push">${sbar()}${hdr('',{backA:'s-authback'})}<div class="body"><h3 style="font-size:24px;font-weight:800">${tr('Enter the code','Saisissez le code')}</h3><p class="mut sm" style="margin:6px 0 18px">${tr('Sent by SMS to','Envoyé par SMS au')} +223 ${esc(sh.phone)}</p>
 <div class="otp" id="otp">${[0,1,2,3,4,5].map(i=>`<span class="${sh.otp[i]?'f':''}">${sh.otp[i]||''}</span>`).join('')}</div>
 <p class="sm mut" style="text-align:center">${sh.otp.length<6?tr('Reading the SMS automatically…','Lecture automatique du SMS…'):tr('Code verified','Code vérifié')+' ✓'}</p>
 <p class="xs mut" style="text-align:center;margin-top:18px">${tr('Too many wrong codes lock sign-in for 15 minutes.','Trop de codes erronés bloquent la connexion 15 minutes.')}</p></div></div>`;
 if(sh.auth==='name')return `<div class="screen push">${sbar()}${hdr('',{backA:'s-authback'})}<div class="body"><h3 style="font-size:24px;font-weight:800">${tr('Welcome to SELLTIK','Bienvenue sur SELLTIK')}</h3><p class="mut sm" style="margin:6px 0 16px">${tr('Tell us your name and what you like.','Dites-nous votre prénom et ce que vous aimez.')}</p>
 <div class="fld"><label for="s-nm">${tr('First name','Prénom')}</label><input id="s-nm" value="${esc(sh.name)}"></div>
 <div class="lbl">${tr('Your interests','Vos centres d\u2019intérêt')}</div><div class="interest">${CATS.slice(0,6).map(([k,n])=>`<button data-a="s-int" data-v="${k}" class="${sh.ints.includes(k)?'on':''}">${IC[CATIC[k]]}${N(n)}</button>`).join('')}</div>
 <button class="btn" data-a="s-auth" data-v="done" style="margin-top:20px">${tr('Start watching','Commencer')}</button></div></div>`;
 return '';
}

/* ---- feed ---- */
function feedList(){const sh=S.sh;return sh.ftab==='fo'?S.feed.filter(f=>sh.fol[PP(f.pid).s]):S.feed}
function vidHTML(f,i,on){const p=PP(f.pid),st=ST(p.s),sh=S.sh,lk=sh.liked[f.k],sv=sh.saved[f.k],fo=sh.fol[p.s];
 const v2=p.v.length>1?p.v[1]:f.v;
 return `<section class="vid ${on?'on':''}" data-i="${i}" data-k="${f.k}" data-pid="${p.id}">
 <div class="vbg" style="--g:${p.g}"><div class="blob b1" style="--c1:${p.c1}"></div><div class="blob b2" style="--c2:${p.c2}"></div><div class="blob b3"></div><div class="rays"></div><div class="floor"></div></div>
 <div class="shot s1"><div class="prod">${art(p.art,f.v)}</div><div class="stk">${N(p.stk[0])}</div></div>
 <div class="shot s2"><div class="prod">${art(p.art,f.v)}</div><div class="stk">${N(p.stk[1])}<br><em>${fc(p.p)}</em></div></div>
 <div class="shot s3"><div class="prod">${art(p.art,v2)}</div><div class="stk">${N(p.stk[2])}</div></div>
 <div class="vshade"></div>
 <div class="rail">
  <button data-a="s-store" data-v="${p.s}" aria-label="${st.n}">${avatar(p.s,48).replace(/<\/span>$/,`<span class="plus ${fo?'ok':''}" data-a="s-follow" data-v="${p.s}" data-fol="${p.s}">${fo?IC.check:IC.plus}</span></span>`)}</button>
  <button data-a="s-like" data-v="${f.k}" class="lkb ${lk?'on':''}" aria-label="${tr('Like','J\u2019aime')}">${IC.heartF}<span>${kfmt(p.lk+(lk?1:0))}</span></button>
  <button data-a="s-cmts" data-v="${p.id}" aria-label="${tr('Comments','Commentaires')}">${IC.cmtF}<span>${kfmt(p.cm+(sh.cmts[p.id]||[]).length)}</span></button>
  <button data-a="s-save" data-v="${f.k}" class="sv ${sv?'on':''}" aria-label="${tr('Save','Enregistrer')}">${IC.bookF}<span>${kfmt(Math.round(p.lk/9)+(sv?1:0))}</span></button>
  <button data-a="s-share" data-v="${p.id}" aria-label="${tr('Share','Partager')}">${IC.shareF}<span>${kfmt(p.sh)}</span></button>
  <span class="disc" style="--c:${st.c}"><i></i></span>
 </div>
 <div class="cap"><div class="who">${st.n} <span class="vbadge">${IC.check}</span>${f.nw?`<span class="pill" style="background:var(--coral);color:#fff">${tr('New','Nouveau')}</span>`:''}</div>
 <p>${esc(f.cap||N(p.cap))} <b>${p.tags}</b></p>
 <button class="ptag" data-a="s-prod" data-v="${p.id}">${thumb(p,f.v)}<span class="nm"><span>${N(p.n)}</span><b>${fc(p.p)}</b>${p.old?`<s>${nf(p.old)}</s>`:''}</span><span class="add" data-a="s-quick" data-v="${p.id}" aria-label="${tr('Add to bag','Ajouter au panier')}">${IC.bag}</span></button></div>
 <div class="vprog"><i></i></div></section>`}
function homeScreen(){const sh=S.sh,list=feedList();
 const top=`<div class="ftop"><button data-a="s-ftab" data-v="fo" class="${sh.ftab==='fo'?'on':''}">${tr('Following','Abonnements')}</button><button data-a="s-ftab" data-v="fy" class="${sh.ftab==='fy'?'on':''}">${tr('For you','Pour toi')}</button><button data-a="s-golive" class="lv">LIVE${S.live?'<i>●</i>':''}</button><button class="srch" data-a="s-tab" data-v="disc" aria-label="${tr('Search','Rechercher')}">${IC.search}</button></div>`;
 const body=list.length?list.map((f,i)=>vidHTML(f,i,i===Math.min(sh.vid,list.length-1))).join(''):`<div style="height:100%;display:grid;place-items:center;color:#fff;text-align:center;padding:40px"><div>${IC.users.replace('<svg','<svg style="width:48px;height:48px;margin:0 auto 10px;opacity:.6"')}<b>${tr('No stores followed yet','Aucune boutique suivie')}</b><p class="sm" style="opacity:.75">${tr('Tap + on a store in For you to follow it.','Touchez + sur une boutique dans Pour toi pour la suivre.')}</p></div></div>`;
 return `<div class="screen">${sbar(1)}<div class="feedwrap">${top}<div class="feed" id="feed">${body}</div><button class="mute" aria-label="Sound">${IC.mute}</button></div>${tabbarS(1)}</div>`}

/* ---- discover ---- */
function pcard(p){return `<button class="pcard" data-a="s-prod" data-v="${p.id}"><span class="im" style="background:${p.g}">${art(p.art,p.v[0])}${p.old?`<span class="off">−${Math.round((1-p.p/p.old)*100)}%</span>`:''}<span class="play">${IC.play}${kfmt(p.lk*7)}</span></span><span class="nm">${N(p.n)}</span><span class="pr">${fc(p.p)}${p.old?`<s>${nf(p.old)}</s>`:''}</span><span class="xs mut">${ST(p.s).n} · <span class="stars">★</span> ${p.rt}</span></button>`}
function discScreen(){const sh=S.sh,q=sh.search.trim().toLowerCase();
 let list=S.P.filter(p=>(!sh.cat||p.cat===sh.cat)&&(!q||N(p.n).toLowerCase().includes(q)||ST(p.s).n.toLowerCase().includes(q)));
 return `<div class="screen">${sbar()}<div class="apphd tt"><h3>${tr('Discover','Découvrir')}</h3></div><div class="body">
 <label class="search">${IC.search}<input id="s-q" placeholder="${tr('Search products or stores','Produits ou boutiques')}" value="${esc(sh.search)}"></label>
 ${!q&&!sh.cat?`<div style="height:14px"></div>${S.live?`<button class="banner" data-a="s-golive" style="background:linear-gradient(135deg,#E4572E,#7a1f10);width:100%;text-align:left"><span class="pill" style="background:#fff;color:var(--coral2);width:max-content">● LIVE</span><h4>${tr('Nova Style is live now','Nova Style est en live')}</h4><p>${nf(S.viewers)} ${tr('watching · new wax collection','spectateurs · nouvelle collection wax')}</p><span class="art">${art('dress',0)}</span></button>`:`<div class="banner" style="background:linear-gradient(135deg,var(--teal),var(--navy))"><h4>${tr('Pay on delivery, everywhere in Bamako','Payez à la livraison, partout à Bamako')}</h4><p>${tr('Or pay online: your money is held until you receive your order.','Ou payez en ligne : votre argent est gardé jusqu\u2019à la livraison.')}</p><span class="art">${art('bag')}</span></div>`}
 <div class="lbl">${tr('Categories','Catégories')}</div>`:'<div style="height:10px"></div>'}
 <div class="${!q&&!sh.cat?'cats':'chips scroll'}">${CATS.map(([k,n])=>!q&&!sh.cat?`<button data-a="s-cat" data-v="${k}"><span>${IC[CATIC[k]]}</span>${N(n)}</button>`:`<button class="chip ${sh.cat===k?'on':''}" data-a="s-cat" data-v="${k}">${N(n)}</button>`).join('')}</div>
 ${!q&&!sh.cat?`<div class="lbl">${tr('Top stores','Boutiques populaires')}</div><div class="storesrow">${Object.keys(STORES).map(k=>`<button data-a="s-store" data-v="${k}">${avatar(k,62)}${ST(k).n}</button>`).join('')}</div>`:''}
 <div class="lbl">${q?tr(`Results for “${esc(sh.search)}”`,`Résultats pour « ${esc(sh.search)} »`):sh.cat?N(CATS.find(c=>c[0]===sh.cat)[1]):tr('Trending in Bamako','Tendances à Bamako')}</div>
 ${list.length?`<div class="grid2">${list.map(pcard).join('')}</div>`:`<div class="empty">${IC.search}${tr('Nothing found. Try another word.','Aucun résultat. Essayez un autre mot.')}</div>`}
 </div>${tabbarS()}</div>`}

/* ---- store ---- */
function storeScreen(k){const s=ST(k),sh=S.sh,fo=sh.fol[k],prods=S.P.filter(p=>p.s===k),vids=S.feed.filter(f=>PP(f.pid).s===k);
 return `<div class="screen ${S.sh.anim?'push':''}">${sbar(1)}<div class="body" style="padding-top:0">
 <div class="cover" style="background:${s.cov}"><span class="art">${art(prods[0]?.art||'bag',prods[0]?.v[0]||0)}</span><button class="icb" data-a="s-pop" style="position:absolute;top:52px;left:16px;background:rgba(255,255,255,.9)" aria-label="${tr('Back','Retour')}">${IC.back}</button></div>
 <div class="shead">${avatar(k,76)}<div style="flex:1;padding-bottom:4px"><h3 style="font-size:19px;font-weight:800;display:flex;align-items:center;gap:6px">${s.n}<span class="vbadge">${IC.check}</span></h3><div class="xs mut">${IC.pin.replace('<svg','<svg style="width:12px;display:inline;vertical-align:-1px"')} ${s.city}, Bamako · ${tr('Verified merchant','Marchand vérifié')}</div></div></div>
 <div class="sstats"><div><b>${kfmt(s.f+(fo?1:0))}</b>${tr('followers','abonnés')}</div><div><b>${kfmt(s.sales)}</b>${tr('sales','ventes')}</div><div><b>★ ${s.rt}</b>${tr('rating','note')}</div><div><b>98%</b>${tr('on time','à l\u2019heure')}</div></div>
 <p class="sm" style="margin:0 0 12px">${N(s.bio)}</p>
 <div class="row"><button class="btn ${fo?'soft':''}" data-a="s-follow" data-v="${k}">${fo?IC.check+tr('Following','Abonné'):IC.plus+tr('Follow','Suivre')}</button><button class="btn line" data-a="s-chat" data-v="${prods[0]?.id||''}">${IC.chat}${tr('Message','Écrire')}</button></div>
 <div class="stabs"><button data-a="s-stab" data-v="videos" class="${sh.stab==='videos'?'on':''}">${tr('Videos','Vidéos')}</button><button data-a="s-stab" data-v="prods" class="${sh.stab==='prods'?'on':''}">${tr('Products','Produits')} · ${prods.length}</button><button data-a="s-stab" data-v="revs" class="${sh.stab==='revs'?'on':''}">${tr('Reviews','Avis')}</button></div>
 ${sh.stab==='videos'?(vids.length?`<div class="vgrid">${vids.map(f=>{const p=PP(f.pid);return `<button data-a="s-openvid" data-v="${f.k}" style="background:${p.g}">${art(p.art,f.v,'a')}<span class="vw">${IC.play}${kfmt(f.views)}</span></button>`}).join('')}</div>`:`<div class="empty">${tr('No videos yet.','Pas encore de vidéos.')}</div>`)
 :sh.stab==='prods'?`<div class="grid2">${prods.map(pcard).join('')}</div>`
 :REVS.map((r,i)=>`<div class="rev"><div class="row">${pav(SHOPPERS[i+3],30)}<b class="sm">${SHOPPERS[i+3]}</b><span class="stars sm" style="margin-left:auto">${'★'.repeat(r[0])}</span></div><p class="sm" style="margin:6px 0 2px">${N(r[1])}</p><span class="xs" style="color:var(--teal2);font-weight:700">✓ ${tr('Verified purchase','Achat vérifié')}</span></div>`).join('')}
 </div></div>`}

/* ---- product ---- */
function prodScreen(id){const p=PP(id),s=ST(p.s),sh=S.sh;const slides=[...p.v.map(v=>['a',v]),['vid',p.v[0]]];
 return `<div class="screen ${sh.anim?'push':''}">${sbar()}${hdr(s.n,{right:`<button class="icb" data-a="s-share" data-v="${p.id}" aria-label="${tr('Share','Partager')}">${IC.shareF}</button><button class="icb" data-a="s-tab" data-v="bag" aria-label="${tr('Bag','Panier')}">${IC.bag}${cartCount()?`<span class="bd">${cartCount()}</span>`:''}</button>`})}
 <div class="body">
 <div class="gal"><div class="track" id="gal">${slides.map(([t,v])=>`<div class="slide" style="background:${p.g}">${art(p.art,v)}${t==='vid'?`<span class="vtag">${IC.play}${tr('Watch video','Voir la vidéo')}</span>`:''}</div>`).join('')}</div><div class="dots" id="gdots">${slides.map((_,i)=>`<i class="${i===0?'on':''}"></i>`).join('')}</div></div>
 <h3 style="font-size:20px;font-weight:800;margin:14px 0 4px">${N(p.n)}</h3>
 <div class="row" style="justify-content:space-between"><span class="price">${fc(p.p)}${p.old?`<s>${nf(p.old)}</s>`:''}</span><span class="sm"><span class="stars">★</span> <b>${p.rt}</b> <span class="mut">(${p.rv})</span></span></div>
 <div class="xs mut" style="margin-top:2px">${p.st<=6?`<b style="color:var(--coral2)">${tr(`Only ${p.st} left`,`Plus que ${p.st}`)}</b>`:`${p.st} ${tr('in stock','en stock')}`} · ${kfmt(p.lk*3)} ${tr('sold','vendus')}</div>
 ${p.sz.length?`<div class="lbl">${tr('Size','Taille')}</div><div class="chips">${p.sz.map(z=>`<button class="chip sq ${sh.sz===z?'on':''}" data-a="s-sz" data-v="${z}">${z}</button>`).join('')}</div>`:''}
 ${p.col.length?`<div class="lbl">${tr('Colour','Couleur')}</div><div class="chips">${p.col.map((c,i)=>`<button class="sw ${sh.col===i?'on':''}" data-a="s-col" data-v="${i}" aria-label="${tr('Colour','Couleur')} ${i+1}"><i style="background:${c}"></i></button>`).join('')}</div>`:''}
 <div class="lbl">${tr('Quantity','Quantité')}</div><div class="qty"><button data-a="s-qty1" data-d="-1" aria-label="−">−</button><span id="pq">${sh.qty}</span><button data-a="s-qty1" data-d="1" aria-label="+">+</button></div>
 <div class="hr"></div>
 <div class="deliv">${IC.truck}<div class="sm"><b>${tr('Delivered today','Livré aujourd\u2019hui')}</b> · 1 000 FCFA ${tr('to','à')} ACI 2000<div class="xs mut">${tr('Order before 4 pm. Pay on delivery or online.','Commandez avant 16 h. Paiement à la livraison ou en ligne.')}</div></div></div>
 <div class="prot">${IC.shield}<span><b>${tr('SELLTIK buyer protection.','Protection acheteur SELLTIK.')}</b> ${tr(`Online payments are held until you confirm delivery, and you have ${S.cfg.ret} hours to request a return. Only for orders placed on SELLTIK.`,`Les paiements en ligne sont gardés jusqu\u2019à la livraison, et vous avez ${S.cfg.ret} heures pour demander un retour. Uniquement pour les commandes passées sur SELLTIK.`)}</span></div>
 <button class="lrow" data-a="s-store" data-v="${p.s}" style="margin-top:6px">${avatar(p.s,42)}<span class="lt">${s.n} <span class="vbadge" style="display:inline-grid;vertical-align:-2px">${IC.check}</span><small>★ ${s.rt} · ${kfmt(s.f)} ${tr('followers','abonnés')} · ${tr('replies in ~5 min','répond en ~5 min')}</small></span><span class="chev">${IC.chev}</span></button>
 <div class="lbl">${tr('Reviews','Avis')} · ${p.rv}</div>
 ${REVS.map((r,i)=>`<div class="rev"><div class="row">${pav(SHOPPERS[i],28)}<b class="sm">${SHOPPERS[i]}</b><span class="stars sm" style="margin-left:auto">${'★'.repeat(r[0])}</span></div><p class="sm" style="margin:6px 0 2px">${N(r[1])}</p><span class="xs" style="color:var(--teal2);font-weight:700">✓ ${tr('Verified purchase','Achat vérifié')}</span></div>`).join('')}
 </div>
 <div class="buybar"><button class="icb" data-a="s-chat" data-v="${p.id}" aria-label="${tr('Chat','Discuter')}">${IC.chat}</button><button class="btn line" data-a="s-add" data-v="${p.id}">${tr('Add to bag','Ajouter')}</button><button class="btn" data-a="s-buy" data-v="${p.id}">${tr('Buy now','Acheter')}</button></div></div>`}

/* ---- chat ---- */
function chatScreen(id){const p=PP(id),s=ST(p.s),msgs=S.sh.chats[id]||[];
 return `<div class="screen ${S.sh.anim?'push':''}">${sbar()}${hdr(`<span style="display:flex;align-items:center;gap:8px">${avatar(p.s,34)}<span style="line-height:1.15">${s.n}<br><small class="xs" style="color:var(--teal2);font-weight:700">● ${tr('Online','En ligne')}</small></span></span>`)}
 <div class="body" id="chatb"><div class="chatb">
 <div class="msg sys">${IC.shield}<span>${tr('For your safety, phone numbers and outside links are hidden. Keep payments on SELLTIK to stay protected.','Pour votre sécurité, numéros et liens externes sont masqués. Payez sur SELLTIK pour rester protégé.')}</span></div>
 <div class="msg me"><div class="pc">${thumb(p,p.v[0])}<div class="xs"><b>${N(p.n)}</b><br>${fc(p.p)}</div></div></div>
 ${msgs.map(m=>`<div class="msg ${m.w}">${m.w==='sys'?IC.shield:''}<span>${m.h}</span></div>`).join('')}
 ${S.sh.typing===id?'<div class="typing"><i></i><i></i><i></i></div>':''}</div></div>
 <div class="quick">${[['q1','Is it available in M?','Disponible en M ?'],['q2','Can you send me your number?','Tu peux m\u2019envoyer ton numéro ?'],['q3','Delivery to ACI 2000 today?','Livraison à ACI 2000 aujourd\u2019hui ?']].map(q=>`<button class="chip" data-a="s-q" data-v="${q[0]}">${tr(q[1],q[2])}</button>`).join('')}</div>
 <div class="composer"><input id="s-msg" placeholder="${tr('Write a message…','Écrire un message…')}"><button data-a="s-send" aria-label="${tr('Send','Envoyer')}">${IC.send}</button></div></div>`}

/* ---- bag / checkout ---- */
function bagTotals(){const sh=S.sh,sub=sh.cart.reduce((a,c)=>a+PP(c.pid).p*c.q,0),stores=[...new Set(sh.cart.map(c=>PP(c.pid).s))],fee=1000*stores.length,disc=sh.coupon?Math.min(1000,sub):0;return {sub,stores,fee,disc,tot:sub+fee-disc}}
function bagScreen(){const sh=S.sh;
 if(!sh.cart.length)return `<div class="screen">${sbar()}<div class="apphd tt"><h3>${tr('Bag','Panier')}</h3></div><div class="body"><div class="empty" style="margin-top:40px">${IC.bag}<b>${tr('Your bag is empty','Votre panier est vide')}</b><br>${tr('Tap the bag on any video to add a product.','Touchez le panier sur une vidéo pour ajouter un produit.')}</div><button class="btn" data-a="s-tab" data-v="home" style="margin-top:16px">${tr('Watch videos','Voir les vidéos')}</button></div>${tabbarS()}</div>`;
 const T=bagTotals();
 return `<div class="screen">${sbar()}<div class="apphd tt"><h3>${tr('Bag','Panier')}</h3><span class="pill">${cartCount()} ${tr('items','articles')}</span></div><div class="body">
 ${T.stores.map(k=>`<div class="cgroup"><div class="gh">${avatar(k,26)}${ST(k).n}<span class="vbadge">${IC.check}</span><span class="xs mut" style="margin-left:auto;font-weight:600">${tr('Delivery','Livraison')} 1 000 FCFA</span></div>
 ${sh.cart.map((c,i)=>{const p=PP(c.pid);if(p.s!==k)return '';return `<div class="citem">${thumb(p,c.v||0)}<div class="in"><b>${N(p.n)}</b><span class="xs mut">${[c.sz,c.col!=null&&p.col.length?tr('colour ','couleur ')+(c.col+1):null].filter(Boolean).join(' · ')||'&nbsp;'}</span><div class="row" style="justify-content:space-between;margin-top:4px"><b style="color:var(--teal2);font-size:14px">${fc(p.p)}</b><div class="qty"><button data-a="s-cq" data-v="${i}" data-d="-1" aria-label="−">−</button>${c.q}<button data-a="s-cq" data-v="${i}" data-d="1" aria-label="+">+</button></div></div></div></div>`}).join('')}</div>`).join('')}
 <button class="opt ${sh.coupon?'on':''}" data-a="s-coupon"><span class="lg" style="background:var(--gold)">${IC.tag}</span><span><b>${sh.coupon?tr('BIENVENUE applied','BIENVENUE appliqué'):tr('Use code BIENVENUE','Utiliser le code BIENVENUE')}</b><small>${tr('−1 000 FCFA on your first order','−1 000 FCFA sur votre première commande')}</small></span><span class="rd"></span></button>
 <div class="card" style="margin-top:12px"><div class="sumrow"><span>${tr('Products','Produits')}</span><span>${fc(T.sub)}</span></div><div class="sumrow"><span>${tr('Delivery','Livraison')}${T.stores.length>1?` (${T.stores.length} ${tr('stores','boutiques')})`:''}</span><span>${fc(T.fee)}</span></div>${T.disc?`<div class="sumrow" style="color:var(--teal2)"><span>BIENVENUE</span><span>−${fc(T.disc)}</span></div>`:''}<div class="sumrow tot"><span>${tr('Total','Total')}</span><span>${fc(T.tot)}</span></div></div>
 ${T.stores.length>1?`<p class="xs mut">${tr(`Your bag is from ${T.stores.length} stores, so ${T.stores.length} deliveries will be created.`,`Votre panier vient de ${T.stores.length} boutiques : ${T.stores.length} livraisons seront créées.`)}</p>`:''}
 <button class="btn" data-a="s-push" data-v="checkout" style="margin-top:12px">${tr('Checkout','Commander')} · ${fc(T.tot)}</button></div>${tabbarS()}</div>`}
function checkoutScreen(){const sh=S.sh,T=bagTotals();
 const addrs=[[tr('Home','Maison'),'ACI 2000, '+tr('near the Total station · blue gate','près de la station Total · portail bleu')],[tr('Work','Travail'),'Hamdallaye ACI, '+tr('Immeuble Kanté, 2nd floor','Immeuble Kanté, 2e étage')]];
 const po=(k,lg,bg,t1,t2)=>`<button class="opt ${sh.pay===k?'on':''}" data-a="s-pay" data-v="${k}"><span class="lg" style="background:${bg}">${lg}</span><span><b>${t1}</b><small>${t2}</small></span><span class="rd"></span></button>`;
 return `<div class="screen ${sh.anim?'push':''}">${sbar()}${hdr(tr('Checkout','Commande'))}<div class="body">
 <div class="lbl" style="margin-top:4px">${tr('Deliver to','Livrer à')}</div><div style="display:grid;gap:8px">${addrs.map((a,i)=>`<button class="opt ${sh.addr===i?'on':''}" data-a="s-addr" data-v="${i}"><span class="lg" style="background:var(--navy)">${IC.pin}</span><span><b>${a[0]}</b><small>${a[1]}</small></span><span class="rd"></span></button>`).join('')}</div>
 <div class="lbl">${tr('Delivery','Livraison')}</div><div class="card sm row">${IC.clock.replace('<svg','<svg style="width:22px;color:var(--teal2)"')}<span><b>${tr('Today, 2 pm – 5 pm','Aujourd\u2019hui, 14 h – 17 h')}</b><br><span class="mut xs">${tr('The delivery person calls you through SELLTIK. Your number stays hidden.','Le livreur vous appelle via SELLTIK. Votre numéro reste masqué.')}</span></span></div>
 <div class="lbl">${tr('Payment','Paiement')}</div><div style="display:grid;gap:8px">
 ${po('om','OM','#FF7900','Orange Money',tr('Held by SELLTIK until you receive your order','Gardé par SELLTIK jusqu\u2019à la livraison'))}
 ${po('moov','MOOV','#0066B3','Moov Money',tr('Held by SELLTIK until you receive your order','Gardé par SELLTIK jusqu\u2019à la livraison'))}
 ${po('cod','CFA','#17233F',tr('Pay on delivery','Payer à la livraison'),tr('Cash to the delivery person','En espèces au livreur'))}</div>
 <div class="card" style="margin-top:14px"><div class="sumrow"><span>${tr('Products','Produits')}</span><span>${fc(T.sub)}</span></div><div class="sumrow"><span>${tr('Delivery','Livraison')}</span><span>${fc(T.fee)}</span></div>${T.disc?`<div class="sumrow" style="color:var(--teal2)"><span>BIENVENUE</span><span>−${fc(T.disc)}</span></div>`:''}<div class="sumrow tot"><span>${tr('Total','Total')}</span><span>${fc(T.tot)}</span></div></div>
 <div class="prot" style="margin-top:12px">${IC.shield}<span>${sh.pay==='cod'?tr('Check your order before paying. Refusing a delivery without reason counts toward the refusal limit.','Vérifiez votre commande avant de payer. Refuser une livraison sans raison compte dans la limite de refus.'):tr('SELLTIK holds your payment and only pays the store after you confirm delivery with your code.','SELLTIK garde votre paiement et ne paie la boutique qu\u2019après confirmation de la livraison avec votre code.')}</span></div>
 </div><div class="buybar"><button class="btn" data-a="s-place">${sh.pay==='cod'?tr('Place order','Commander'):tr('Pay','Payer')} · ${fc(T.tot)}</button></div></div>`}
function doneScreen(){const o=S.orders.find(x=>x.id===S.sh.lastOrder);const many=S.orders.filter(x=>x.batch===o.batch);
 return `<div class="screen fade">${sbar()}<div class="confetti">${Array.from({length:40},(_,i)=>`<i style="left:${(i*37)%100}%;background:${['#0FA38F','#F5B43C','#FF5A3C','#2E5BBA'][i%4]};animation-delay:${(i%10)*.06}s"></i>`).join('')}</div>
 <div class="body"><div class="success"><div class="ok">${IC.check}</div><h3 style="font-size:24px;font-weight:800">${tr('Order confirmed','Commande confirmée')}</h3><p class="mut sm" style="margin:6px 20px 18px">${o.pay==='cod'?tr('Pay in cash when it arrives.','Payez en espèces à la réception.'):tr('Payment received and held safely by SELLTIK until delivery.','Paiement reçu et gardé en sécurité par SELLTIK jusqu\u2019à la livraison.')}</p></div>
 ${many.map(x=>`<div class="card row" style="margin-bottom:8px">${avatar(x.s,36)}<div style="flex:1"><b class="sm">${x.id}</b><div class="xs mut">${ST(x.s).n} · ${fc(x.amt)}</div></div><span class="pill g">${tr('Waiting for store','En attente')}</span></div>`).join('')}
 <div class="codebox" style="margin-top:8px"><div class="sm" style="opacity:.8">${tr('Your delivery code','Votre code de livraison')}</div><div class="code">${o.code.split('').map(d=>`<span>${d}</span>`).join('')}</div><div class="xs" style="opacity:.75">${tr('Give it only when you have your order in hand.','Donnez-le seulement quand vous avez votre commande.')}</div></div>
 <div class="row" style="margin-top:16px"><button class="btn soft" data-a="s-tab" data-v="home">${tr('Keep shopping','Continuer')}</button><button class="btn" data-a="s-order" data-v="${o.id}">${tr('Track order','Suivre')}</button></div></div></div>`}

/* ---- orders ---- */
const STEPS=['placed','acc','prep','out','del'];
const STL={placed:['Order placed','Commande passée'],acc:['Accepted by the store','Acceptée par la boutique'],prep:['Being prepared','En préparation'],out:['Out for delivery','En livraison'],del:['Delivered','Livrée'],dec:['Declined by the store','Refusée par la boutique']};
function oPill(o){if(o.cancelled)return `<span class="pill c">${tr('Cancelled','Annulée')}</span>`;if(o.refunded)return `<span class="pill c">${tr('Refunded','Remboursée')}</span>`;if(o.ret&&!o.caseDone)return `<span class="pill g">${tr('Return requested','Retour demandé')}</span>`;if(o.st==='del')return `<span class="pill t">${tr('Delivered','Livrée')}</span>`;if(o.st==='dec')return `<span class="pill c">${tr('Declined','Refusée')}</span>`;if(o.st==='out')return `<span class="pill n">${tr('On the way','En route')}</span>`;return `<span class="pill g">${N(STL[o.st])}</span>`}
function ordersScreen(){const list=S.orders.filter(o=>!o.web);
 return `<div class="screen ${S.sh.anim?'push':''}">${sbar()}${hdr(tr('My orders','Mes commandes'))}<div class="body">${list.length?list.map(o=>{const p=PP(o.items[0].pid);return `<button class="ocard" data-a="s-order" data-v="${o.id}"><div class="oh"><b class="sm">${o.id} · ${ST(o.s).n}</b>${oPill(o)}</div><div class="oi">${thumb(p,o.items[0].v||0)}<div style="flex:1"><div class="sm">${o.items.map(c=>N(PP(c.pid).n)+' ×'+c.q).join(', ')}</div><b style="font-size:14px">${fc(o.amt)}</b> <span class="xs mut">· ${o.pay==='cod'?tr('on delivery','à la livraison'):o.pay==='om'?'Orange Money':'Moov Money'}</span></div><span class="chev" style="width:18px;color:var(--mut2)">${IC.chev}</span></div></button>`}).join(''):`<div class="empty">${IC.box}${tr('No orders yet.','Aucune commande.')}</div>`}</div></div>`}
function mapSVG(o){const out=o.st==='out',del=o.st==='del';const route='M60 140 C 110 140, 120 100, 170 98 S 240 60, 282 52';
 return `<div class="map"><svg viewBox="0 0 340 190" preserveAspectRatio="xMidYMid slice"><rect width="340" height="190" fill="#EEF3EF"/><g fill="#E2E9E4">${Array.from({length:40},(_,i)=>`<rect x="${(i*53)%340}" y="${(i*29)%190}" width="${18+(i*7)%20}" height="${12+(i*5)%14}" rx="3"/>`).join('')}</g>
 <path d="M-10 172 C 80 150, 200 190, 350 150" stroke="#BFDCDA" stroke-width="26" fill="none"/><text x="250" y="174" font-size="10" font-style="italic" fill="#5c8f8b" font-family="sans-serif">Niger</text>
 <g stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"><path d="M0 98H340M170 0V190M30 20L300 170M0 50C100 60 200 40 340 30"/></g>
 <path d="${route}" stroke="var(--teal)" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-dasharray="${out||del?'0':'2 8'}"/>
 <g transform="translate(60 140)"><circle r="11" fill="#fff" stroke="var(--navy)" stroke-width="3"/><text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="var(--navy)" font-family="sans-serif">${ST(o.s).ini[0]}</text></g>
 <g transform="translate(282 52)"><path d="M0 -22c-7 0-12 5-12 11.5C-12-2 0 6 0 6S12-2 12-10.5C12-17 7-22 0-22z" fill="var(--coral)"/><circle cy="-10.5" r="4.5" fill="#fff"/></g>
 ${out?`<g><circle r="13" fill="var(--teal)" opacity=".25"><animate attributeName="r" values="10;18;10" dur="1.6s" repeatCount="indefinite"/></circle><circle r="8" fill="var(--teal)" stroke="#fff" stroke-width="3"/><animateMotion dur="16s" repeatCount="indefinite" path="${route}"/></g>`:''}
 </svg>${out?`<span class="eta">${tr('Arriving in about 25 min','Arrivée dans 25 min environ')}</span>`:del?`<span class="eta" style="color:var(--teal2)">✓ ${tr('Delivered','Livrée')}</span>`:''}</div>`}
function orderScreen(id){const o=S.orders.find(x=>x.id===id),si=STEPS.indexOf(o.st),s=ST(o.s);
 const canRet=o.st==='del'&&!o.ret&&!o.refunded;
 return `<div class="screen ${S.sh.anim?'push':''}">${sbar()}${hdr(o.id,{right:oPill(o)})}<div class="body">
 ${o.st!=='dec'?mapSVG(o):''}
 ${o.st!=='del'&&o.st!=='dec'?`<div class="codebox"><div class="sm" style="opacity:.8">${tr('Your delivery code','Votre code de livraison')}</div><div class="code">${o.code.split('').map(d=>`<span>${d}</span>`).join('')}</div><div class="xs" style="opacity:.75">${tr('Give it only when you have your order in hand.','Donnez-le seulement quand vous avez votre commande.')}</div></div>`:''}
 <div class="lbl">${tr('Status','Suivi')}</div>
 ${o.st==='dec'?`<div class="prot warn">${IC.alert}<span>${tr('The store could not take this order.','La boutique n\u2019a pas pu prendre cette commande.')} ${o.pay!=='cod'?tr('You have been refunded in full.','Vous avez été remboursé en totalité.'):''}</span></div>`:`<ul class="tl">${STEPS.map((k,i)=>`<li class="${i<=si?'ok':''} ${i===si+1?'cur':''}"><span class="d">${i<=si?IC.check:''}</span><span><b>${N(STL[k])}</b>${o.t[k]?`<small>${o.t[k]}</small>`:''}</span></li>`).join('')}</ul>`}
 ${o.ret?`<div class="prot ${o.refunded?'':'info'}" style="margin-top:12px">${IC.undo}<span>${o.refunded?tr(`Refund of ${fc(o.amt)} sent to your mobile money.`,`Remboursement de ${fc(o.amt)} envoyé sur votre mobile money.`):o.caseDone==='side'?tr('The SELLTIK team reviewed your return and could not approve it. You will receive the reason by message.','L\u2019équipe SELLTIK a examiné votre retour et n\u2019a pas pu l\u2019approuver. Vous recevrez la raison par message.'):tr('Return requested. The store has 48 hours to answer, then SELLTIK decides.','Retour demandé. La boutique a 48 heures pour répondre, puis SELLTIK décide.')}</span></div>`:''}
 <div class="lbl">${tr('Items','Articles')}</div>
 ${o.items.map(c=>{const p=PP(c.pid);return `<div class="citem">${thumb(p,c.v||0)}<div class="in"><b>${N(p.n)}</b><span class="xs mut">${c.sz||''} ×${c.q}</span></div><b class="sm">${fc(p.p*c.q)}</b></div>`}).join('')}
 <div class="card" style="margin-top:6px"><div class="sumrow"><span>${tr('Delivery','Livraison')}</span><span>${fc(o.fee)}</span></div>${o.disc?`<div class="sumrow" style="color:var(--teal2)"><span>BIENVENUE</span><span>−${fc(o.disc)}</span></div>`:''}<div class="sumrow tot"><span>${tr('Total','Total')}</span><span>${fc(o.amt)}</span></div><div class="xs mut" style="margin-top:4px">${o.pay==='cod'?tr('Pay on delivery','À payer à la livraison'):(o.pay==='om'?'Orange Money':'Moov Money')+' · '+(o.refunded?tr('refunded','remboursé'):tr('held by SELLTIK','gardé par SELLTIK'))}</div></div>
 <div class="row" style="margin-top:12px"><button class="btn line sm" data-a="s-chat" data-v="${o.items[0].pid}">${IC.chat}${tr('Chat with store','Écrire à la boutique')}</button>${o.st==='del'&&!o.rated?`<button class="btn soft sm" data-a="s-rate" data-v="${o.id}">★ ${tr('Rate','Noter')}</button>`:o.rated?`<span class="btn soft sm" style="pointer-events:none;color:var(--gold)">★★★★★</span>`:''}</div>
 ${o.st==='placed'?`<button class="btn line" data-a="s-cancel" data-v="${o.id}" style="margin-top:8px">${tr('Cancel order','Annuler la commande')}</button><p class="xs mut" style="text-align:center;margin:6px 0 0">${tr('Free until the store accepts it.','Gratuit tant que la boutique ne l\u2019a pas acceptée.')}</p>`:''}${canRet?`<button class="btn soft" data-a="s-ret" data-v="${o.id}" style="margin-top:8px">${IC.undo}${tr('Request a return','Demander un retour')} · ${tr(`${S.cfg.ret} h left`,`${S.cfg.ret} h restantes`)}</button>`:''}
 </div></div>`}

/* ---- inbox / profile ---- */
function inboxScreen(){const sh=S.sh,th=Object.keys(sh.chats);
 return `<div class="screen">${sbar()}<div class="apphd tt"><h3>${tr('Inbox','Messages')}</h3></div><div class="body">
 <div class="seg" style="width:max-content;margin-bottom:8px"><button data-a="s-itab" data-v="n" class="${sh.itab==='n'?'on':''}">${tr('Notifications','Notifications')}</button><button data-a="s-itab" data-v="m" class="${sh.itab==='m'?'on':''}">${tr('Chats','Discussions')}${th.length?' · '+th.length:''}</button></div>
 ${sh.itab==='n'?(sh.notifs.length?sh.notifs.map((n,i)=>`<div class="notif ${n.nw?'new':''}" ${n.oid?`data-a="s-order" data-v="${n.oid}" role="button" tabindex="0" style="cursor:pointer"`:n.ic==='live'?'data-a="s-golive" role="button" style="cursor:pointer"':''}><span class="ni" style="background:${n.ic==='live'?'var(--coral)':n.ic==='undo'?'var(--gold)':'var(--teal)'}">${IC[n.ic]||IC.bell}</span><div class="nt">${tr(n.en,n.fr)}<small>${n.tm}</small></div></div>`).join(''):`<div class="empty">${IC.bell}${tr('Order updates and live alerts appear here.','Les suivis de commande et alertes live apparaissent ici.')}</div>`)
 :(th.length?th.map(pid=>{const p=PP(pid),m=sh.chats[pid],last=m[m.length-1];return `<button class="lrow" data-a="s-chat" data-v="${pid}">${avatar(p.s,46)}<span class="lt">${ST(p.s).n}<small>${last?last.h.replace(/<[^>]+>/g,''):''}</small></span></button>`}).join(''):`<div class="empty">${IC.chat}${tr('Your chats with stores appear here.','Vos discussions avec les boutiques apparaissent ici.')}</div>`)}
 </div>${tabbarS()}</div>`}
function meScreen(){const sh=S.sh,nm=sh.name||tr('Guest','Invité');
 const row=(a,v,ic,t1,t2)=>`<button class="lrow" data-a="${a}" ${v?`data-v="${v}"`:''}><span class="li">${IC[ic]}</span><span class="lt">${t1}${t2?`<small>${t2}</small>`:''}</span><span class="chev">${IC.chev}</span></button>`;
 return `<div class="screen">${sbar()}<div class="apphd tt"><h3>${tr('Profile','Profil')}</h3><button class="icb" aria-label="${tr('Settings','Réglages')}">${IC.gear}</button></div><div class="body">
 <div class="row" style="gap:14px">${pav(nm,64)}<div><h3 style="font-size:19px;font-weight:800">${esc(nm)}</h3><div class="sm mut">+223 ${esc(sh.auth==='done'&&sh.phone?sh.phone.replace(/\d{2} \d{2}$/,'•• ••'):'')}</div></div></div>
 <div class="sstats" style="justify-content:space-around;margin:16px 0;background:var(--bg);border-radius:16px;padding:12px"><div style="text-align:center"><b>${S.orders.filter(o=>!o.web).length}</b>${tr('orders','commandes')}</div><div style="text-align:center"><b>${Object.values(sh.fol).filter(Boolean).length}</b>${tr('following','abonnements')}</div><div style="text-align:center"><b>${Object.values(sh.saved).filter(Boolean).length}</b>${tr('saved','enregistrés')}</div><div style="text-align:center"><b><span class="coin" style="vertical-align:-1px"></span> ${nf(sh.coins)}</b>${tr('coins','pièces')}</div></div>
 ${row('s-push','orders','box',tr('My orders','Mes commandes'),tr('Track, return, rate','Suivre, retourner, noter'))}${row('s-push','saved','bookF',tr('Saved','Enregistrés'),tr('Products from videos you saved','Produits des vidéos enregistrées'))}
 ${row('s-coinsheet','','coin',tr('SELLTIK coins','Pièces SELLTIK'),tr('For gifts in lives','Pour les cadeaux en live'))}
 ${row('','','pin',tr('Addresses','Adresses'),'ACI 2000 · Hamdallaye')}
 ${row('s-lang2','','chat',tr('Language','Langue'),S.lang==='fr'?'Français':'English')}
 ${row('','','shield',tr('Buyer protection','Protection acheteur'),tr(`Held payments, ${S.cfg.ret} h returns`,`Paiements gardés, retours ${S.cfg.ret} h`))}
 ${row('','','store',tr('Sell on SELLTIK','Vendre sur SELLTIK'),tr('Open your store in 5 minutes','Ouvrez votre boutique en 5 minutes'))}
 </div>${tabbarS()}</div>`}

/* ---- live ---- */
function liveScreen(){const st=ST('awa'),p=PP(S.me.pin);
 return `<div class="screen fade" style="background:#000">${sbar(1)}<div class="live"><div class="studio"></div><div class="ring"></div>
 <div class="rack"><div class="bar2"></div>${[8,62,250,300].map((x,i)=>`<span class="hang" style="left:${x}px">${art(i%2?'boubou':'dress',i%3)}</span>`).join('')}</div>
 <div class="mannequin">${art(p.art,p.v[0])}</div>
 <div class="lhead"><div class="lhost">${avatar('awa',34)}<div><b>${st.n}</b><small>${kfmt(st.f+(S.sh.fol.awa?1:0))} ${tr('followers','abonnés')}</small></div>${S.sh.fol.awa?'':`<button class="fb" data-a="s-follow" data-v="awa">${tr('Follow','Suivre')}</button>`}</div>
 <div class="lviewers"><span class="l">LIVE</span><span class="v">${IC.eye}<span id="lvv">${nf(S.viewers)}</span></span></div><button class="lclose" data-a="s-pop" aria-label="${tr('Close','Fermer')}">${IC.x}</button></div>
 <div class="lchat" id="lchat">${lchatHTML()}</div><div class="hearts" id="hearts"></div>
 <div class="lpin">${thumb(p,p.v[0])}<div style="min-width:0"><b class="sm" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${N(p.n)}</b><b style="color:var(--teal2)">${fc(p.p)}</b><div class="sold">${12+S.me.liveOrders} ${tr('sold in this live','vendus pendant ce live')}</div></div><button class="go" data-a="s-prod" data-v="${p.id}">${tr('Buy','Acheter')}</button></div>
 <div class="lbar"><input id="s-lmsg" placeholder="${tr('Say something…','Écrire…')}"><button data-a="s-lsend" aria-label="${tr('Send','Envoyer')}">${IC.send}</button><button data-a="s-heart" aria-label="${tr('Like','J\u2019aime')}">${IC.heartF}</button><button class="gb" data-a="s-gifts" aria-label="${tr('Gifts','Cadeaux')}">${IC.gift}</button></div>
 </div></div>`}
function lchatHTML(){return S.lchat.slice(-8).map(m=>m.j?`<div class="j">${esc(m.n)} ${tr('joined','a rejoint')}</div>`:`<div class="${m.g?'g':''}"><b>${esc(m.n)}</b>${esc(m.t)}</div>`).join('')}

/* ---- sheets ---- */
function sheetHTML(){const sh=S.sh,k=sh.sheet;if(!k)return '';
 const wrap=(inner,cls='')=>`<div class="veil" data-a="s-close"></div><div class="sheet ${cls}"><div class="grab"></div>${inner}</div>`;
 if(k.t==='cmts'){const p=PP(k.pid),mine=sh.cmts[p.id]||[];
  return wrap(`<h4>${nf(p.cm+mine.length)} ${tr('comments','commentaires')}</h4><div class="scroll" id="cmtl">${mine.map(c=>`<div class="cmt">${pav(sh.name||'Moi',34)}<div class="tx"><small>${esc(sh.name||tr('You','Vous'))} · ${tr('now','maintenant')}</small>${c.h}</div><div class="lk">${IC.heart}0</div></div>`).reverse().join('')}${CMTS.map((c,i)=>`<div class="cmt">${pav(SHOPPERS[i+4],34)}<div class="tx"><small>${SHOPPERS[i+4]} · ${i+1} h</small>${esc(N(c[0]))}${i===1?`<div class="xs" style="color:var(--teal2);font-weight:700;margin-top:2px">✓ ${tr('Verified buyer','Acheteur vérifié')}</div>`:''}</div><div class="lk">${IC.heart}${c[1]}</div></div>`).join('')}</div>
  <div class="cin"><input id="s-cmt" placeholder="${tr('Add a comment…','Ajouter un commentaire…')}"><button data-a="s-cmtsend" data-v="${p.id}" aria-label="${tr('Send','Envoyer')}">${IC.send}</button></div>`,'tall')}
 if(k.t==='share')return wrap(`<h4>${tr('Share','Partager')}</h4><div class="shares"><button data-a="s-shared" data-v="WhatsApp"><span style="background:#25D366">${IC.wa}</span>WhatsApp</button><button data-a="s-shared" data-v="Facebook"><span style="background:#1877F2">${IC.fb}</span>Facebook</button><button data-a="s-shared" data-v="link"><span style="background:var(--navy)">${IC.link}</span>${tr('Copy link','Copier')}</button><button data-a="s-shared" data-v="dl"><span style="background:var(--teal)">${IC.dl}</span>${tr('Save','Enregistrer')}</button></div><p class="xs mut" style="text-align:center;margin:6px 0 0">${tr('Links open the product on the SELLTIK website, even without the app.','Les liens ouvrent le produit sur le site SELLTIK, même sans l\u2019application.')}</p>`);
 if(k.t==='gifts')return wrap(`<div class="row" style="justify-content:space-between;margin-bottom:10px"><h4 style="margin:0">${tr('Send a gift','Envoyer un cadeau')}</h4><span class="coins"><span class="coin"></span>${nf(sh.coins)}</span></div>
  <div class="gifts">${Object.entries(GIFTS).map(([g,o])=>`<button class="gift ${sh.giftSel===g?'on':''}" data-a="s-gsel" data-v="${g}">${giftArt(g)}${N(o.n)}<small><span class="coin"></span>${o.c}</small></button>`).join('')}</div>
  <div class="row"><button class="btn soft" data-a="s-coinsheet">${IC.plus}${tr('Get coins','Acheter des pièces')}</button><button class="btn coral" data-a="s-sendgift">${tr('Send','Envoyer')}</button></div>
  <p class="xs mut" style="text-align:center;margin:10px 0 0">${tr('Coins are bought from SELLTIK. Part of each gift goes to the merchant.','Les pièces s\u2019achètent auprès de SELLTIK. Une partie de chaque cadeau va au marchand.')}</p>`);
 if(k.t==='coins')return wrap(`<h4>${tr('Get SELLTIK coins','Acheter des pièces SELLTIK')}</h4><div style="display:grid;gap:8px">${[[100,100],[500,500],[1200,1000]].map(([c,f],i)=>`<button class="opt" data-a="s-buycoins" data-v="${c}" data-f="${f}"><span class="lg" style="background:var(--gold)"><span class="coin" style="width:18px;height:18px"></span></span><span><b>${nf(c)} ${tr('coins','pièces')}${i===2?` <span class="pill t">+20%</span>`:''}</b><small>${fc(f)} · Orange Money</small></span><span class="rd"></span></button>`).join('')}</div><p class="xs mut" style="text-align:center;margin:10px 0 0">${tr('Approve the payment on your phone. Coins arrive instantly.','Validez le paiement sur votre téléphone. Les pièces arrivent tout de suite.')}</p>`);
 if(k.t==='pay'){const T=bagTotals();return `<div class="veil"></div><div class="sheet"><div class="grab"></div>${k.stage===1?`<div style="text-align:center"><div class="spin"></div><b>${tr('Confirming your payment…','Confirmation du paiement…')}</b><p class="xs mut">${tr('Checked directly with','Vérifié directement auprès de')} ${sh.pay==='om'?'Orange Money':'Moov Money'}</p></div>`:`<div class="row" style="gap:12px"><span class="lg" style="width:48px;height:48px;border-radius:14px;display:grid;place-items:center;color:#fff;font-weight:800;font-size:12px;background:${sh.pay==='om'?'#FF7900':'#0066B3'}">${sh.pay==='om'?'OM':'MOOV'}</span><div><b>${tr('Approve on your phone','Validez sur votre téléphone')}</b><div class="sm mut">${fc(T.tot)} ${tr('to','à')} SELLTIK</div></div></div>
  <p class="sm mut">${tr(`A payment request was sent to +223 ${esc(sh.phone.replace(/^(\d{2}).*$/,'$1'))} •• •• ••. Enter your PIN in the ${sh.pay==='om'?'Orange Money':'Moov Money'} prompt on your phone. SELLTIK never sees your PIN.`,`Une demande a été envoyée au +223 ${esc(sh.phone.replace(/^(\d{2}).*$/,'$1'))} •• •• ••. Saisissez votre code dans la fenêtre ${sh.pay==='om'?'Orange Money':'Moov Money'} de votre téléphone. SELLTIK ne voit jamais votre code.`)}</p>
  <button class="btn" data-a="s-paid">${tr('I approved it on my phone','J\u2019ai validé sur mon téléphone')}</button><button class="btn soft" data-a="s-close" style="margin-top:8px">${tr('Cancel','Annuler')}</button>`}</div>`}
 if(k.t==='ret'){const r=sh.ret,o=S.orders.find(x=>x.id===r.id),p=PP(o.items[0].pid);
  return wrap(`<h4>${tr('Request a return','Demander un retour')}</h4><div class="lbl" style="margin-top:0">${tr('What\u2019s wrong?','Quel est le problème ?')}</div>
  <div class="chips">${[['dmg','Damaged','Abîmé'],['wrong','Wrong item','Mauvais article'],['desc','Not as described','Non conforme'],['size','Wrong size','Mauvaise taille']].map(x=>`<button class="chip t ${r.why===x[0]?'on':''}" data-a="s-why" data-v="${x[0]}">${tr(x[1],x[2])}</button>`).join('')}</div>
  <div class="lbl">${tr('Photos or video','Photos ou vidéo')}</div><div class="row"><span class="evid" style="width:70px;height:70px;background:${p.g};border-radius:12px">${art(p.art,o.items[0].v||0)}</span><button class="icb" style="width:70px;height:70px;border-radius:12px;border:2px dashed var(--line);background:none">${IC.cam}</button></div>
  <p class="xs mut">${['dmg','wrong'].includes(r.why)?tr('The store pays the return delivery.','La boutique paie la livraison retour.'):r.why?tr('Exchanges have no second commission. Return delivery may be at your cost.','Les échanges n\u2019ont pas de seconde commission. La livraison retour peut être à votre charge.'):'&nbsp;'}</p>
  <button class="btn" data-a="s-retsend" ${r.why?'':'disabled'}>${tr('Send request','Envoyer la demande')}</button>`)}
 return '';
}

function paintS(){const sh=S.sh,el=$('S');
 let base,top='';
 if(sh.auth!=='done'){base=authScreen()}
 else{
  base=sh.tab==='home'?homeScreen():sh.tab==='disc'?discScreen():sh.tab==='bag'?bagScreen():sh.tab==='inbox'?inboxScreen():meScreen();
  const t=sh.stack[sh.stack.length-1];
  if(t){top={store:()=>storeScreen(t.v),prod:()=>prodScreen(t.v),chat:()=>chatScreen(t.v),checkout:checkoutScreen,done:doneScreen,orders:ordersScreen,order:()=>orderScreen(t.v),live:liveScreen,saved:()=>savedScreen()}[t.s]();
   if(t.s==='live'&&sh.stack.length>1){/* product opened over live: keep live below */}
  }
 }
 const sc=el.querySelector('#S-top .body')?.scrollTop;
 el.innerHTML=`${S._splash?'':`<div class="splash">${mark('mk')}<div class="wm">SELL<b>TIK</b></div></div>`}<div class="island"></div><div class="layer" id="S-base">${base}</div><div class="layer" id="S-top" style="${top?'':'display:none'}">${top}</div><div class="layer" id="S-sheet" style="pointer-events:none"></div><div id="S-toast"></div><div class="homebar ${sh.auth==='done'&&sh.tab==='home'&&!top?'lt':''}"></div>`;
 S._splash=1;
 if(sc&&!sh.anim){const b=el.querySelector('#S-top .body');if(b)b.scrollTop=sc}
 sh.anim=false;
 paintSheet();paintT('S');
 const f=$('feed');if(f){const h=f.clientHeight;f.scrollTop=Math.min(sh.vid,feedList().length-1)*h;bindFeed(f)}
 const g=$('gal');if(g)g.addEventListener('scroll',()=>{const i=Math.round(g.scrollLeft/g.clientWidth);$('gdots')?.querySelectorAll('i').forEach((d,j)=>d.classList.toggle('on',j===i))},{passive:true});
 const cb=$('chatb');if(cb)cb.scrollTop=cb.scrollHeight;
 if(sh.auth==='otp'&&sh.otp.length<6)otpAuto();
 tourPaint();
}
function paintSheet(){const c=$('S-sheet');if(!c)return;c.innerHTML=sheetHTML();c.style.pointerEvents=S.sh.sheet?'auto':'none';const l=$('cmtl');if(l)l.scrollTop=0}
function paintT(p){const c=$(p+'-toast');if(!c)return;const t=S.toast[p];c.innerHTML=t?`<div class="ptoast">${IC[t.ic]||IC.bell}<span>${t.html}</span></div>`:''}

/* feed behaviour */
function bindFeed(f){let tm;f.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{const i=Math.round(f.scrollTop/f.clientHeight);if(i!==S.sh.vid){S.sh.vid=i;f.querySelectorAll('.vid').forEach((v,j)=>v.classList.toggle('on',j===i))}},90)},{passive:true});
 let last=0;f.addEventListener('pointerup',e=>{if(e.target.closest('button,[data-a]'))return;const n=Date.now();if(n-last<320){dbl(e);last=0}else last=n})}
function dbl(e){const v=e.target.closest('.vid');if(!v)return;const r=$('S').getBoundingClientRect();const h=document.createElement('div');h.className='dheart';h.innerHTML=IC.heartF;h.style.left=(e.clientX-r.left)+'px';h.style.top=(e.clientY-r.top)+'px';$('S').appendChild(h);setTimeout(()=>h.remove(),950);
 const k=v.dataset.k;if(!S.sh.liked[k]){S.sh.liked[k]=1;updLike(k)}}
function updLike(k){const b=document.querySelector(`.lkb[data-v="${k}"]`);if(!b)return;const f=S.feed.find(x=>x.k===k),p=PP(f.pid);b.classList.toggle('on',!!S.sh.liked[k]);b.querySelector('span').textContent=kfmt(p.lk+(S.sh.liked[k]?1:0))}
function flyToBag(src,p){const scr=$('S'),r=scr.getBoundingClientRect(),a=src.getBoundingClientRect(),tb=$('tb-bag');if(!tb)return;const b=tb.getBoundingClientRect();
 const d=document.createElement('div');d.className='fly';d.innerHTML=art(p.art,p.v[0]);d.style.left=(a.left-r.left)+'px';d.style.top=(a.top-r.top)+'px';scr.appendChild(d);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{d.style.left=(b.left-r.left+b.width/2-22)+'px';d.style.top=(b.top-r.top)+'px';d.style.transform='scale(.4)';d.style.opacity='.6'}));setTimeout(()=>{d.remove();updBadges()},720)}
function otpAuto(){clearTimeout(otpAuto.t);const code='482913';otpAuto.t=setTimeout(()=>{const sh=S.sh;if(sh.auth!=='otp')return;sh.otp=code.slice(0,sh.otp.length+1);const o=$('otp');if(o){o.innerHTML=[0,1,2,3,4,5].map(i=>`<span class="${sh.otp[i]?'f':''}">${sh.otp[i]||''}</span>`).join('')}
 if(sh.otp.length<6)otpAuto();else setTimeout(()=>{if(sh.auth==='otp'){sh.auth='name';sh.anim=true;log(`A shopper signed in with an SMS code (+223 ${sh.phone.slice(0,2)} •• •• ••).`,`Un client s\u2019est connecté avec un code SMS (+223 ${sh.phone.slice(0,2)} •• •• ••).`);paintS()}},650)},sh_otpDelay())}
const sh_otpDelay=()=>S.sh.otp.length?140:900;

/* live ticker */
function lpush(m){S.lchat.push(m);S.lchat=S.lchat.slice(-30);const c=$('lchat');if(c)c.innerHTML=lchatHTML()}
function hearts(n){const h=$('hearts');if(!h)return;for(let i=0;i<n;i++){const e=document.createElement('i');e.innerHTML=`<svg viewBox="0 0 24 24" fill="${['#FF5A3C','#F5B43C','#ff8fb1','#0FA38F'][i%4]}"><path d="M12 21s-8.5-5.3-8.5-11.3A4.7 4.7 0 0112 7a4.7 4.7 0 018.5 2.7C20.5 15.7 12 21 12 21z"/></svg>`;e.style.setProperty('--x',(Math.random()*70-40)+'px');e.style.animationDelay=i*.12+'s';h.appendChild(e);setTimeout(()=>e.remove(),3200)}}
function giftFX(g){const scr=$('S'),d=document.createElement('div');d.className='bigfx';d.innerHTML=giftArt(g,'g')+`<div class="t">${esc(S.sh.name||tr('You','Vous'))} ${tr('sent','a envoyé')} ${N(GIFTS[g].n).toLowerCase()}</div>`+Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2;return `<span class="spark" style="--x:${Math.cos(a)*140}px;--y:${Math.sin(a)*140}px;animation-delay:.3s"></span>`}).join('');scr.appendChild(d);hearts(5);setTimeout(()=>d.remove(),2700)}
setInterval(()=>{if(!S.live)return;S.viewers=Math.max(80,S.viewers+Math.round(Math.random()*30-8));const r=Math.random();
 if(r<.18)lpush({n:SHOPPERS[Math.floor(Math.random()*SHOPPERS.length)],j:1});else{const c=LIVECHAT[S.lci++%LIVECHAT.length];lpush({n:c[0],t:N(c[1])})}
 if(Math.random()<.5)hearts(1);S.me.likes+=Math.round(Math.random()*12);
 const v=$('lvv');if(v)v.textContent=nf(S.viewers);const mv=$('mlv');if(mv){mv.textContent=nf(S.viewers);const ml=$('mlk');if(ml)ml.textContent=kfmt(S.me.likes);const mf=$('mlf');if(mf)mf.innerHTML=lfeedHTML()}},2000);

/* ================= MERCHANT ================= */
function mOrders(){return S.orders.filter(o=>o.s==='awa')}
function tabbarM(){const t=S.me.tab,n=mOrders().filter(o=>o.st==='placed'||(o.ret&&!o.retAns)).length;
 const b=(k,ic,en,fr,bd)=>`<button data-a="m-tab" data-v="${k}" class="${t===k?'on':''}">${IC[ic]}${tr(en,fr)}${bd?`<span class="bd">${bd}</span>`:''}</button>`;
 return `<nav class="tabbar">${b('home','home','Home','Accueil')}${b('orders','box','Orders','Commandes',n||'')}<button data-a="m-create" aria-label="${tr('Create','Créer')}" style="min-width:60px"><span style="width:52px;height:36px;border-radius:12px;background:var(--navy);color:#fff;display:grid;place-items:center">${IC.plus.replace('<svg','<svg style="width:22px;height:22px"')}</span></button>${b('cat','grid','Products','Produits')}${b('wallet','wallet','Wallet','Portefeuille')}</nav>`}
function walletCard(){const me=S.me;return `<div class="wallet"><div class="row" style="justify-content:space-between"><span class="sm" style="opacity:.9">${tr('Prepaid SELLTIK balance','Solde prépayé SELLTIK')}</span><span class="pill" style="background:rgba(255,255,255,.18);color:#fff">${tr('Commission','Commission')} ${S.cfg.com}%</span></div><div class="bal">${fc(me.bal)}</div>
 <div class="sub"><span>${tr('Reserved','Réservé')}<b>${fc(me.res)}</b></span><span>${tr('Payout today 18:00','Versement 18 h')}<b>${fc(me.due)}</b></span></div>
 <button class="btn sm" data-a="m-rsheet" style="background:#fff;color:var(--teal3);margin-top:12px;position:relative;z-index:1">${IC.plus}${tr('Recharge','Recharger')}</button></div>${me.low?`<div class="prot warn" style="margin-top:8px">${IC.alert}<span>${tr('Balance too low: new pay-on-delivery orders are paused until you recharge.','Solde insuffisant : les commandes à la livraison sont en pause jusqu\u2019à la recharge.')}</span></div>`:''}`}
function mordHTML(o){const me=S.me;let act='';
 const com=Math.round(o.sub*rate());
 if(o.st==='placed')act=`<div class="row" style="margin-top:10px"><button class="btn soft sm" data-a="m-dec" data-v="${o.id}">${tr('Decline','Refuser')}</button><button class="btn sm" data-a="m-acc" data-v="${o.id}">${tr('Accept','Accepter')}</button></div>${o.pay==='cod'?`<p class="xs mut" style="margin:6px 0 0">${tr(`${fc(com)} commission will be reserved on your balance.`,`${fc(com)} de commission seront réservés sur votre solde.`)}</p>`:''}`;
 else if(o.st==='acc')act=`<button class="btn sm" data-a="m-prep" data-v="${o.id}" style="margin-top:10px">${IC.box}${tr('Mark as prepared','Marquer préparée')}</button>`;
 else if(o.st==='prep')act=`<button class="btn dark sm" data-a="m-out" data-v="${o.id}" style="margin-top:10px">${IC.truck}${tr('Hand over for delivery','Remettre au livreur')}</button>`;
 else if(o.st==='out'){const cin=me.codeFor===o.id?me.codeIn:'';act=`<div style="margin-top:12px;text-align:center"><b class="sm">${tr('Enter the shopper\u2019s delivery code','Saisir le code de livraison du client')}</b><div class="codein ${me.bad&&me.codeFor===o.id?'bad':''}">${[0,1,2,3].map(i=>`<span class="${cin[i]?'f':''}">${cin[i]||''}</span>`).join('')}</div><div class="xs mut" style="margin-top:6px">${me.bad&&me.codeFor===o.id?`<b style="color:var(--coral2)">${tr('Wrong code. Try again.','Code incorrect. Réessayez.')}</b>`:tr('The shopper gives it at hand-over. It confirms delivery.','Le client le donne à la remise. Il confirme la livraison.')}</div><div class="keypad">${[1,2,3,4,5,6,7,8,9,'⌫',0,'✓'].map(k=>`<button data-a="m-key" data-v="${k}" data-o="${o.id}">${k}</button>`).join('')}</div></div>`}
 else if(o.ret&&!o.retAns)act=`<div class="prot info" style="margin-top:10px">${IC.undo}<span><b>${tr('Return requested','Retour demandé')}</b>: ${retWhy(o.ret)}. ${tr('Answer within 48 h, or it is approved automatically.','Répondez sous 48 h, sinon c\u2019est approuvé automatiquement.')}</span></div><div class="row" style="margin-top:8px"><button class="btn soft sm" data-a="m-retno" data-v="${o.id}">${tr('Refuse','Refuser')}</button><button class="btn sm" data-a="m-retok" data-v="${o.id}">${tr('Accept return','Accepter')}</button></div>`;
 const pill=o.cancelled?`<span class="pill c">${tr('Cancelled by shopper','Annulée par le client')}</span>`:o.refunded?`<span class="pill c">${tr('Refunded','Remboursée')}</span>`:o.st==='dec'?`<span class="pill c">${tr('Declined','Refusée')}</span>`:o.st==='del'?`<span class="pill t">${tr('Delivered','Livrée')}</span>`:o.st==='placed'?`<span class="pill" style="background:var(--coral);color:#fff">${tr('New','Nouvelle')}</span>`:`<span class="pill g">${N(STL[o.st])}</span>`;
 return `<div class="mord ${o.fresh?'new':''}"><div class="oh"><b>${o.id}</b>${pill}</div>
 ${o.items.map(c=>{const p=PP(c.pid);return `<div class="citem" style="padding:6px 0">${thumb(p,c.v||0)}<div class="in"><b>${N(p.n)}</b><span class="xs mut">${[c.sz,'×'+c.q].filter(Boolean).join(' · ')}</span></div><b class="sm">${fc(p.p*c.q)}</b></div>`}).join('')}
 <div class="row xs mut" style="justify-content:space-between"><span>${pav(o.cust||S.sh.name||'Client',20)} ${esc(o.cust||S.sh.name||tr('Shopper','Client'))}${o.web?' · '+tr('website','site web'):''} · ${tr('number hidden','numéro masqué')}</span><span>${o.pay==='cod'?tr('On delivery','À la livraison'):(o.pay==='om'?'Orange Money':'Moov Money')+' · '+tr('held','gardé')}</span></div>${act}</div>`}
const retWhy=k=>({dmg:tr('damaged','abîmé'),wrong:tr('wrong item','mauvais article'),desc:tr('not as described','non conforme'),size:tr('wrong size','mauvaise taille')})[k];
function sparkSVG(){const d=[3,5,4,7,6,9,8,11,10,12+mOrders().length];const mx=Math.max(...d);const pts=d.map((v,i)=>`${i*(300/(d.length-1))},${44-v/mx*38}`).join(' ');
 return `<svg class="spark" viewBox="0 0 300 46" preserveAspectRatio="none"><defs><linearGradient id="spg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0FA38F" stop-opacity=".5"/><stop offset="1" stop-color="#0FA38F" stop-opacity="0"/></linearGradient></defs><polygon points="0,46 ${pts} 300,46" fill="url(#spg)"/><polyline points="${pts}" fill="none" stroke="#3fd6bf" stroke-width="2.5" stroke-linejoin="round"/></svg>`}
function mHome(){const me=S.me,mo=mOrders(),act=mo.filter(o=>!['del','dec'].includes(o.st)||(o.ret&&!o.retAns));const sales=mo.filter(o=>o.st!=='dec'&&!o.refunded).reduce((a,o)=>a+o.sub,0)+86500;
 return `<div class="screen">${sbar(1)}<div class="mtop"><div class="row">${avatar('awa',44)}<div class="hi"><small>${tr('Good afternoon','Bon après-midi')}</small><b>Nova Style <span class="vbadge" style="display:inline-grid;vertical-align:-1px">${IC.check}</span></b></div><button class="icb" aria-label="${tr('Notifications','Notifications')}">${IC.bell}</button></div>
 <div class="mstat"><div><small>${tr('Sales today','Ventes du jour')}</small><b>${nf(sales)}</b></div><div><small>${tr('Orders','Commandes')}</small><b>${7+mo.length}</b></div><div><small>${tr('Video views','Vues vidéo')}</small><b>${kfmt(18400+S.feed.filter(f=>f.nw).length*900)}</b></div></div>${sparkSVG()}</div>
 <div class="body" style="padding-top:14px">
 <div class="qa"><button data-a="m-push" data-v="add"><span style="background:var(--teal)">${IC.box}</span>${tr('Add product','Produit')}</button><button data-a="m-push" data-v="post"><span style="background:var(--navy)">${IC.cam}</span>${tr('Post video','Vidéo')}</button><button data-a="m-push" data-v="live"><span style="background:var(--coral)">${IC.live}</span>${S.live?tr('Live now','En live'):tr('Go live','Live')}</button><button data-a="m-tab" data-v="wallet"><span style="background:var(--gold)">${IC.wallet}</span>${tr('Wallet','Solde')}</button></div>
 <div class="lbl">${tr('Needs your action','À traiter')}</div>
 ${act.length?act.map(mordHTML).join(''):`<div class="empty">${IC.box}${tr('New orders appear here the moment a shopper buys.','Les nouvelles commandes apparaissent ici dès qu\u2019un client achète.')}</div>`}
 ${typeof vidPerfHTML==='function'?vidPerfHTML():''}<div class="lbl">${tr('Balance','Solde')}</div>${walletCard()}<div class="lbl">${tr('Your store','Votre boutique')}</div>${typeof verifyHTML==='function'?verifyHTML():''}
 <div class="card row" style="margin-top:12px;background:var(--mint);border-color:var(--mint2)">${IC.chart.replace('<svg','<svg style="width:26px;color:var(--teal2);flex:none"')}<span class="sm"><b>${tr('Tip:','Astuce :')}</b> ${tr('videos under 30 seconds sell 2× more. Your wax dress video was watched 124K times.','les vidéos de moins de 30 secondes vendent 2× plus. Votre vidéo de robe wax a été vue 124K fois.')}</span></div>
 </div>${tabbarM()}</div>`}
function mOrdersScr(){const me=S.me,mo=mOrders();const groups={new:mo.filter(o=>o.st==='placed'),act:mo.filter(o=>['acc','prep','out'].includes(o.st)),done:mo.filter(o=>o.st==='del'||o.st==='dec'),ret:mo.filter(o=>o.ret)};
 const t=(k,en,fr)=>`<button class="chip ${me.otab===k?'on':''}" data-a="m-otab" data-v="${k}">${tr(en,fr)}${groups[k].length?' · '+groups[k].length:''}</button>`;
 return `<div class="screen">${sbar()}<div class="apphd tt"><h3>${tr('Orders','Commandes')}</h3></div><div class="body"><div class="chips scroll" style="margin-bottom:12px">${t('new','New','Nouvelles')}${t('act','In progress','En cours')}${t('done','Completed','Terminées')}${t('ret','Returns','Retours')}</div>
 ${groups[me.otab].length?groups[me.otab].map(mordHTML).join(''):`<div class="empty">${IC.box}${tr('Nothing here right now.','Rien pour le moment.')}</div>`}</div>${tabbarM()}</div>`}
function mCat(){const prods=S.P.filter(p=>p.s==='awa');
 return `<div class="screen">${sbar()}<div class="apphd tt"><h3>${tr('Products','Produits')}</h3><button class="icb" data-a="m-push" data-v="add" style="background:var(--teal);color:#fff" aria-label="${tr('Add product','Ajouter un produit')}">${IC.plus}</button></div><div class="body">
 <label class="search">${IC.search}<input placeholder="${tr('Search my products','Rechercher mes produits')}"></label><div style="height:6px"></div>
 ${prods.map(p=>`<div class="prow">${thumb(p,p.v[0])}<div style="flex:1"><b class="sm">${N(p.n)}</b><div class="xs mut">${fc(p.p)} · ${p.st} ${tr('in stock','en stock')}${p.sz.length?' · '+p.sz.join(' '):''}</div><div class="xs" style="color:var(--teal2);font-weight:700;margin-top:2px">${p.nw?tr('New · live in the shop','Nouveau · en ligne'):`${kfmt(p.lk*7)} ${tr('views','vues')} · ${kfmt(p.lk*3)} ${tr('sold','vendus')}`}</div></div><span class="pill t">${tr('Active','Actif')}</span></div>`).join('')}
 </div>${tabbarM()}</div>`}
function mWallet(){const me=S.me;
 return `<div class="screen">${sbar()}<div class="apphd tt"><h3>${tr('Wallet','Portefeuille')}</h3></div><div class="body">${walletCard()}
 <div class="card" style="margin-top:12px"><div class="row" style="justify-content:space-between"><b class="sm">${tr('How your money moves','Comment circule votre argent')}</b></div><div class="xs mut" style="margin-top:6px;line-height:1.6">${tr(`<b>Online orders:</b> SELLTIK keeps ${S.cfg.com}% and pays you the rest in the daily 18:00 payout, once the ${S.cfg.ret}-hour return window closes.<br><b>Pay on delivery:</b> ${S.cfg.com}% is reserved when you accept and deducted when the shopper\u2019s code confirms delivery.`,`<b>Commandes en ligne :</b> SELLTIK garde ${S.cfg.com} % et vous verse le reste à 18 h, après le délai de retour de ${S.cfg.ret} heures.<br><b>Paiement à la livraison :</b> ${S.cfg.com} % sont réservés à l\u2019acceptation et déduits quand le code du client confirme la livraison.`)}</div></div>
 <div class="lbl">${tr('Activity','Mouvements')}</div><div class="ledger">${me.ledger.length?me.ledger.map(l=>`<div class="le"><span>${N(l.l)}<small>${l.ref||''} · ${l.tm}</small></span><span class="${l.a>0?'p':l.a<0?'m':'z'}">${l.a>0?'+':l.a<0?'−':''}${l.a?fc(Math.abs(l.a)):l.txt||''}</span></div>`).join(''):`<div class="empty">${IC.wallet}${tr('No activity yet.','Aucun mouvement.')}</div>`}</div></div>${tabbarM()}</div>`}
function mAdd(){const a=S.me.add,opts=[['dress',0],['dress',1],['dress',2],['boubou',0],['boubou',1],['bag',0],['shoe',0],['shoe',1]];
 return `<div class="screen ${S.me.anim?'push':''}">${sbar()}${hdr(tr('Add a product','Ajouter un produit'),{backA:'m-pop'})}<div class="body">
 <div class="fld"><label>${tr('Photos','Photos')}</label><div class="pickart">${opts.map(([k,v])=>`<button class="${a.art===k&&a.v===v?'on':''}" data-a="m-art" data-v="${k}" data-x="${v}" style="background:${P0.find(p=>p.art===k).g}" aria-label="${k} ${v}">${art(k,v)}</button>`).join('')}</div></div>
 <div class="fld"><label for="m-n">${tr('Product name','Nom du produit')}</label><input id="m-n" value="${esc(a.name)}" placeholder="${tr('e.g. Wax wrap skirt','ex. Jupe portefeuille en wax')}"></div>
 <div class="f2"><div class="fld"><label for="m-p">${tr('Price (FCFA)','Prix (FCFA)')}</label><input id="m-p" inputmode="numeric" value="${esc(a.price)}" placeholder="9 500"></div><div class="fld"><label for="m-s">${tr('Stock','Stock')}</label><input id="m-s" inputmode="numeric" value="${esc(a.stock)}" placeholder="10"></div></div>
 <div class="fld"><label>${tr('Sizes','Tailles')}</label><div class="chips">${['S','M','L','XL','XXL'].map(z=>`<button class="chip sq ${a.sz.includes(z)?'on':''}" data-a="m-sz" data-v="${z}">${z}</button>`).join('')}</div></div>
 <div class="prot">${IC.shield}<span>${tr('Prices must match your videos. Products are checked automatically before going live.','Les prix doivent correspondre à vos vidéos. Les produits sont vérifiés automatiquement avant publication.')}</span></div>
 <button class="btn" data-a="m-publish" style="margin-top:14px">${tr('Publish product','Publier le produit')}</button></div></div>`}
function mPost(){const po=S.me.post,mine=S.P.filter(p=>p.s==='awa');
 if(po.stage>0){const steps=[[tr('Uploading','Envoi'),25],[tr('Optimising for 3G: 1080p → 480p and 240p','Optimisation 3G : 1080p → 480p et 240p'),60],[tr('Checking content and price','Vérification du contenu et du prix'),85],[tr('Published','Publiée'),100]];
  return `<div class="screen">${sbar()}${hdr(tr('Post a video','Publier une vidéo'),{back:false})}<div class="body"><div class="upl" style="margin-top:10px"><div class="clip" style="background:${PP(po.pid).g};width:150px;margin:0 auto">${art(PP(po.pid).art,po.clip,'a')}</div>
  <div class="bar3"><i style="width:${po.pct}%"></i></div><b class="sm">${po.pct}%</b></div>
  <ul class="tl" style="margin-top:16px">${steps.map((s,i)=>`<li class="${po.pct>=s[1]?'ok':''} ${po.pct<s[1]&&(i===0||po.pct>=steps[i-1][1])?'cur':''}"><span class="d">${po.pct>=s[1]?IC.check:''}</span><span><b>${s[0]}</b></span></li>`).join('')}</ul>
  ${po.pct>=100?`<button class="btn" data-a="m-postdone" style="margin-top:14px">${tr('Done','Terminé')}</button>`:''}</div></div>`}
 return `<div class="screen ${S.me.anim?'push':''}">${sbar()}${hdr(tr('Post a video','Publier une vidéo'),{backA:'m-pop'})}<div class="body">
 <div class="fld"><label>${tr('Choose a clip from your phone','Choisissez une vidéo de votre téléphone')}</label><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${[0,1,2].map(v=>`<button class="clip ${po.clip===v?'on':''}" data-a="m-clip" data-v="${v}" style="background:${PP(po.pid).g}">${art(PP(po.pid).art,v,'a')}<span class="du">0:${[18,24,29][v]}</span></button>`).join('')}</div></div>
 <div class="fld"><label>${tr('Tag a product','Associer un produit')}</label><div style="display:grid;gap:6px">${mine.map(p=>`<button class="opt ${po.pid===p.id?'on':''}" data-a="m-tagp" data-v="${p.id}">${thumb(p,p.v[0]).replace('class="th"','class="lg" style="background:'+p.g+';overflow:hidden"')}<span><b class="sm">${N(p.n)}</b><small>${fc(p.p)}</small></span><span class="rd"></span></button>`).join('')}</div></div>
 <div class="fld"><label for="m-cap">${tr('Caption','Légende')}</label><input id="m-cap" value="${esc(po.cap)}" placeholder="${tr('New this week, delivered today in Bamako','Nouveau cette semaine, livré aujourd\u2019hui à Bamako')}"></div>
 <button class="btn" data-a="m-upload" ${po.clip==null?'disabled':''}>${IC.cam}${tr('Post video','Publier')}</button></div></div>`}
function lfeedHTML(){return S.lchat.slice(-5).reverse().map(m=>m.j?`<div style="opacity:.7">${esc(m.n)} ${tr('joined','a rejoint')}</div>`:`<div><b>${esc(m.n)}</b>${esc(m.t)}</div>`).join('')}
function mLive(){const me=S.me,mine=S.P.filter(p=>p.s==='awa');
 if(!S.live)return `<div class="screen ${me.anim?'push':''}">${sbar()}${hdr(tr('Go live','Lancer un live'),{backA:'m-pop'})}<div class="body">
 <div class="lvdash" style="text-align:center;padding:26px 16px"><div style="width:120px;margin:0 auto">${art(PP(me.pin).art,PP(me.pin).v[0])}</div><b style="display:block;margin-top:10px">${tr('Your followers get a notification when you go live','Vos abonnés reçoivent une notification au lancement')}</b><span class="xs" style="opacity:.7">${kfmt(ST('awa').f)} ${tr('followers','abonnés')}</span></div>
 <div class="lbl">${tr('Pin a product','Épingler un produit')}</div><div style="display:grid;gap:6px">${mine.map(p=>`<button class="opt ${me.pin===p.id?'on':''}" data-a="m-pin" data-v="${p.id}">${thumb(p,p.v[0]).replace('class="th"','class="lg" style="background:'+p.g+';overflow:hidden"')}<span><b class="sm">${N(p.n)}</b><small>${fc(p.p)}</small></span><span class="rd"></span></button>`).join('')}</div>
 <button class="btn coral" data-a="m-golive" style="margin-top:14px">${IC.live}${tr('Go live now','Lancer le live')}</button></div></div>`;
 return `<div class="screen ${me.anim?'push':''}">${sbar()}${hdr(tr('Live','Live'),{backA:'m-pop',right:'<span class="pill" style="background:var(--coral);color:#fff">● LIVE</span>'})}<div class="body">
 <div class="lvdash"><div class="row" style="justify-content:space-between"><span class="xs" style="opacity:.75">${tr('Watching now','Spectateurs')}</span><span class="xs" style="opacity:.75">${tr('Started','Début')} ${me.liveStart}</span></div><div class="bigv" id="mlv">${nf(S.viewers)}</div>
 <div class="mstat"><div><small>${tr('Likes','J\u2019aime')}</small><b id="mlk">${kfmt(me.likes)}</b></div><div><small>${tr('Gifts','Cadeaux')}</small><b>${me.gifts} · ${nf(me.giftVal)}</b></div><div><small>${tr('Orders','Commandes')}</small><b>${me.liveOrders}</b></div></div>
 <div class="lvfeed" id="mlf">${lfeedHTML()}</div></div>
 <div class="lbl">${tr('Pinned product','Produit épinglé')}</div><div class="opt on">${thumb(PP(me.pin),0).replace('class="th"','class="lg" style="background:'+PP(me.pin).g+';overflow:hidden"')}<span><b class="sm">${N(PP(me.pin).n)}</b><small>${fc(PP(me.pin).p)} · ${tr('shown under the live with a Buy button','affiché sous le live avec un bouton Acheter')}</small></span></div>
 <button class="btn dark" data-a="m-endlive" style="margin-top:14px">${tr('End live','Terminer le live')}</button></div></div>`}
function mSheet(){const k=S.me.sheet;if(!k)return '';
 const wrap=i=>`<div class="veil" data-a="m-close"></div><div class="sheet"><div class="grab"></div>${i}</div>`;
 if(k==='create')return wrap(`<h4>${tr('Create','Créer')}</h4><div style="display:grid;gap:8px"><button class="opt" data-a="m-push" data-v="post"><span class="lg" style="background:var(--navy)">${IC.cam}</span><span><b>${tr('Post a video','Publier une vidéo')}</b><small>${tr('Up to 1 minute, with a product tagged','Jusqu\u2019à 1 minute, avec un produit associé')}</small></span></button><button class="opt" data-a="m-push" data-v="add"><span class="lg" style="background:var(--teal)">${IC.box}</span><span><b>${tr('Add a product','Ajouter un produit')}</b><small>${tr('Photos, price, sizes and stock','Photos, prix, tailles et stock')}</small></span></button><button class="opt" data-a="m-push" data-v="live"><span class="lg" style="background:var(--coral)">${IC.live}</span><span><b>${tr('Go live','Lancer un live')}</b><small>${tr('Sell live with a pinned product','Vendez en direct avec un produit épinglé')}</small></span></button></div>`);
 if(k==='recharge')return wrap(`<h4>${tr('Recharge your balance','Recharger votre solde')}</h4><div style="display:grid;gap:8px">${[5000,10000,25000].map(a=>`<button class="opt" data-a="m-recharge" data-v="${a}"><span class="lg" style="background:#FF7900">OM</span><span><b>${fc(a)}</b><small>Orange Money · ${tr('fee paid by the merchant','frais à la charge du marchand')}</small></span><span class="rd"></span></button>`).join('')}</div>`);
 return '';
}
function paintM(){const me=S.me,el=$('M');const t=me.stack[me.stack.length-1];
 const base=me.tab==='home'?mHome():me.tab==='orders'?mOrdersScr():me.tab==='cat'?mCat():mWallet();
 const top=t?{add:mAdd,post:mPost,live:mLive}[t]():'';
 const sc=el.querySelector('#M-base .body')?.scrollTop,sct=el.querySelector('#M-top .body')?.scrollTop;
 el.innerHTML=`<div class="punch"></div><div class="layer" id="M-base">${base}</div><div class="layer" id="M-top" style="${top?'':'display:none'}">${top}</div><div class="layer" id="M-sheet" style="${me.sheet?'':'pointer-events:none'}">${mSheet()}</div><div id="M-toast"></div><div class="homebar"></div>`;
 if(sc){const b=el.querySelector('#M-base .body');if(b)b.scrollTop=sc}
 if(sct&&!me.anim){const b=el.querySelector('#M-top .body');if(b)b.scrollTop=sct}
 me.anim=false;paintT('M');tourPaint();
}

/* ================= ADMIN ================= */
function allOrders(){return [...S.orders.map(o=>({id:o.id,s:o.s,c:(o.cust||S.sh.name||'Client')+(o.web?' · web':''),sub:o.sub,amt:o.amt,pay:o.pay,st:o.cancelled?'can':o.refunded?'ref':o.ret&&!o.caseDone?'ret':o.st,me:1,o})),...S.others]}
const AST={placed:['New','Nouvelle','c'],acc:['Accepted','Acceptée','g'],prep:['Preparing','Préparation','g'],out:['On the way','En route','n'],del:['Delivered','Livrée','t'],dec:['Declined','Refusée','c'],ref:['Refunded','Remboursée','c'],ret:['Return','Retour','g'],can:['Cancelled','Annulée','c']};
const apill=s=>`<span class="pill ${AST[s][2]}">${tr(AST[s][0],AST[s][1])}</span>`;
const payN=k=>k==='cod'?tr('On delivery','À la livraison'):k==='om'?'Orange Money':'Moov Money';
function chartSVG(){const h=S.ad.hours,mx=Math.max(...h)*1.2,W=600,H=170;const x=i=>i*(W/(h.length-1)),y=v=>H-v/mx*H;
 const pts=h.map((v,i)=>`${x(i).toFixed(1)},${y(v).toFixed(1)}`);const line='M'+pts.join(' L');
 return `<svg viewBox="0 0 ${W} ${H+22}" preserveAspectRatio="none" id="achart"><defs><linearGradient id="ag" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0FA38F" stop-opacity=".35"/><stop offset="1" stop-color="#0FA38F" stop-opacity="0"/></linearGradient></defs>
 ${[0,1,2,3].map(i=>`<line x1="0" x2="${W}" y1="${(H/3*i).toFixed(0)}" y2="${(H/3*i).toFixed(0)}" stroke="#E3E7ED" stroke-dasharray="3 5"/>`).join('')}
 <path d="${line} L${W},${H} L0,${H}Z" fill="url(#ag)"/><path d="${line}" fill="none" stroke="#0FA38F" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
 ${h.map((v,i)=>`<text x="${x(i)}" y="${H+17}" text-anchor="${i===0?'start':i===h.length-1?'end':'middle'}" font-size="11" fill="#8A94A8" font-family="sans-serif">${8+i}h</text>`).join('')}
 <circle id="adot" r="5" fill="#fff" stroke="#0FA38F" stroke-width="3" cx="${x(h.length-1)}" cy="${y(h[h.length-1])}"/></svg><div class="tip" id="atip" style="display:none"></div>`}
function logPanel(){return `<div class="logp"><h4><i></i>${tr('Live activity','Activité en direct')}</h4><div class="logl">${S.log.length?S.log.map(l=>`<div class="${l.n?'n':''}"><time>${l.tm}</time>${tr(l.en,l.fr)}</div>`).join(''):`<div class="mut">${tr('System events appear here as people use the apps.','Les événements apparaissent ici quand les applis sont utilisées.')}</div>`}</div></div>`}
function ordTable(rows){return `<div style="overflow-x:auto"><table><thead><tr><th>${tr('Order','Commande')}</th><th>${tr('Store','Boutique')}</th><th>${tr('Shopper','Client')}</th><th>${tr('Amount','Montant')}</th><th>${tr('Payment','Paiement')}</th><th>${tr('Status','Statut')}</th></tr></thead><tbody>${rows.map(r=>`<tr class="${r.me?'hl':''}" data-a="a-ord" data-v="${r.id}"><td><b>${r.id}</b></td><td><span class="tn">${avatar(r.s,26)}${ST(r.s).n}</span></td><td>${esc(r.c)}</td><td><b>${fc(r.amt)}</b></td><td>${payN(r.pay)}</td><td>${apill(r.st)}</td></tr>`).join('')}</tbody></table></div>`}
function aDash(){const ad=S.ad;
 return `<div class="acol"><div class="kp"><div><small>${IC.money}${tr('Sales today','Ventes du jour')}</small><b>${nf(ad.gmv)} <small>FCFA</small></b><span class="dl">${tr('since 8:00','depuis 8 h')}</span></div><div><small>${IC.box}${tr('Orders today','Commandes du jour')}</small><b>${nf(ad.ord)}</b><span class="dl">${tr('since 8:00','depuis 8 h')}</span></div><div><small>${IC.coin}${tr('Commission','Commission')} (${S.cfg.com}%)</small><b>${nf(ad.com)} <small>FCFA</small></b><span class="dl">${tr('today','aujourd\u2019hui')}</span></div><div><small>${IC.store}${tr('Active merchants','Marchands actifs')}</small><b>${nf(ad.mer)}</b><span class="dl">${nf(ad.users)} ${tr('shoppers','clients')}</span></div></div>
 ${typeof earnHTML==='function'?earnHTML():''}<div class="pn"><h4>${tr('Orders by hour','Commandes par heure')}<span class="sp"></span><span class="pill t">● ${nf(ad.online+(S.live?S.viewers:0))} ${tr('online now','en ligne')}</span></h4><div class="chart" id="chartw">${chartSVG()}</div></div>
 <div class="pn"><h4>${tr('Latest orders','Dernières commandes')}<span class="sp"></span><button class="tbtn o" data-a="a-tab" data-v="ord">${tr('See all','Tout voir')}</button></h4>${ordTable(allOrders().slice(0,5))}</div>
 <div class="pn"><h4>${tr('Top merchants today','Meilleurs marchands du jour')}</h4><table><tbody>${['awa','tec','kar','sav'].map((k,i)=>`<tr data-a="a-tab" data-v="mer"><td style="width:26px;color:var(--mut);font-weight:800">${i+1}</td><td><span class="tn">${avatar(k,26)}${ST(k).n}</span></td><td>${[184500,151000,96000,61500][i]+(k==='awa'?mOrders().reduce((a,o)=>a+(o.st!=='dec'&&!o.refunded?o.sub:0),0):0)>0?fc([184500,151000,96000,61500][i]+(k==='awa'?mOrders().reduce((a,o)=>a+(o.st!=='dec'&&!o.refunded?o.sub:0),0):0)):''}</td><td style="width:120px"><div class="prog2"><i style="width:${[100,82,52,34][i]}%"></i></div></td></tr>`).join('')}</tbody></table></div></div>${logPanel()}`}
function aMer(){const pend=S.apps.filter(a=>!a.st);
 return `<div class="acol"><div class="pn"><h4>${tr('Applications to review','Demandes à examiner')}<span class="sp"></span><span class="pill g">${pend.length}</span></h4>${S.apps.map(a=>`<div class="appl"><span class="idcard" data-a="a-doc" data-v="${a.id}" role="button" aria-label="${tr('View document','Voir le document')}"></span><div style="flex:1;min-width:170px"><b>${a.n}</b><div class="xs mut">${N(CATS.find(c=>c[0]===a.cat)[1])} · ${N(a.doc)} · ${N(a.when)}</div>${a.reg?`<div class="xs" style="color:#C2361C;font-weight:800;margin-top:2px">${IC.alert.replace('<svg','<svg style="width:13px;display:inline;vertical-align:-2px"')} ${tr('Regulated product: licence required before approval','Produit réglementé : licence requise avant approbation')}</div>`:''}</div>${a.st?`<span class="pill ${a.st==='ok'?'t':'c'}">${a.st==='ok'?tr('Approved','Approuvé'):tr('Rejected','Rejeté')}</span>`:`<button class="tbtn o" data-a="a-doc" data-v="${a.id}">${tr('Review','Examiner')}</button>`}</div>`).join('')}</div>
 <div class="pn"><h4>${tr('Merchants','Marchands')}<span class="sp"></span><span class="xs mut">${nf(S.ad.mer)} ${tr('active','actifs')}</span></h4><div style="overflow-x:auto"><table><thead><tr><th>${tr('Store','Boutique')}</th><th>${tr('Category','Catégorie')}</th><th>${tr('Rating','Note')}</th><th>${tr('Refusals','Refus')}</th><th>${tr('Status','Statut')}</th></tr></thead><tbody>${Object.keys(STORES).map((k,i)=>`<tr><td><span class="tn">${avatar(k,26)}${ST(k).n}</span></td><td>${N(CATS.find(c=>c[0]===ST(k).cat)[1])}</td><td>★ ${ST(k).rt}</td><td>${[0,1,0,0,2,0][i]}/${S.cfg.refuse}</td><td><span class="pill t">${tr('Verified','Vérifié')}</span></td></tr>`).join('')}</tbody></table></div></div></div>${logPanel()}`}
function aOrd(){const f=S.ad.of,q=S.ad.q.toLowerCase();let rows=allOrders();if(f!=='all')rows=rows.filter(r=>f==='act'?['placed','acc','prep','out'].includes(r.st):r.st===f);if(q)rows=rows.filter(r=>r.id.toLowerCase().includes(q)||ST(r.s).n.toLowerCase().includes(q));
 const fb=(k,en,fr)=>`<button class="chip ${f===k?'on':''}" data-a="a-of" data-v="${k}">${tr(en,fr)}</button>`;
 return `<div class="acol"><div class="pn"><div class="filters">${fb('all','All','Toutes')}${fb('act','In progress','En cours')}${fb('del','Delivered','Livrées')}${fb('ret','Returns','Retours')}${fb('ref','Refunded','Remboursées')}</div>${rows.length?ordTable(rows):`<div class="empty">${tr('No orders match.','Aucune commande.')}</div>`}</div></div>${logPanel()}`}
function aRet(){return `<div class="acol"><div class="pn"><h4>${tr('Return cases','Dossiers de retour')}</h4>${S.cases.length?S.cases.map(c=>{const o=S.orders.find(x=>x.id===c.id),p=PP(o.items[0].pid),fault=['dmg','wrong'].includes(c.why);
 return `<div class="case"><div class="evid" style="background:${p.g}">${art(p.art,o.items[0].v||0)}</div><div><div class="row" style="justify-content:space-between"><b>${o.id} · ${ST(o.s).n}</b><span class="pill ${c.done?'t':'g'}">${c.done==='ref'?tr('Refunded','Remboursé'):c.done==='side'?tr('Closed','Clos'):tr('Open','Ouvert')}</span></div>
 <div class="sm mut" style="margin:4px 0">${N(p.n)} · ${fc(o.amt)} · ${payN(o.pay)}</div>
 <div class="sm"><b>${tr('Reason','Motif')}:</b> ${retWhy(c.why)} · ${tr('photo attached','photo jointe')}</div>
 <div class="sm"><b>${tr('Store','Boutique')}:</b> ${o.retAns==='ok'?tr('accepted the return','a accepté le retour'):o.retAns==='no'?tr('refused the return','a refusé le retour'):tr('waiting for answer (48 h)','en attente (48 h)')}</div>
 <div class="xs mut" style="margin-top:4px">${fault?tr('Store at fault: SELLTIK keeps its commission and the store pays return delivery.','Faute de la boutique : SELLTIK garde sa commission et la boutique paie le retour.'):tr('Not the store\u2019s fault: commission returned to the store on refund.','Pas la faute de la boutique : commission rendue à la boutique en cas de remboursement.')} ${o.pay==='cod'?tr('Refund taken from the store\u2019s balance.','Remboursement prélevé sur le solde de la boutique.'):tr('Refund taken from the payment SELLTIK still holds.','Remboursement pris sur le paiement encore gardé par SELLTIK.')}</div>
 ${c.done?'':`<div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="tbtn o" data-a="a-side" data-v="${c.id}">${tr('Side with store','Donner raison à la boutique')}</button><button class="tbtn" data-a="a-refund" data-v="${c.id}">${tr('Approve refund','Approuver le remboursement')}</button></div>`}</div></div>`}).join(''):`<div class="empty">${IC.undo}${tr('No return cases. They appear here when a shopper requests a return.','Aucun dossier. Ils apparaissent quand un client demande un retour.')}</div>`}</div></div>${logPanel()}`}
function aPay(){const ad=S.ad;
 return `<div class="acol"><div class="kp"><div><small>${IC.lock}${tr('Held for shoppers','Gardé pour les clients')}</small><b>${nf(ad.held)} <small>FCFA</small></b></div><div><small>${IC.coin}${tr('Commission today','Commission du jour')}</small><b>${nf(ad.com)} <small>FCFA</small></b></div><div><small>${IC.wallet}${tr('Merchant balances','Soldes marchands')}</small><b>${nf(ad.bals)} <small>FCFA</small></b></div><div><small>${IC.gift}${tr('Coin sales','Ventes de pièces')}</small><b>${nf(ad.gifts)} <small>FCFA</small></b></div></div>
 <div class="pn"><h4>${tr('Daily payout','Versement quotidien')}<span class="sp"></span>${ad.paidOut?`<span class="pill t">${tr('Paid','Versé')} ✓</span>`:`<button class="tbtn" data-a="a-payout">${tr('Run 18:00 payout now','Lancer le versement de 18 h')}</button>`}</h4><p class="sm mut" style="margin:0">${tr(`Merchants are paid in one batch a day, only for orders whose ${S.cfg.ret}-hour return window has closed. One transfer per merchant keeps fees low.`,`Les marchands sont payés en un lot par jour, uniquement pour les commandes dont le délai de retour de ${S.cfg.ret} heures est passé. Un virement par marchand limite les frais.`)}</p>
 <table style="margin-top:10px"><thead><tr><th>${tr('Store','Boutique')}</th><th>${tr('Orders','Commandes')}</th><th>${tr('Amount','Montant')}</th></tr></thead><tbody><tr><td><span class="tn">${avatar('awa',24)}Nova Style</span></td><td>${mOrders().filter(o=>o.pay!=='cod'&&o.st==='del'&&!o.refunded).length+4}</td><td><b>${fc(S.me.due+46800)}</b></td></tr><tr><td><span class="tn">${avatar('tec',24)}TechHub</span></td><td>6</td><td><b>${fc(81000)}</b></td></tr><tr><td><span class="tn">${avatar('kar',24)}Pure Glow</span></td><td>9</td><td><b>${fc(24300)}</b></td></tr></tbody></table></div>
 <div class="pn recon"><h4>${tr('Reconciliation with payment providers','Rapprochement avec les opérateurs')}</h4><table><thead><tr><th>${tr('Provider','Opérateur')}</th><th>${tr('Payments today','Paiements du jour')}</th><th>${tr('Amount','Montant')}</th><th>${tr('Check','Contrôle')}</th></tr></thead><tbody><tr><td>Orange Money</td><td>${ad.omN}</td><td>${fc(ad.omN*10450)}</td><td>✓ ${tr('matched','concorde')}</td></tr><tr><td>Moov Money</td><td>${ad.moN}</td><td>${fc(ad.moN*9800)}</td><td>✓ ${tr('matched','concorde')}</td></tr></tbody></table></div></div>${logPanel()}`}
function aCon(){const fl=[...(S.tour.chat?[{id:'f1',k:'phone',st:S.flag1||null}]:[]),...(S.cflag?[{id:'f0',k:'cphone',st:S.flag0||null}]:[]),...S.flags];
 const FL={phone:[tr('Phone number hidden in a store chat','Numéro masqué dans une discussion'),'Nova Style',tr('Hidden before it reached the shopper','Masqué avant d\u2019arriver au client')],cphone:[tr('Phone number hidden in a comment','Numéro masqué dans un commentaire'),tr('Shopper comment','Commentaire client'),tr('Comment published without the number','Commentaire publié sans le numéro')],price:[tr('Video price differs from product page','Prix de la vidéo différent de la fiche'),'TechHub',tr('Video says 8 000, page says 9 000','Vidéo : 8 000, fiche : 9 000')],fail:[tr('3 failed deliveries in 2 days','3 livraisons échouées en 2 jours'),'Stride',tr('Shoppers did not confirm the failures','Les clients n\u2019ont pas confirmé les échecs')]};
 return `<div class="acol">${S.live?`<div class="pn"><h4>${tr('Live now','En live')}<span class="sp"></span><span class="pill" style="background:var(--coral);color:#fff">● 1</span></h4><div class="mod"><div class="th" style="background:linear-gradient(160deg,#a8442a,#140b09)">${art('dress',0)}</div><div><b class="sm">Nova Style</b><div class="xs mut">${nf(S.viewers)} ${tr('watching','spectateurs')} · ${S.me.gifts} ${tr('gifts','cadeaux')} · ${tr('since','depuis')} ${S.me.liveStart}</div></div><button class="tbtn r" data-a="a-endlive">${tr('End live','Arrêter')}</button></div></div>`:''}
 <div class="pn"><h4>${tr('Flagged automatically','Signalé automatiquement')}</h4>${fl.map(f=>`<div class="mod"><div class="th ${f.k==='price'?'':'cm'}" ${f.k==='price'?`style="background:${PP('p3').g}"`:''}>${f.k==='price'?art('buds'):f.k==='fail'?IC.truck:IC.chat}</div><div><b class="sm">${FL[f.k][0]}</b><div class="xs mut">${FL[f.k][1]} · ${FL[f.k][2]}</div></div>${f.st?`<span class="pill ${f.st==='keep'?'t':'c'}">${f.st==='keep'?tr('Kept','Gardé'):tr('Action taken','Traité')}</span>`:`<div class="row"><button class="tbtn o" data-a="a-flag" data-v="${f.id}" data-d="keep">${tr('Dismiss','Ignorer')}</button><button class="tbtn r" data-a="a-flag" data-v="${f.id}" data-d="act">${f.k==='fail'?tr('Warn store','Avertir'):tr('Remove','Retirer')}</button></div>`}</div>`).join('')}</div></div>${logPanel()}`}
function aSet(){const c=S.cfg;const row=(k,t1,t2,min,max,step,unit)=>`<div class="set"><div class="st"><b>${t1}</b><small>${t2}</small></div><input type="range" min="${min}" max="${max}" step="${step}" value="${c[k]}" data-set="${k}" aria-label="${t1}"><span class="val" id="v-${k}">${c[k]}${unit}</span></div>`;
 return `<div class="acol"><div class="pn"><h4>${tr('Marketplace rules','Règles de la place de marché')}</h4>
 ${row('com',tr('Commission','Commission'),tr('Taken on every completed order. Updates both apps instantly.','Prélevée sur chaque commande terminée. Mise à jour immédiate des deux applis.'),5,20,1,'%')}
 ${row('ret',tr('Return window','Délai de retour'),tr('Hours after delivery to request a return. Payouts wait for it to close.','Heures après livraison pour demander un retour. Les versements attendent sa fin.'),12,72,12,' h')}
 ${row('refuse',tr('Refusal limit','Limite de refus'),tr('Unjustified refused deliveries before a shopper is blocked from paying on delivery.','Refus de livraison injustifiés avant blocage du paiement à la livraison.'),2,5,1,'')}
 ${row('gift',tr('Merchant share of gifts','Part marchand des cadeaux'),tr('Share of each gift\u2019s value paid to the merchant.','Part de la valeur de chaque cadeau versée au marchand.'),30,70,5,'%')}</div>
 <div class="pn"><h4>${tr('Team and security','Équipe et sécurité')}</h4><table><thead><tr><th>${tr('Staff','Équipe')}</th><th>${tr('Role','Rôle')}</th><th>${tr('Two-step sign-in','Double vérification')}</th></tr></thead><tbody>${[[tr('Staff 1','Employé 1'),tr('Owner','Propriétaire')],[tr('Staff 2','Employé 2'),tr('Support','Support')],[tr('Staff 3','Employé 3'),tr('Finance','Finance')]].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td><td style="color:var(--teal2);font-weight:800">✓ ${tr('On','Activée')}</td></tr>`).join('')}</tbody></table></div></div>${logPanel()}`}
function aModal(){const m=S.ad.modal;if(!m)return '';const a=S.apps.find(x=>x.id===m);
 return `<div class="modal" data-a="a-mclose"><div class="mbox" data-stop="1"><div class="row" style="justify-content:space-between"><h4 style="font-size:17px">${a.n}</h4><button class="icb" data-a="a-mclose" aria-label="${tr('Close','Fermer')}">${IC.x}</button></div><div class="xs mut">${N(a.doc)}</div>
 <div class="bigid"><div class="fl"><i style="background:#14B53A"></i><i style="background:#FCD116"></i><i style="background:#CE1126"></i></div><div class="ph"></div><div class="ln" style="top:44px;width:150px"></div><div class="ln" style="top:66px;width:110px"></div><div class="ln" style="top:88px;width:170px"></div><div class="ln" style="top:110px;width:90px"></div>${a.reg?'':`<span class="stamp">${tr('CHECKED','VÉRIFIÉ')}</span>`}</div>
 ${a.reg?`<div class="prot warn">${IC.alert}<span>${tr('Pharmacy products need a valid licence. Ask the applicant for it before approving.','Les produits pharmaceutiques exigent une licence valide. Demandez-la avant d\u2019approuver.')}</span></div>`:`<div class="prot">${IC.shield}<span>${tr('Name and photo match the application. Phone number verified by SMS.','Nom et photo conformes à la demande. Numéro vérifié par SMS.')}</span></div>`}
 <div class="row" style="margin-top:14px"><button class="btn soft sm" data-a="a-rej" data-v="${a.id}">${a.reg?tr('Ask for licence','Demander la licence'):tr('Reject with reason','Rejeter avec motif')}</button><button class="btn sm" data-a="a-app" data-v="${a.id}" ${a.reg?'disabled':''}>${tr('Approve store','Approuver')}</button></div></div></div>`}
function aDrawer(){const id=S.ad.drawer;if(!id)return '';const r=allOrders().find(x=>x.id===id);if(!r)return '';const o=r.o;
 return `<div class="modal" data-a="a-dclose" style="background:rgba(10,16,32,.3)"></div><div class="drawer"><div class="dh"><h4>${r.id}</h4>${apill(r.st)}<button class="icb" data-a="a-dclose" aria-label="${tr('Close','Fermer')}">${IC.x}</button></div><div class="db">
 <div class="row">${avatar(r.s,40)}<div><b>${ST(r.s).n}</b><div class="xs mut">${tr('Shopper','Client')}: ${esc(r.c)} · ${tr('number hidden','numéro masqué')}</div></div></div>
 <div class="card" style="margin-top:12px"><div class="sumrow"><span>${tr('Products','Produits')}</span><span>${fc(r.sub)}</span></div><div class="sumrow"><span>${tr('Delivery','Livraison')}</span><span>${fc(r.amt-r.sub+(o?.disc||0))}</span></div><div class="sumrow"><span>${tr('SELLTIK commission','Commission SELLTIK')} (${S.cfg.com}%)</span><span>${fc(Math.round(r.sub*rate()))}</span></div><div class="sumrow tot"><span>${tr('Paid by shopper','Payé par le client')}</span><span>${fc(r.amt)}</span></div><div class="xs mut" style="margin-top:4px">${payN(r.pay)}${r.pay!=='cod'?' · '+tr('verified with the provider','vérifié auprès de l\u2019opérateur'):''}</div></div>
 ${o?`<div class="lbl">${tr('Timeline','Historique')}</div><ul class="tl">${STEPS.filter(k=>o.t[k]).map(k=>`<li class="ok"><span class="d">${IC.check}</span><span><b>${N(STL[k])}</b><small>${o.t[k]}${k==='del'?' · '+tr('confirmed by code','confirmée par code'):''}</small></span></li>`).join('')}</ul>`:`<p class="sm mut">${tr('Order from another store, shown for the dashboard.','Commande d\u2019une autre boutique, affichée pour le tableau de bord.')}</p>`}
 </div></div>`}
function paintA(){const ad=S.ad,el=$('A');if(!el)return;
 const pend=S.apps.filter(a=>!a.st).length,oc=S.cases.filter(c=>!c.done).length,fl=S.flags.filter(f=>!f.st).length+(S.tour.chat&&!S.flag1?1:0)+(S.cflag&&!S.flag0?1:0);
 const nav=(k,ic,en,fr,n)=>`<button data-a="a-tab" data-v="${k}" class="${ad.tab===k?'on':''}">${IC[ic]}${tr(en,fr)}${n?`<span class="n">${n}</span>`:''}</button>`;
 const titles={dash:tr('Dashboard','Tableau de bord'),mer:tr('Merchants','Marchands'),ord:tr('Orders','Commandes'),ret:tr('Returns','Retours'),pay:tr('Payments','Paiements'),con:tr('Content and live','Contenu et live'),sys:tr('Platform: security, data and ownership','Plateforme : sécurité, données et propriété'),set:tr('Settings','Réglages')};
 const body={dash:aDash,mer:aMer,ord:aOrd,ret:aRet,pay:aPay,con:aCon,sys:aSys,set:aSet}[ad.tab]();
 const sc=el.querySelector('.abody')?.scrollTop;
 el.innerHTML=`<aside class="aside"><div class="brand">${mark()}<span>SELL<b>TIK</b></span></div>${nav('dash','grid','Dashboard','Tableau de bord')}${nav('mer','store','Merchants','Marchands',pend)}${nav('ord','box','Orders','Commandes')}${nav('ret','undo','Returns','Retours',oc)}${nav('pay','wallet','Payments','Paiements')}${nav('con','flag','Content','Contenu',fl)}${nav('sys','shield','Platform','Plateforme')}${nav('set','sliders','Settings','Réglages')}<div class="me"><span class="av">E1</span><div>${tr('Staff 1','Employé 1')}<div class="xs" style="opacity:.6">${tr('Owner','Propriétaire')}</div></div></div></aside>
 <div class="amain" style="position:relative"><div class="ahead"><h3>${titles[ad.tab]}</h3>${['dash','pay','mer'].includes(ad.tab)?`<span class="pill">${tr('Sample data','Données d\u2019exemple')}</span>`:''}${ad.tab==='ord'?`<label class="search">${IC.search}<input id="a-q" placeholder="${tr('Search orders or stores','Rechercher')}" value="${esc(ad.q)}"></label>`:''}<button class="icb" aria-label="${tr('Notifications','Notifications')}">${IC.bell}</button></div><div class="abody">${body}</div>${aModal()}${aDrawer()}</div>`;
 if(sc){const b=el.querySelector('.abody');if(b)b.scrollTop=sc}
 tourPaint();
}

/* ================= TOUR & PAGE ================= */
const TOUR=[['auth','Sign in with an SMS code','Se connecter par code SMS'],['prod','Open a product from a video','Ouvrir un produit depuis une vidéo'],['chat','Chat and try sharing a number','Discuter et essayer de partager un numéro'],['order','Place an order','Passer une commande'],['acc','Accept it as the merchant','L\u2019accepter côté marchand'],['del','Confirm delivery with the code','Confirmer la livraison avec le code'],['post','Post a video or go live','Publier une vidéo ou lancer un live'],['gift','Send a gift in the live','Envoyer un cadeau en live'],['admin','Explore the admin','Explorer l\u2019admin']];
function tourPaint(){const t=$('tour');if(!t)return;const cur=TOUR.findIndex(x=>!S.tour[x[0]]);t.innerHTML=TOUR.map((x,i)=>`<li class="${S.tour[x[0]]?'ok':''} ${i===cur?'now':''}"><b>${S.tour[x[0]]?'✓':i+1}</b>${tr(x[1],x[2])}</li>`).join('');
 const nm=mOrders().some(o=>o.st==='placed');$('vtabs').innerHTML=['S','M','A'].map(k=>`<button data-a="view" data-v="${k}" class="${S.view===k?'on':''}">${k==='S'?tr('Shopper','Acheteur'):k==='M'?tr('Merchant','Marchand'):k==='A'?'Admin':tr('Website','Site web')}${k==='M'&&nm&&S.view!=='M'?'<span class="dot"></span>':''}</button>`).join('');
 $('cS').classList.toggle('vis',S.view==='S');$('cM').classList.toggle('vis',S.view==='M');$('cA').classList.toggle('vis',S.view==='A'||S.view==='W');paintRV()}
function paintRV(){const a=$('A'),w=$('W');if(!a||!w)return;a.hidden=S.rv!=='A';w.hidden=S.rv!=='W';document.querySelectorAll('#rvseg button').forEach(b=>b.classList.toggle('on',b.dataset.v===S.rv));const t=$('h-At');if(t)t.textContent=S.rv==='A'?tr('SELLTIK admin','Admin SELLTIK'):tr('SELLTIK website','Site SELLTIK')}
function paintPage(){document.documentElement.lang=S.lang;
 $('page-k').textContent=tr('Clickable prototype','Prototype cliquable');
 $('page-h').innerHTML=tr('One order, from video to doorstep','Une commande, de la vidéo à la porte');
 $('page-p').textContent=tr('Watch a product video on the shopper\u2019s iPhone, accept the order on the merchant\u2019s Android, and follow every franc in the admin. The three are connected: what you do on one appears on the others.','Regardez une vidéo produit sur l\u2019iPhone du client, acceptez la commande sur l\u2019Android du marchand et suivez chaque franc dans l\u2019admin. Les trois sont reliés : ce que vous faites sur l\u2019un apparaît sur les autres.');
 $('h-S').lastChild.textContent=tr('Shopper, on iPhone','Client, sur iPhone');$('h-M').lastChild.textContent=tr('Nova Style, merchant app on Android','Nova Style, app marchand sur Android');document.querySelectorAll('#rvseg button').forEach(b=>b.textContent=b.dataset.v==='A'?'Admin':tr('Website','Site web'));
 $('d-play-t').textContent=tr('Play the guided demo','Lancer la démo guidée');$('d-play-s').textContent=tr('About 2 minutes, plays by itself','Environ 2 minutes, se lance toute seule');
 $('feat').innerHTML=[tr('Android, iPhone and web','Android, iPhone et web'),tr('French and English','Français et anglais'),tr('Orange Money, Moov and cash','Orange Money, Moov et espèces'),tr('Built for 3G','Pensé pour la 3G'),tr('Payments held until delivery','Paiements gardés jusqu\u2019à la livraison')].map(x=>`<span>${x}</span>`).join('');
 $('note').textContent=tr('Products and videos are illustrations. In the real app, merchants upload their own photos and videos.','Les produits et vidéos sont des illustrations. Dans la vraie appli, les marchands publient leurs propres photos et vidéos.');
 $('btn-reset').textContent=tr('Restart','Recommencer');
 document.querySelectorAll('#lang button').forEach(b=>b.classList.toggle('on',b.dataset.v===S.lang))}
function R(...w){if(!w.length)w=['S','M','A','W'];if(w.includes('S'))paintS();if(w.includes('M'))paintM();if(w.includes('A')){paintA();if(typeof paintW==='function')paintW()}if(w.includes('W')&&typeof paintW==='function')paintW();tourPaint()}

/* ================= ORDER FLOW ================= */
function placeOrder(){const sh=S.sh,T=bagTotals(),batch=Date.now(),made=[];
 T.stores.forEach((k,i)=>{const items=sh.cart.filter(c=>PP(c.pid).s===k).map(c=>({...c})),sub=items.reduce((a,c)=>a+PP(c.pid).p*c.q,0),disc=i===0?T.disc:0;
  const o={id:'SK-'+(S.seq++),s:k,items,sub,fee:1000,disc,amt:sub+1000-disc,pay:sh.pay,st:'placed',code:String(1000+Math.floor(Math.random()*9000)),t:{placed:clock()},fresh:true,batch};
  S.orders.unshift(o);made.push(o);S.ad.ord++;S.ad.gmv+=o.amt;S.ad.hours[S.ad.hours.length-1]++;if(o.pay!=='cod'){S.ad.held+=o.amt;o.pay==='om'?S.ad.omN++:S.ad.moN++}
  if(S.live&&k==='awa'&&sh.stack.some(x=>x.s==='live'))S.me.liveOrders++;
  log(`<span class="k">${o.id}</span> placed at ${ST(k).n}: ${fc(o.amt)}, ${o.pay==='cod'?'pay on delivery':`paid by ${o.pay==='om'?'Orange Money':'Moov Money'}, verified with the provider and held by SELLTIK`}. Delivery code sent to the shopper.`,`<span class="k">${o.id}</span> passée chez ${ST(k).n} : ${fc(o.amt)}, ${o.pay==='cod'?'paiement à la livraison':`payée par ${o.pay==='om'?'Orange Money':'Moov Money'}, vérifiée auprès de l\u2019opérateur et gardée par SELLTIK`}. Code de livraison envoyé au client.`);
  if(k!=='awa')autoOther(o)});
 sh.cart=[];sh.coupon=false;S.tour.order=1;sh.lastOrder=made[0].id;
 if(made.some(o=>o.s==='awa')){toast('M',`${tr('New order','Nouvelle commande')} · ${made.find(o=>o.s==='awa').id}`,'box');mob('M','New order in the merchant app','Nouvelle commande dans l\u2019app marchand')}
 sh.stack=[{s:'done'}];sh.anim=true;sh.sheet=null;if(made.some(o=>o.s==='awa')){const mb=document.querySelector('#M-base .body');if(mb)mb.scrollTop=0}R()}
function setSt(o,st){o.st=st;o.t[st]=clock();o.fresh=false;
 const msg={acc:['was accepted by','a été acceptée par'],prep:['is being prepared by','est en préparation chez'],out:['is on the way from','est en route depuis'],del:['was delivered. Thank you for shopping with','a été livrée. Merci d\u2019avoir acheté chez']}[st];
 if(msg&&!o.web)notify(`Your order ${o.id} ${msg[0]} ${ST(o.s).n}.`,`Votre commande ${o.id} ${msg[1]} ${ST(o.s).n}.`,st==='out'?'truck':st==='del'?'check':'box',o.id)}
function autoOther(o){const seq=['acc','prep','out','del'];let i=0;const tick=()=>{if(!S.orders.includes(o))return;setSt(o,seq[i++]);if(o.st==='del')settle(o,true);R('S','A');if(i<seq.length)setTimeout(tick,3200)};setTimeout(tick,2500)}
function settle(o,other){const com=Math.round(o.sub*rate());S.ad.com+=com;
 if(o.pay==='cod'){if(!other){S.me.res=Math.max(0,S.me.res-com);S.me.bal-=com;S.me.ledger.unshift({l:['Commission '+S.cfg.com+'%','Commission '+S.cfg.com+' %'],a:-com,ref:o.id,tm:clock()})}S.ad.bals-=com;
  log(`<span class="k">${o.id}</span> delivered, confirmed with the shopper\u2019s code. ${S.cfg.com}% commission (${fc(com)}) deducted from the merchant\u2019s prepaid balance.`,`<span class="k">${o.id}</span> livrée, confirmée avec le code du client. Commission de ${S.cfg.com} % (${fc(com)}) déduite du solde prépayé du marchand.`)}
 else{const share=o.amt-o.fee+(o.disc||0)-com;if(!other){S.me.due+=share;S.me.ledger.unshift({l:['Online sale, payout at 18:00','Vente en ligne, versement à 18 h'],a:share,ref:o.id,tm:clock()})}
  log(`<span class="k">${o.id}</span> delivered, confirmed with the shopper\u2019s code. SELLTIK keeps ${S.cfg.com}% (${fc(com)}); the merchant\u2019s ${fc(share)} joins the 18:00 payout once the ${S.cfg.ret}-hour return window closes.`,`<span class="k">${o.id}</span> livrée, confirmée avec le code du client. SELLTIK garde ${S.cfg.com} % (${fc(com)}) ; les ${fc(share)} du marchand rejoignent le versement de 18 h après le délai de retour de ${S.cfg.ret} heures.`)}}

/* ================= EVENTS ================= */
function pushS(s,v){S.sh.stack.push({s,v});S.sh.anim=true;if(s==='prod'){S.sh.sz=null;S.sh.col=0;S.sh.qty=1}if(s==='store')S.sh.stab='videos';paintS()}
function addToCart(pid,src){const sh=S.sh,p=PP(pid),sz=p.sz.length?(sh.sz||p.sz[Math.min(1,p.sz.length-1)]):null,col=p.col.length?sh.col:null,q=src==='quick'?1:sh.qty;const ex=sh.cart.find(c=>c.pid===pid&&c.sz===sz&&c.col===col);if(ex)ex.q+=q;else sh.cart.push({pid,sz,col,q,v:col!=null&&p.v[col]!=null?p.v[col]:p.v[0]})}
function maskText(s){let hit=false;const out=esc(s).replace(PHONE_RE,()=>{hit=true;return '<span class="mask">•• •• •• ••</span>'});return {out,hit}}
function chatReply(pid,q){const sh=S.sh;sh.typing=pid;paintS();setTimeout(()=>{sh.typing=null;const m=sh.chats[pid];
 if(q==='q2'){const r=maskText(tr('Sure, call me on 76 45 12 98, it\u2019s cheaper than the app','Oui, appelle-moi au 76 45 12 98, c\u2019est moins cher que l\u2019appli'));m.push({w:'th',h:r.out});m.push({w:'sys',h:esc(tr('Phone number hidden. Orders placed outside SELLTIK are not protected, and stores lose ranking for it.','Numéro masqué. Les commandes hors SELLTIK ne sont pas protégées, et la boutique perd en visibilité.'))});S.tour.chat=1;log('A phone number was hidden in a store chat before it reached the shopper. Flagged for moderation; the store\u2019s ranking is lowered.','Un numéro a été masqué dans une discussion avant d\u2019arriver au client. Signalé à la modération ; la visibilité de la boutique baisse.')}
 else if(q==='q1')m.push({w:'th',h:esc(tr('Yes, M is available 😊 Order here and I deliver today.','Oui, la taille M est disponible 😊 Commandez ici et je livre aujourd\u2019hui.'))});
 else if(q==='q3')m.push({w:'th',h:esc(tr('Yes, ACI 2000 is 1 000 FCFA and arrives this afternoon.','Oui, ACI 2000 c\u2019est 1 000 FCFA, livré cet après-midi.'))});
 else m.push({w:'th',h:esc(tr('Thank you! You can order directly from the product page.','Merci ! Vous pouvez commander directement depuis la fiche produit.'))});
 if(sh.stack.at(-1)?.s==='chat')paintS();R('A')},1100)}
document.addEventListener('click',e=>{
 if(e.target.closest('[data-stop]')&&!e.target.closest('[data-a]:not([data-stop])'))return;
 const el=e.target.closest('[data-a]');if(!el)return;
 const a=el.dataset.a,v=el.dataset.v,sh=S.sh,me=S.me,ad=S.ad;
 if(el.closest('#S'))S.view='S';else if(el.closest('#M'))S.view='M';else if(el.closest('#A'))S.view='A';
 switch(a){
 case 'lang':S.lang=v;paintPage();R();break;
 case 'reset':{if(typeof stopDemo==='function')stopDemo();document.querySelectorAll('#S .body,#M .body,#A .abody').forEach(b=>b.scrollTop=0);const l=S.lang;S=fresh();S.lang=l;S._splash=0;paintPage();R();break}
 case 'rv':S.rv=v;S.view=v;if(v==='A')S.tour.admin=1;paintRV();break;
 case 'view':S.view=v;if(v==='A'||v==='W')S.rv=v;if(v==='A')S.tour.admin=1;$('mobt')&&($('mobt').className='mobt off');tourPaint();scrollToApp();break;
 /* auth */
 case 's-auth':{if(v==='otp'){const i=$('s-ph');if(i)sh.phone=i.value.trim()||sh.phone;sh.otp=''}if(v==='done'){const i=$('s-nm');if(i)sh.name=i.value.trim()||sh.name;S.tour.auth=1;log(`New shopper account created: ${esc(sh.name)}, interests ${sh.ints.join(', ')||'none'}.`,`Nouveau compte client : ${esc(sh.name)}, intérêts ${sh.ints.join(', ')||'aucun'}.`)}sh.auth=v;sh.anim=true;paintS();break}
 case 's-authback':sh.auth={phone:'welcome',otp:'phone',name:'phone'}[sh.auth];paintS();break;
 case 's-skip':sh.auth='done';sh.name='';S.tour.auth=1;paintS();break;
 case 's-int':sh.ints=sh.ints.includes(v)?sh.ints.filter(x=>x!==v):[...sh.ints,v];el.classList.toggle('on');break;
 /* nav */
 case 's-tab':sh.tab=v;sh.stack=[];sh.sheet=null;if(v==='inbox'){setTimeout(()=>{sh.unread=0;sh.notifs.forEach(n=>n.nw=0)},1500);sh.unread=0;}paintS();break;
 case 's-push':if(v==='checkout'&&!sh.cart.length)break;pushS(v);break;
 case 's-pop':{const t=sh.stack.pop();if(t&&t.s==='live'&&!sh.stack.length&&sh.tab==='home'){}paintS();break}
 case 's-ftab':if(sh.ftab!==v){sh.ftab=v;sh.vid=0;paintS()}break;
 case 's-golive':if(!S.live){toast('S',tr('No live right now. Start one from the merchant app.','Aucun live en cours. Lancez-en un depuis l\u2019app marchand.'),'live');mob('M','Start a live from the merchant app','Lancez un live depuis l\u2019app marchand');break}sh.stack=[{s:'live'}];paintS();break;
 case 's-store':pushS('store',v);break;
 case 's-stab':sh.stab=v;paintS();break;
 case 's-openvid':{const i=S.feed.findIndex(f=>f.k===v);sh.tab='home';sh.ftab='fy';sh.vid=i;sh.stack=[];paintS();break}
 case 's-follow':{e.stopPropagation();sh.fol[v]=!sh.fol[v];if(sh.fol[v]){toast('S',`${tr('Following','Abonné à')} ${ST(v).n}`,'check')}
  const plus=document.querySelectorAll(`[data-fol="${v}"]`);if(plus.length&&sh.stack.length===0&&sh.tab==='home'){plus.forEach(p=>{p.classList.toggle('ok',!!sh.fol[v]);p.innerHTML=sh.fol[v]?IC.check:IC.plus})}else paintS();paintM();break}
 case 's-like':sh.liked[v]=!sh.liked[v];updLike(v);break;
 case 's-save':{sh.saved[v]=!sh.saved[v];el.classList.toggle('on',!!sh.saved[v]);const f=S.feed.find(x=>x.k===v),p=PP(f.pid);el.querySelector('span').textContent=kfmt(Math.round(p.lk/9)+(sh.saved[v]?1:0));if(sh.saved[v])toast('S',tr('Saved to your profile','Enregistré dans votre profil'),'check');break}
 case 's-cmts':sh.sheet={t:'cmts',pid:v};paintSheet();break;
 case 's-cmtsend':{const i=$('s-cmt');const txt=i?.value.trim();if(!txt)break;const m=maskText(txt);(sh.cmts[v]=sh.cmts[v]||[]).push({h:m.out});if(m.hit){S.cflag=1;toast('S',tr('Phone numbers are hidden in comments to keep sales on SELLTIK.','Les numéros sont masqués dans les commentaires pour garder les ventes sur SELLTIK.'),'shield');log('A phone number was hidden in a public comment. The comment stays visible without it.','Un numéro a été masqué dans un commentaire public. Le commentaire reste visible sans le numéro.')}paintSheet();const b=document.querySelector(`.vid.on .rail [data-a="s-cmts"] span`);if(b)b.textContent=kfmt(PP(v).cm+sh.cmts[v].length);break}
 case 's-share':sh.sheet={t:'share',pid:v};paintSheet();break;
 case 's-shared':sh.sheet=null;paintSheet();toast('S',v==='link'?tr('Link copied. It opens on the SELLTIK website.','Lien copié. Il s\u2019ouvre sur le site SELLTIK.'):v==='dl'?tr('Saved to your gallery with the SELLTIK watermark','Enregistrée avec le filigrane SELLTIK'):tr(`Shared to ${v}. Friends without the app can buy on the website.`,`Partagé sur ${v}. Vos amis sans l\u2019appli peuvent acheter sur le site.`),'check');break;
 case 's-close':sh.sheet=null;paintSheet();break;
 case 's-prod':{e.stopPropagation();S.tour.prod=1;pushS('prod',v);break}
 case 's-quick':{e.stopPropagation();const p=PP(v);if(p.sz.length){S.tour.prod=1;pushS('prod',v);toast('S',tr('Choose a size first','Choisissez d\u2019abord une taille'),'tag');break}addToCart(v,'quick');el.classList.add('ok');el.innerHTML=IC.check;flyToBag(el,p);setTimeout(()=>{el.classList.remove('ok');el.innerHTML=IC.bag},1400);break}
 case 's-sz':sh.sz=v;paintS();break;
 case 's-col':sh.col=+v;paintS();break;
 case 's-qty1':sh.qty=Math.max(1,Math.min(9,sh.qty+(+el.dataset.d)));$('pq').textContent=sh.qty;break;
 case 's-add':{const p=PP(v);if(p.sz.length&&!sh.sz){toast('S',tr('Choose a size','Choisissez une taille'),'tag');break}addToCart(v);toast('S',`${tr('Added to your bag','Ajouté au panier')} · ${N(p.n)}`,'bag');paintS();break}
 case 's-buy':{const p=PP(v);if(p.sz.length&&!sh.sz){toast('S',tr('Choose a size','Choisissez une taille'),'tag');break}addToCart(v);sh.stack.push({s:'checkout'});sh.anim=true;paintS();break}
 case 's-chat':{if(!v)break;sh.chats[v]=sh.chats[v]||[];pushS('chat',v);break}
 case 's-q':{const pid=sh.stack.at(-1).v,lab={q1:['Is it available in M?','Disponible en M ?'],q2:['Can you send me your number?','Tu peux m\u2019envoyer ton numéro ?'],q3:['Delivery to ACI 2000 today?','Livraison à ACI 2000 aujourd\u2019hui ?']}[v];sh.chats[pid].push({w:'me',h:esc(N(lab))});paintS();chatReply(pid,v);break}
 case 's-send':{const i=$('s-msg'),txt=i?.value.trim();if(!txt)break;const pid=sh.stack.at(-1).v,m=maskText(txt);sh.chats[pid].push({w:'me',h:m.out});if(m.hit){sh.chats[pid].push({w:'sys',h:esc(tr('Your number was hidden. Keep the conversation on SELLTIK to stay protected.','Votre numéro a été masqué. Restez sur SELLTIK pour être protégé.'))});S.tour.chat=1;log('A shopper tried to share a phone number in chat. It was hidden before sending.','Un client a essayé de partager un numéro. Il a été masqué avant l\u2019envoi.')}paintS();chatReply(pid,'x');break}
 case 's-cq':{const c=sh.cart[+v];c.q+=+el.dataset.d;if(c.q<=0)sh.cart.splice(+v,1);paintS();break}
 case 's-coupon':sh.coupon=!sh.coupon;paintS();break;
 case 's-addr':sh.addr=+v;paintS();break;
 case 's-pay':sh.pay=v;paintS();break;
 case 's-place':if(sh.pay==='cod')placeOrder();else{sh.sheet={t:'pay',stage:0};paintSheet()}break;
 case 's-paid':sh.sheet={t:'pay',stage:1};paintSheet();setTimeout(placeOrder,1400);break;
 case 's-order':{sh.stack=[...sh.stack.filter(x=>x.s!=='done'&&x.s!=='order'),{s:'order',v}];sh.anim=true;const n=sh.notifs.find(x=>x.oid===v);paintS();break}
 case 's-rate':{const o=S.orders.find(x=>x.id===v);o.rated=1;toast('S',tr('Thanks! Your review shows as a verified purchase.','Merci ! Votre avis s\u2019affiche comme achat vérifié.'),'star');log(`${ST(o.s).n} received a 5-star review on <span class="k">${o.id}</span>, marked as a verified purchase.`,`${ST(o.s).n} a reçu un avis 5 étoiles sur <span class="k">${o.id}</span>, marqué achat vérifié.`);paintS();break}
 case 's-ret':sh.ret={id:v,why:null};sh.sheet={t:'ret'};paintSheet();break;
 case 's-why':sh.ret.why=v;paintSheet();break;
 case 's-retsend':{const o=S.orders.find(x=>x.id===sh.ret.id);o.ret=sh.ret.why;S.cases.unshift({id:o.id,why:o.ret,done:null});sh.sheet=null;
  log(`Return requested on <span class="k">${o.id}</span> (${retWhy(o.ret)}), with a photo. The store has 48 hours to answer before it is approved automatically.`,`Retour demandé sur <span class="k">${o.id}</span> (${retWhy(o.ret)}), avec photo. La boutique a 48 heures pour répondre avant approbation automatique.`);
  if(o.s==='awa'){toast('M',`${tr('Return requested','Retour demandé')} · ${o.id}`,'undo');mob('M','Return request in the merchant app','Demande de retour dans l\u2019app marchand')}R();break}
 case 's-itab':sh.itab=v;paintS();break;
 case 's-lang2':S.lang=S.lang==='fr'?'en':'fr';paintPage();R();break;
 case 's-heart':hearts(4);break;
 case 's-lsend':{const i=$('s-lmsg'),txt=i?.value.trim();if(!txt)break;lpush({n:sh.name||tr('You','Vous'),t:txt.replace(PHONE_RE,'•• •• •• ••')});i.value='';break}
 case 's-gifts':sh.sheet={t:'gifts'};paintSheet();break;
 case 's-gsel':sh.giftSel=v;paintSheet();break;
 case 's-coinsheet':sh.sheet={t:'coins'};paintSheet();break;
 case 's-buycoins':{sh.coins+=+v;S.ad.gifts+=+el.dataset.f;log(`A shopper bought ${nf(+v)} SELLTIK coins for ${fc(+el.dataset.f)} with Orange Money.`,`Un client a acheté ${nf(+v)} pièces SELLTIK pour ${fc(+el.dataset.f)} avec Orange Money.`);sh.sheet=S.live&&sh.stack.some(x=>x.s==='live')?{t:'gifts'}:null;paintSheet();toast('S',`+${nf(+v)} ${tr('coins','pièces')}`,'coin');if(sh.tab==='me'&&!sh.stack.length)paintS();break}
 case 's-sendgift':{const g=GIFTS[sh.giftSel];if(sh.coins<g.c){sh.sheet={t:'coins'};paintSheet();toast('S',tr('Not enough coins','Pas assez de pièces'),'coin');break}
  sh.coins-=g.c;const share=Math.round(g.c*S.cfg.gift/100);me.gifts++;me.giftVal+=share;me.bal+=share;me.ledger.unshift({l:['Gift earnings: '+N(g.n).toLowerCase(),'Gains cadeau : '+N(g.n).toLowerCase()],a:share,ref:'LIVE',tm:clock()});S.tour.gift=1;sh.sheet=null;paintSheet();
  lpush({n:sh.name||tr('You','Vous'),t:`${tr('sent','a envoyé')} ${N(g.n).toLowerCase()}`,g:1});giftFX(sh.giftSel);
  log(`A ${N(g.n).toLowerCase()} (${g.c} coins) was sent in Nova Style\u2019s live. ${S.cfg.gift}% of its value (${fc(share)}) goes to the store\u2019s wallet.`,`Un cadeau ${N(g.n).toLowerCase()} (${g.c} pièces) a été envoyé dans le live d\u2019Nova Style. ${S.cfg.gift} % de sa valeur (${fc(share)}) vont au portefeuille de la boutique.`);paintM();break}
 /* merchant */
 case 'm-tab':me.tab=v;me.stack=[];me.sheet=null;paintM();break;
 case 'm-create':me.sheet='create';paintM();break;
 case 'm-close':me.sheet=null;paintM();break;
 case 'm-push':me.sheet=null;me.stack=[v];me.anim=true;if(v==='post')me.post={clip:null,pid:me.post.pid||'p1',cap:'',stage:0,pct:0};paintM();break;
 case 'm-pop':me.stack.pop();paintM();break;
 case 'm-otab':me.otab=v;paintM();break;
 case 'm-rsheet':me.sheet='recharge';paintM();break;
 case 'm-recharge':{const amt=+v;me.bal+=amt;me.low=false;ad.bals+=amt;me.sheet=null;me.ledger.unshift({l:['Recharge, Orange Money','Recharge, Orange Money'],a:amt,ref:'OM',tm:clock()});toast('M',`+${fc(amt)} ${tr('added to your balance','ajoutés à votre solde')}`,'wallet');log(`Nova Style recharged ${fc(amt)} by Orange Money. Pay-on-delivery orders can be accepted again.`,`Nova Style a rechargé ${fc(amt)} par Orange Money. Les commandes à la livraison peuvent de nouveau être acceptées.`);paintM();break}
 case 'm-acc':{const o=S.orders.find(x=>x.id===v),com=Math.round(o.sub*rate());if(o.pay==='cod'&&me.bal-me.res<com){me.low=true;toast('M',tr('Balance too low. Recharge to accept.','Solde insuffisant. Rechargez pour accepter.'),'alert');paintM();break}
  setSt(o,'acc');S.tour.acc=1;if(o.pay==='cod'){me.res+=com;me.ledger.unshift({l:['Commission reserved','Commission réservée'],a:0,txt:fc(com),ref:o.id,tm:clock()});log(`<span class="k">${o.id}</span> accepted by Nova Style. ${fc(com)} commission reserved on the prepaid balance until delivery is confirmed.`,`<span class="k">${o.id}</span> acceptée par Nova Style. ${fc(com)} de commission réservés sur le solde prépayé jusqu\u2019à la livraison.`)}
  else log(`<span class="k">${o.id}</span> accepted by Nova Style. The online payment stays held by SELLTIK until delivery is confirmed.`,`<span class="k">${o.id}</span> acceptée par Nova Style. Le paiement en ligne reste gardé par SELLTIK jusqu\u2019à la livraison.`);
  R();mob('S','Order update in the shopper app','Mise à jour dans l\u2019app acheteur');break}
 case 'm-dec':{const o=S.orders.find(x=>x.id===v);setSt(o,'dec');if(o.pay!=='cod'){o.refunded=true;ad.held-=o.amt}notify(`${ST(o.s).n} could not take order ${o.id}. ${o.pay!=='cod'?'You have been refunded in full.':''}`,`${ST(o.s).n} n\u2019a pas pu prendre la commande ${o.id}. ${o.pay!=='cod'?'Vous avez été remboursé en totalité.':''}`,'undo',o.id);log(`<span class="k">${o.id}</span> declined by the store. ${o.pay==='cod'?'Nothing was charged.':'The shopper is refunded in full from the held payment.'}`,`<span class="k">${o.id}</span> refusée par la boutique. ${o.pay==='cod'?'Rien n\u2019a été facturé.':'Le client est remboursé en totalité depuis le paiement gardé.'}`);R();break}
 case 'm-prep':{const o=S.orders.find(x=>x.id===v);setSt(o,'prep');R();break}
 case 'm-out':{const o=S.orders.find(x=>x.id===v);setSt(o,'out');me.codeFor=o.id;me.codeIn='';log(`<span class="k">${o.id}</span> is out for delivery. It completes only when the shopper\u2019s 4-digit code is entered.`,`<span class="k">${o.id}</span> est en livraison. Elle se termine seulement avec le code à 4 chiffres du client.`);R();break}
 case 'm-key':{const oid=el.dataset.o,o=S.orders.find(x=>x.id===oid);if(me.codeFor!==oid){me.codeFor=oid;me.codeIn=''}me.bad=false;
  if(v==='⌫')me.codeIn=me.codeIn.slice(0,-1);else if(v!=='✓'&&me.codeIn.length<4)me.codeIn+=v;
  if(v!=='⌫'&&me.codeIn.length===4){if(me.codeIn===o.code){setSt(o,'del');S.tour.del=1;me.codeIn='';settle(o);toast('M',tr('Delivered. Commission settled.','Livrée. Commission réglée.'),'check');R();mob('S','Delivered: see the shopper app','Livrée : voir l\u2019app acheteur');break}else{me.bad=true;me.codeIn='';log(`Wrong delivery code entered on <span class="k">${o.id}</span>. Repeated attempts alert the SELLTIK team.`,`Mauvais code de livraison saisi sur <span class="k">${o.id}</span>. Les essais répétés alertent l\u2019équipe SELLTIK.`)}}
  paintM();break}
 case 'm-retok':case 'm-retno':{const o=S.orders.find(x=>x.id===v);o.retAns=a==='m-retok'?'ok':'no';log(`Nova Style ${o.retAns==='ok'?'accepted':'refused'} the return on <span class="k">${o.id}</span>. ${o.retAns==='ok'?'SELLTIK can now refund the shopper.':'The case goes to the SELLTIK team.'}`,`Nova Style a ${o.retAns==='ok'?'accepté':'refusé'} le retour sur <span class="k">${o.id}</span>. ${o.retAns==='ok'?'SELLTIK peut rembourser le client.':'Le dossier passe à l\u2019équipe SELLTIK.'}`);R('M','A');break}
 case 'm-art':me.add.art=v;me.add.v=+el.dataset.x;keepForm();paintM();break;
 case 'm-sz':keepForm();me.add.sz=me.add.sz.includes(v)?me.add.sz.filter(x=>x!==v):[...me.add.sz,v];paintM();break;
 case 'm-publish':{keepForm();const f=me.add,price=parseInt(String(f.price).replace(/\D/g,''))||9500,stock=parseInt(String(f.stock).replace(/\D/g,''))||10,name=f.name.trim()||tr('Wax wrap skirt','Jupe portefeuille en wax');const base=P0.find(p=>p.art===f.art);
  const np={...JSON.parse(JSON.stringify(base)),id:'n'+Date.now(),s:'awa',n:[name,name],p:price,old:null,v:[f.v,...base.v.filter(x=>x!==f.v)],sz:f.sz.length?f.sz:[],st:stock,lk:0,cm:0,sh:0,rt:5,rv:0,nw:1,cap:[name+', new this week','Nouveau : '+name]};S.P.push(np);me.post.pid=np.id;me.add={art:'dress',v:1,name:'',price:'',stock:'',cat:'fashion',sz:['M','L']};me.stack=[];me.tab='cat';
  toast('M',tr('Product published. Now post a video of it.','Produit publié. Publiez maintenant une vidéo.'),'check');log(`Nova Style published a new product: ${esc(name)} at ${fc(price)}, ${stock} in stock. It now appears in the store and in search.`,`Nova Style a publié un nouveau produit : ${esc(name)} à ${fc(price)}, ${stock} en stock. Il apparaît dans la boutique et la recherche.`);R();break}
 case 'm-clip':keepPost();me.post.clip=+v;paintM();break;
 case 'm-tagp':keepPost();me.post.pid=v;paintM();break;
 case 'm-upload':{keepPost();const po=me.post;po.stage=1;po.pct=0;paintM();const step=()=>{po.pct=Math.min(100,po.pct+5);paintM();if(po.pct<100)setTimeout(step,po.pct<25?90:po.pct<60?140:110);else{const p=PP(po.pid);S.feed.unshift({k:'n'+Date.now(),pid:po.pid,v:p.v[po.clip]??p.v[0],views:0,nw:1,cap:po.cap});S.tour.post=1;if(S.sh.tab==='home'&&!S.sh.stack.length){S.sh.vid=0;paintS()}
  notify(`Nova Style posted a new video: ${N(p.n)}.`,`Nova Style a publié une nouvelle vidéo : ${N(p.n)}.`,'play');log(`Nova Style posted a video tagged with ${esc(N(p.n))}. Compressed from 1080p to 480p and 240p for 3G, checked, and placed at the top of followers\u2019 feeds.`,`Nova Style a publié une vidéo associée à ${esc(N(p.n))}. Compressée de 1080p à 480p et 240p pour la 3G, vérifiée et placée en tête du fil des abonnés.`)}};setTimeout(step,200);break}
 case 'm-postdone':me.stack=[];me.post.stage=0;paintM();mob('S','Your video is first in the shopper feed','Votre vidéo est en tête du fil acheteur');break;
 case 'm-pin':me.pin=v;paintM();break;
 case 'm-golive':{S.live=true;S.viewers=240;S.lchat=[];me.liveStart=clock();me.gifts=0;me.giftVal=0;me.liveOrders=0;me.likes=0;S.tour.post=1;notify('Nova Style is live now: new wax collection.','Nova Style est en live : nouvelle collection wax.','live');log(`Nova Style went live with ${esc(N(PP(me.pin).n))} pinned. ${nf(ST('awa').f)} followers notified.`,`Nova Style est en live avec ${esc(N(PP(me.pin).n))} épinglé. ${nf(ST('awa').f)} abonnés notifiés.`);R();mob('S','Open LIVE in the shopper app','Ouvrez LIVE dans l\u2019app acheteur');break}
 case 'm-endlive':case 'a-endlive':{S.live=false;log(`Nova Style\u2019s live ended${a==='a-endlive'?' by the SELLTIK team':''}: ${me.gifts} gifts, ${me.liveOrders} orders.`,`Live d\u2019Nova Style terminé${a==='a-endlive'?' par l\u2019équipe SELLTIK':''} : ${me.gifts} cadeaux, ${me.liveOrders} commandes.`);me.stack=me.stack.filter(x=>x!=='live');sh.stack=sh.stack.filter(x=>x.s!=='live');R();break}
 /* admin */
 case 'a-tab':ad.tab=v;ad.modal=null;ad.drawer=null;S.tour.admin=1;paintA();break;
 case 'a-doc':ad.modal=v;paintA();break;
 case 'a-mclose':if(e.target===el||el.tagName==='BUTTON'){ad.modal=null;paintA()}break;
 case 'a-app':case 'a-rej':{const ap=S.apps.find(x=>x.id===v);ap.st=a==='a-app'?'ok':'no';ad.modal=null;if(ap.st==='ok')ad.mer++;log(`${ap.n} ${ap.st==='ok'?'approved: the store can now publish products and videos':ap.reg?'asked for a pharmacy licence before approval':'rejected, with the reason sent to the applicant'}.`,`${ap.n} ${ap.st==='ok'?'approuvé : la boutique peut publier produits et vidéos':ap.reg?'doit fournir une licence de pharmacie avant approbation':'rejeté, avec le motif envoyé au demandeur'}.`);paintA();break}
 case 'a-ord':ad.drawer=v;paintA();break;
 case 'a-dclose':ad.drawer=null;paintA();break;
 case 'a-of':ad.of=v;paintA();break;
 case 'a-refund':case 'a-side':{const c=S.cases.find(x=>x.id===v),o=S.orders.find(x=>x.id===v),com=Math.round(o.sub*rate()),fault=['dmg','wrong'].includes(c.why);
  if(a==='a-refund'){c.done='ref';o.refunded=true;o.caseDone='ref';
   if(o.pay==='cod'){const deb=o.amt-(fault?0:com);me.bal-=deb;me.ledger.unshift({l:['Refund to shopper','Remboursement client'],a:-deb,ref:o.id,tm:clock()});ad.bals-=deb}
   else{ad.held-=o.amt;const share=o.amt-o.fee+(o.disc||0)-com;if(o.s==='awa'){me.due=Math.max(0,me.due-share);me.ledger.unshift({l:['Payout cancelled: refund','Versement annulé : remboursement'],a:-share,ref:o.id,tm:clock()})}}
   if(!fault)ad.com-=com;notify(`Refund approved: ${fc(o.amt)} sent to your mobile money for ${o.id}.`,`Remboursement approuvé : ${fc(o.amt)} envoyés sur votre mobile money pour ${o.id}.`,'undo',o.id);
   log(`Refund approved on <span class="k">${o.id}</span>: ${fc(o.amt)} sent to the shopper by mobile money ${o.pay==='cod'?'from the store\u2019s balance':'from the payment SELLTIK was still holding'}. ${fault?'Store at fault: commission kept.':'Commission returned to the store.'}`,`Remboursement approuvé sur <span class="k">${o.id}</span> : ${fc(o.amt)} envoyés au client par mobile money ${o.pay==='cod'?'depuis le solde de la boutique':'depuis le paiement encore gardé par SELLTIK'}. ${fault?'Faute de la boutique : commission gardée.':'Commission rendue à la boutique.'}`)}
  else{c.done='side';o.caseDone='side';notify(`Your return on ${o.id} was reviewed. The reason was sent by message.`,`Votre retour sur ${o.id} a été examiné. Le motif vous a été envoyé.`,'undo',o.id);log(`Case <span class="k">${o.id}</span> closed in the store\u2019s favour. The shopper receives the reason.`,`Dossier <span class="k">${o.id}</span> clos en faveur de la boutique. Le client reçoit le motif.`)}
  R();break}
 case 'a-payout':{ad.paidOut=1;const paid=me.due;if(paid){me.ledger.unshift({l:['Payout sent to Orange Money','Versement envoyé sur Orange Money'],a:0,txt:fc(paid),ref:'18:00',tm:clock()});me.due=0}log(`Daily payout sent: one transfer per merchant, only for orders past the ${S.cfg.ret}-hour return window.${paid?` Nova Style received ${fc(paid)}.`:''}`,`Versement quotidien envoyé : un virement par marchand, uniquement pour les commandes après le délai de retour de ${S.cfg.ret} heures.${paid?` Nova Style a reçu ${fc(paid)}.`:''}`);R('M','A');break}
 case 'a-flag':{if(v==='f1')S.flag1=el.dataset.d;else if(v==='f0')S.flag0=el.dataset.d;else S.flags.find(f=>f.id===v).st=el.dataset.d;paintA();break}
 }
});
function keepForm(){const f=S.me.add,n=$('m-n'),p=$('m-p'),s=$('m-s');if(n)f.name=n.value;if(p)f.price=p.value;if(s)f.stock=s.value}
function keepPost(){const c=$('m-cap');if(c)S.me.post.cap=c.value}
document.addEventListener('input',e=>{
 if(e.target.id==='s-q'){S.sh.search=e.target.value;const pos=e.target.selectionStart;paintS();const i=$('s-q');if(i){i.focus();i.setSelectionRange(pos,pos)}}
 if(e.target.id==='a-q'){S.ad.q=e.target.value;const pos=e.target.selectionStart;paintA();const i=$('a-q');if(i){i.focus();i.setSelectionRange(pos,pos)}}
 const k=e.target.dataset.set;if(k){S.cfg[k]=+e.target.value;const u={com:'%',ret:' h',refuse:'',gift:'%'}[k];$('v-'+k).textContent=S.cfg[k]+u;clearTimeout(window._st);window._st=setTimeout(()=>{const lab={com:['Commission','Commission'],ret:['Return window','Délai de retour'],refuse:['Refusal limit','Limite de refus'],gift:['Merchant share of gifts','Part marchand des cadeaux']}[k];log(`Setting changed by Staff 1: ${lab[0]} is now ${S.cfg[k]}${u}. Both apps updated instantly.`,`Réglage modifié par Employé 1 : ${lab[1]} passe à ${S.cfg[k]}${u}. Les deux applis sont mises à jour.`);R('S','M')},500)}
});
document.addEventListener('keydown',e=>{if(e.key!=='Enter')return;const id=e.target.id;
 if(id==='s-msg')document.querySelector('[data-a="s-send"]')?.click();if(id==='s-cmt')document.querySelector('[data-a="s-cmtsend"]')?.click();if(id==='s-lmsg')document.querySelector('[data-a="s-lsend"]')?.click();
 if(e.target.closest('.notif[data-a]'))e.target.click()});
document.addEventListener('mousemove',e=>{const w=e.target.closest('#chartw');if(!w)return;const r=w.getBoundingClientRect(),h=S.ad.hours,i=Math.max(0,Math.min(h.length-1,Math.round((e.clientX-r.left)/r.width*(h.length-1))));const tip=$('atip'),dot=$('adot');if(!tip)return;const mx=Math.max(...h)*1.2,x=i/(h.length-1)*r.width,y=(1-h[i]/mx)*(r.height*170/192);tip.style.display='block';tip.style.left=x+'px';tip.style.top=y+'px';tip.textContent=`${8+i}h · ${h[i]} ${tr('orders','commandes')}`;dot.setAttribute('cx',i*(600/(h.length-1)));dot.setAttribute('cy',170-h[i]/mx*170)});
window.addEventListener('resize',()=>{const f=$('feed');if(f)f.scrollTop=S.sh.vid*f.clientHeight});

setTimeout(()=>{if(S.sh.auth==='welcome'){/* splash finished */}},1600);
