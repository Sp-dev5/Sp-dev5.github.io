(function(){
var B=document.body;

// Animations switch. Starts off for visitors who ask for reduced motion.
var still=matchMedia("(prefers-reduced-motion: reduce)").matches;
var mbtn=document.getElementById("motion");
var st=[];
function setMotion(){B.classList.toggle("still",still);mbtn.textContent="Animations: "+(still?"off":"on");mbtn.setAttribute("aria-pressed",String(!still))}
mbtn.addEventListener("click",function(){still=!still;setMotion();if(!still)st.forEach(function(s,i){s.v=(i%2?-1:1)*.04})});
setMotion();

// Swinging signs: a spring per sign.
var els=[].slice.call(document.querySelectorAll("#signs .sign"));
st=els.map(function(){return{a:0,v:0}});
var drag=null;
els.forEach(function(el,i){
  el.addEventListener("pointerdown",function(e){drag={i:i,x:e.clientX,last:e.clientX,moved:0};el.setPointerCapture(e.pointerId)});
  el.addEventListener("pointermove",function(e){
    if(!drag||drag.i!==i){if(!still&&e.pointerType==="mouse")st[i].v+=e.movementX*.002;return}
    var dx=e.clientX-drag.last;drag.last=e.clientX;drag.moved+=Math.abs(dx);
    st[i].a=Math.max(-1.1,Math.min(1.1,(e.clientX-drag.x)*.012));st[i].v=dx*.01;
  });
  el.addEventListener("pointerup",function(){if(drag&&drag.moved>6)el.dataset.dragged="1";drag=null});
  el.addEventListener("click",function(e){if(el.dataset.dragged){e.preventDefault();delete el.dataset.dragged}});
});
function tick(){
  st.forEach(function(s,i){
    var held=drag&&drag.i===i;
    if(!held){s.v+=-s.a*.045;s.v*=.965;s.a+=s.v}
    if(still&&!held){s.a=0;s.v=0}
    els[i].style.rotate=(s.a*57.3).toFixed(2)+"deg";
  });
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);
if(!still)setTimeout(function(){st.forEach(function(s,i){s.v=(i%2?-1:1)*.03})},1300);

// Numbered steps inside a project.
[].slice.call(document.querySelectorAll(".box")).forEach(function(box){
  var tabs=[].slice.call(box.querySelectorAll(".tab")),panels=[].slice.call(box.querySelectorAll(".panel"));
  tabs.forEach(function(t,k){t.addEventListener("click",function(){
    tabs.forEach(function(b,i){b.setAttribute("aria-selected",String(i===k))});
    panels.forEach(function(p,i){p.hidden=i!==k});
  })});
});

// The road and the car.
var J=document.getElementById("journey"),svg=document.getElementById("road");
var path,len=0,car,trails=[];
var CAR='<defs><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2f15b" stop-opacity=".45"/><stop offset="1" stop-color="#e2f15b" stop-opacity="0"/></linearGradient></defs>'+
 '<g id="car"><path d="M-8 18 L-30 86 L30 86 L8 18Z" fill="url(#beam)"/>'+
 '<path d="M-9 -19 Q-12 -19 -12 -15 L-12 11 Q-12 20 -5 21 L5 21 Q12 20 12 11 L12 -15 Q12 -19 9 -19Z" fill="#15171b" stroke="#e2f15b" stroke-width="1.6"/>'+
 '<path d="M-8.5 4 L8.5 4 L6.5 11 L-6.5 11Z" fill="#2c313a"/><rect x="-7" y="-15" width="14" height="4" rx="1.5" fill="#2c313a"/><rect x="-8" y="-8" width="16" height="10" rx="2" fill="#1d2026"/>'+
 '<rect x="-10" y="18" width="5" height="2.4" rx="1" fill="#e2f15b"/><rect x="5" y="18" width="5" height="2.4" rx="1" fill="#e2f15b"/>'+
 '<rect x="-10.5" y="-20" width="5" height="2.2" rx="1" fill="#ff3b3b"/><rect x="5.5" y="-20" width="5" height="2.2" rx="1" fill="#ff3b3b"/></g>';
function drawRoad(){
  var W=J.clientWidth,H=J.clientHeight,phone=W<760;
  var pts=[[phone?22:W/2,0]];
  [].slice.call(J.querySelectorAll("[data-stop]")).forEach(function(s){
    pts.push([phone?22:(s.classList.contains("r")?W*.28:W*.72),s.offsetTop+s.offsetHeight/2]);
  });
  pts.push([phone?22:W/2,H]);
  var d="M"+pts[0][0]+","+pts[0][1];
  for(var i=1;i<pts.length;i++){var x0=pts[i-1][0],y0=pts[i-1][1],x1=pts[i][0],y1=pts[i][1],m=(y1-y0)/2;d+=" C"+x0+","+(y0+m)+" "+x1+","+(y1-m)+" "+x1+","+y1}
  var w=phone?18:34;
  svg.innerHTML='<path d="'+d+'" fill="none" stroke="#1b1d22" stroke-width="'+w+'" stroke-linecap="round"/>'+
   '<path d="'+d+'" fill="none" stroke="#e2f15b" stroke-width="2.5" stroke-dasharray="14 12" opacity=".6"/>'+
   '<path class="trail" d="'+d+'" fill="none" stroke="rgba(226,241,91,.45)" stroke-width="'+(w*.9)+'" stroke-linecap="round"/>'+
   '<path class="trail" d="'+d+'" fill="none" stroke="#e2f15b" stroke-width="3" stroke-linecap="round"/>'+CAR;
  path=svg.querySelector("path");len=path.getTotalLength();car=svg.querySelector("#car");trails=[].slice.call(svg.querySelectorAll(".trail"));move();
}
function move(){
  if(!path)return;
  var r=J.getBoundingClientRect(),vh=innerHeight;
  var p=Math.max(0,Math.min(1,(vh*.6-r.top)/r.height));
  var L=p*len,a=path.getPointAtLength(L),b=path.getPointAtLength(Math.min(len,L+2));
  var ang=Math.atan2(b.y-a.y,b.x-a.x)*57.3-90;
  car.setAttribute("transform","translate("+a.x+","+a.y+") rotate("+ang+")");
  trails.forEach(function(t){t.setAttribute("stroke-dasharray",Math.max(0,L-14)+" "+len)});
}
new ResizeObserver(drawRoad).observe(J);
addEventListener("scroll",function(){requestAnimationFrame(move)},{passive:true});
})();
