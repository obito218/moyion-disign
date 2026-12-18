const {chromium}=require('playwright');
const CHECK='<svg class="m-checks__icon" aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 6.5 12 13 4.5"/></svg>';
const CSS=`.m-pp{display:flex;gap:14px;align-items:flex-start;margin:16px 0 4px;padding:16px 18px;background:#F4EFE5;border:1px solid #DCCFBA;border-radius:14px;color:#343C32;font-family:Montserrat,sans-serif}
.m-pp__ico{flex:0 0 40px;height:40px;border-radius:50%;background:#343C32;color:#F4EFE5;display:flex;align-items:center;justify-content:center}
.m-pp__eyebrow{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#6b7363;margin:0 0 2px}
.m-pp__title{font-family:'Playfair Display',serif;font-size:18px;line-height:1.25;margin:0 0 4px;font-weight:500}
.m-pp__text{font-size:13.5px;line-height:1.5;margin:0 0 6px}
.m-pp__link{font-size:13px;color:#343C32;text-decoration:underline;text-underline-offset:3px}
.m-checks__item a.m-pp-a{color:inherit;text-decoration:underline;text-underline-offset:3px}`;
const ICO='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/></svg>';
const CARD=`<div class="m-pp">${'<span class="m-pp__ico">'+ICO+'</span>'}<div><p class="m-pp__eyebrow">Offert avec votre commande</p><p class="m-pp__title">Votre plan de pose personnalisé</p><p class="m-pp__text">Après votre commande, envoyez-nous une photo de votre mur : vous recevez sous 24 h un plan adapté à vos dimensions, lé par lé.</p><a class="m-pp__link" href="/pages/guide-de-pose">Voir le guide de pose</a></div></div>`;
const LI=`<li class="m-checks__item">${CHECK}<span><a class="m-pp-a" href="/pages/guide-de-pose">Plan de pose personnalisé offert</a></span></li>`;
const V=process.argv[2];
(async()=>{const b=await chromium.launch();
for (const [n,w,h] of [['mobile',390,844],['ordi',1440,900]]){
 const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:n=='mobile'?2:1});
 await p.goto('https://murelle.fr/products/eden',{waitUntil:'domcontentloaded',timeout:60000}).catch(e=>console.log('nav',e.message));
 await p.waitForTimeout(3500);
 await p.addStyleTag({content:CSS+'#shopify-pc__banner,.m-ck,[class*=consent],[id*=cookie]{display:none!important}'});
 const r=await p.evaluate(([V,LI,CARD])=>{
   const ul=document.querySelector('.m-checks');
   if(V.includes('A')) ul.insertAdjacentHTML('beforeend',LI);
   const buy=document.querySelector('[id^="BuyButtons-ProductForm"]')?.closest('.shopify-block, .buy-buttons-block, div[class*=buy-buttons]')||document.querySelector('[id^="BuyButtons-ProductForm"]');
   if(V.includes('B')) buy.insertAdjacentHTML('afterend',CARD);
   // fill dims so total shows
   return {buy:buy&&buy.className, ul:!!ul};
 },[V,LI,CARD]);
 console.log(n,JSON.stringify(r));
 await p.waitForTimeout(800);
 const g=await p.evaluate(()=>{const Y=e=>{const r=document.querySelector(e).getBoundingClientRect();return [r.top+scrollY,r.bottom+scrollY,r.left]};
   return {h1:Y('h1'),ck:Y('.m-checks'),vp:Y('variant-picker'),buy:Y('.buy-buttons-block'),mot:Y('murelle-motifs'),plan:document.querySelector('.m-pp')?Y('.m-pp'):null}});
 console.log(n,JSON.stringify(g));
 const x= n=='mobile'?0:Math.max(0,g.h1[2]-30); const wd= n=='mobile'?390:Math.min(640,1440-x);
 await p.screenshot({path:`${V}_${n}_haut.png`,fullPage:true,clip:{x,y:g.h1[0]-20,width:wd,height:g.ck[1]-g.h1[0]+40}});
 const end=(g.plan?g.plan[1]:g.buy[1])+30;
 await p.screenshot({path:`${V}_${n}_bouton.png`,fullPage:true,clip:{x,y:g.vp[1]-60,width:wd,height:end-g.vp[1]+60}});
 console.log(n,JSON.stringify(g));
}
await b.close();})();
