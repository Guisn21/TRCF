const OR='#FF350D', INK='#141414';
function mark({bg, trc, amp, fg2, skew=0, stripe=null, r=112, mw=400, mh=300}){
  return `<svg id="s" xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  ${bg?`<rect width="512" height="512" rx="${r}" fill="${bg}"/>`:''}
  <g id="logo"><g transform="skewX(${skew})"><g transform="scale(0.82 1)">
    <text id="t" x="0" y="0" font-family="Inter Display" font-weight="900" font-size="200" letter-spacing="4" fill="${trc}">TRC</text>
    <text id="f" x="0" y="0" font-family="Inter Display" font-weight="900" font-size="200" fill="${fg2}">F</text>
    <text id="a" x="0" y="0" font-family="Inter Display" font-weight="900" font-size="132" fill="${amp}" stroke="${bg||'#fff'}" stroke-width="9" paint-order="stroke">&amp;</text>
  </g></g>
  ${stripe?`<rect id="st" x="0" y="0" width="10" height="14" rx="7" fill="${stripe}"/>`:''}
  </g>
</svg>
<script>function layout(){
const t=document.getElementById('t'),f=document.getElementById('f'),a=document.getElementById('a');
const tb=t.getBBox(); const tw=t.getComputedTextLength();
a.setAttribute('x', tw+4); a.setAttribute('y', -56);
const aw=a.getComputedTextLength();
f.setAttribute('x', tw+4+aw*0.88);
const st=document.getElementById('st');
const g=document.getElementById('logo');
let bb=g.getBBox();
if(st){st.setAttribute('x',bb.x+0.06*bb.width);st.setAttribute('width',bb.width*0.88);st.setAttribute('y',bb.y+bb.height+22);bb=g.getBBox();}
const S=Math.min(${mw}/bb.width, ${mh}/bb.height);
g.setAttribute('transform','translate('+(256-(bb.x+bb.width/2)*S)+' '+(256-(bb.y+bb.height/2)*S)+') scale('+S+')');
}</script>`;
}
module.exports={mark,OR,INK};
