const {chromium}=require('playwright');const {mark,OR}=require('./logo.js');
const C={bg:'#1c1f24',trc:OR,amp:'#ffffff',fg2:'#ffffff',skew:-8,stripe:OR};
const out='/mnt/project-files/trcf-app/icons/';require('fs').mkdirSync(out,{recursive:true});
const J=[['icon-512.png',512,{}],['icon-192.png',192,{}],['icon-maskable-512.png',512,{r:0,mw:330,mh:250}],['apple-touch-icon.png',180,{r:0}]];
(async()=>{const b=await chromium.launch();
for(const [n,s,o] of J){const p=await b.newPage({viewport:{width:512,height:512},deviceScaleFactor:s/512});
 await p.setContent(`<html><body style="margin:0;background:transparent">${mark({...C,...o})}</body></html>`);
 await p.evaluate(async()=>{await document.fonts.ready; layout();});
 await p.screenshot({path:out+n,omitBackground:!!(o.r===undefined)});await p.close();}
await b.close();})();
