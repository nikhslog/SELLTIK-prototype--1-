/* SELLTIK prototype: guided demo that plays the whole story */
const D={on:false,paused:false,run:0,i:0};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const Q=s=>document.querySelector(s);
async function hold(ms){const id=D.run;let t=0;while(t<ms){if(D.run!==id||!D.on)throw new Error('stop');if(!D.paused)t+=100;await sleep(100)}}
async function clk(sel,after=250){const id=D.run;while(D.paused){await sleep(100);if(D.run!==id)throw new Error('stop')}const e=Q(sel);if(e)e.click();await hold(after)}
function feedTo(i){const f=$('feed');if(f)f.scrollTo({top:i*f.clientHeight,behavior:'smooth'})}
function focusP(p){document.querySelectorAll('.col').forEach(c=>c.classList.remove('focus'));
 if(p==='A'||p==='W'){S.rv=p;paintRV()}
 const col=$(p==='A'||p==='W'?'cA':'c'+p);col.classList.add('focus');
 const W=window.innerWidth;
 if(W<=900){S.view=p;tourPaint();scrollToApp()}
 else{const r=col.getBoundingClientRect();if(r.top<70||r.bottom>window.innerHeight)window.scrollTo({top:window.scrollY+r.top-80,behavior:'smooth'})}}
const STEPSD=[
 {p:'S',en:'Sarah opens SELLTIK on her iPhone and signs in with a code sent by SMS. No password to remember.',fr:'Sarah ouvre SELLTIK sur son iPhone et se connecte avec un code reçu par SMS. Aucun mot de passe.',run:async()=>{await clk('#S [data-a=s-auth][data-v=phone]',900);await clk('#S [data-a=s-auth][data-v=otp]',3000);await clk('#S [data-a=s-auth][data-v=done]',1400)}},
 {p:'S',en:'Her feed is short product videos from Malian stores, compressed to start in about a second, even on 3G.',fr:'Son fil, ce sont de courtes vidéos produits de boutiques maliennes, compressées pour démarrer en une seconde, même en 3G.',run:async()=>{await hold(1200);feedTo(1);await hold(2200);feedTo(2);await hold(2000);feedTo(0);await hold(1400)}},
 {p:'S',en:'She double-taps to like the wax dress, then opens it straight from the video.',fr:'Elle aime la robe wax d\u2019un double tap, puis l\u2019ouvre directement depuis la vidéo.',run:async()=>{const v=Q('#S .vid.on');if(v){const r=v.getBoundingClientRect();dbl({target:v,clientX:r.left+r.width*.45,clientY:r.top+r.height*.42})}await hold(1300);await clk('#S .vid.on .ptag',1100);await clk('#S [data-a=s-sz][data-v=M]',900)}},
 {p:'S',en:'She asks the store for its phone number. SELLTIK hides it automatically, so the sale stays on the platform and protected.',fr:'Elle demande le numéro de la boutique. SELLTIK le masque automatiquement : la vente reste sur la plateforme, et protégée.',run:async()=>{await clk('#S .buybar [data-a=s-chat]',800);await clk('#S [data-a=s-q][data-v=q2]',3600)}},
 {p:'S',en:'She pays with Orange Money. SELLTIK verifies the payment with Orange Money and holds it until she receives her order.',fr:'Elle paie avec Orange Money. SELLTIK vérifie le paiement auprès d\u2019Orange Money et le garde jusqu\u2019à la réception.',run:async()=>{await clk('#S-top [data-a=s-pop]',500);await clk('#S [data-a=s-buy]',1800);await clk('#S [data-a=s-place]',2000);await clk('#S [data-a=s-paid]',3000)}},
 {p:'M',en:'On Nova Style\u2019s Android phone, the order arrives instantly. She accepts it, prepares it and hands it to delivery.',fr:'Sur le téléphone Android d\u2019Nova Style, la commande arrive aussitôt. Elle l\u2019accepte, la prépare et la remet au livreur.',run:async()=>{await hold(1200);await clk('#M .mord [data-a=m-acc]',1300);await clk('#M .mord [data-a=m-prep]',1100);await clk('#M .mord [data-a=m-out]',900)}},
 {p:'S',en:'Sarah follows the delivery live on the map, with her 4-digit delivery code ready.',fr:'Sarah suit la livraison en direct sur la carte, avec son code de livraison à 4 chiffres.',run:async()=>{await clk('#S [data-a=s-order]',3200)}},
 {p:'M',en:'At hand-over, the code is entered. The order is complete and the commission is settled automatically.',fr:'À la remise, le code est saisi. La commande est terminée et la commission est réglée automatiquement.',run:async()=>{const o=S.orders.find(x=>x.s==='awa'&&x.st==='out');if(o)for(const d of o.code)await clk(`#M [data-a=m-key][data-v="${d}"]`,420);await hold(2200)}},
 {p:'A',en:'Every step is recorded in the SELLTIK admin, and every payment is checked against Orange Money and Moov each day.',fr:'Chaque étape est enregistrée dans l\u2019admin SELLTIK, et chaque paiement est vérifié auprès d\u2019Orange Money et Moov chaque jour.',run:async()=>{await clk('#A [data-a=a-tab][data-v=dash]',2600);await clk('#A [data-a=a-tab][data-v=pay]',2800)}},
 {p:'A',en:'Security, backups and ownership are built in: every account belongs to SELLTIK, with you as administrator.',fr:'Sécurité, sauvegardes et propriété sont intégrées : chaque compte appartient à SELLTIK, avec vous comme administrateur.',run:async()=>{await clk('#A [data-a=a-tab][data-v=sys]',1600);const b=Q('#A .abody');if(b){b.scrollTo({top:420,behavior:'smooth'});await hold(1800);b.scrollTo({top:900,behavior:'smooth'})}await hold(2200)}},
 {p:'M',en:'Nova Style goes live with the dress pinned on screen. Her followers are notified straight away.',fr:'Nova Style lance un live avec la robe épinglée à l\u2019écran. Ses abonnés sont prévenus tout de suite.',run:async()=>{S.me.stack=[];S.me.tab='home';paintM();await hold(500);await clk('#M [data-a=m-push][data-v=live]',1100);await clk('#M [data-a=m-golive]',1400)}},
 {p:'S',en:'Shoppers watch, buy without leaving the live, and send gifts. Part of every gift goes to the store.',fr:'Les clients regardent, achètent sans quitter le live et envoient des cadeaux. Une part de chaque cadeau revient à la boutique.',run:async()=>{S.sh.stack=[{s:'live'}];S.sh.anim=true;paintS();await hold(2600);await clk('#S [data-a=s-gifts]',700);await clk('#S [data-a=s-coinsheet]',700);await clk('#S [data-a=s-buycoins][data-v="1200"]',800);await clk('#S [data-a=s-gsel][data-v=lion]',500);await clk('#S [data-a=s-sendgift]',3400)}}
];
function capHTML(){const n=STEPSD.length,i=D.i,st=STEPSD[i];
 const lab={S:tr('Shopper app · iPhone','App acheteur · iPhone'),M:tr('Merchant app · Android','App marchand · Android'),A:tr('SELLTIK admin','Admin SELLTIK'),W:tr('SELLTIK website','Site SELLTIK')};
 if(D.end)return `<div class="cap2b"><div class="ct"><b class="cn">${tr('That\u2019s SELLTIK','Voilà SELLTIK')}</b><p>${tr('Now explore it yourself: every screen is clickable, in French and English.','À vous d\u2019explorer : chaque écran est cliquable, en français et en anglais.')}</p></div><div class="cb"><button class="btn sm soft" data-a="d-again">${IC.undo}${tr('Watch again','Revoir')}</button><button class="btn sm" data-a="d-exit">${tr('Explore','Explorer')}</button></div></div>`;
 return `<div class="cap2b"><div class="ct"><span class="cn">${i+1} / ${n} · ${lab[st.p]}</span><p>${tr(st.en,st.fr)}</p><div class="cprog"><i style="width:${(i+1)/n*100}%"></i></div></div><div class="cb"><button class="icb" data-a="d-pause" aria-label="${D.paused?tr('Resume','Reprendre'):tr('Pause','Pause')}">${D.paused?IC.play:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'}</button><button class="icb" data-a="d-exit" aria-label="${tr('Close','Fermer')}">${IC.x}</button></div>${D.paused?`<span class="cpz">${tr('Paused. You can click around, then resume.','En pause. Vous pouvez cliquer, puis reprendre.')}</span>`:''}</div>`}
function paintCap(){let c=$('dcap');if(!D.on&&!D.end){if(c)c.remove();return}if(!c){c=document.createElement('div');c.id='dcap';document.body.appendChild(c)}c.innerHTML=capHTML()}
async function playDemo(){D.run++;const id=D.run;D.on=true;D.paused=false;D.end=false;D.i=0;
 const l=S.lang;S=fresh();S.lang=l;S._splash=1;paintPage();R();paintCap();document.body.classList.add('demo');
 try{for(let i=0;i<STEPSD.length;i++){if(D.run!==id)return;D.i=i;paintCap();focusP(STEPSD[i].p);await hold(700);await STEPSD[i].run()}
  D.on=false;D.end=true;paintCap();document.querySelectorAll('.col').forEach(c=>c.classList.remove('focus'))}
 catch(e){/* stopped */}}
function stopDemo(){D.run++;D.on=false;D.end=false;D.paused=false;paintCap();document.body.classList.remove('demo');document.querySelectorAll('.col').forEach(c=>c.classList.remove('focus'))}
document.addEventListener('click',e=>{const el=e.target.closest('[data-a^="d-"]');if(!el)return;const a=el.dataset.a;
 if(a==='d-play'||a==='d-again')playDemo();else if(a==='d-exit')stopDemo();else if(a==='d-pause'){D.paused=!D.paused;paintCap()}});
/* a real click inside the screens pauses the demo */
document.addEventListener('pointerdown',e=>{if(!D.on||!e.isTrusted)return;if(e.target.closest('.stage')&&!D.paused){D.paused=true;paintCap()}},true);

paintPage();R();
