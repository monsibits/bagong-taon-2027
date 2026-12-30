
/* Shared offline visual and audio effects for Media Noche 2027. */
(function(){
 "use strict";
 var mq=window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null;
 function reduced(){return !!(mq&&mq.matches);}
 var page=(location.pathname.split("/").pop()||"index.html").replace(/\.html$/,"");
 var layer,canvas,ctx,W=0,H=0,parts=[],raf=0,last=0;
 var getCtx=function(){return null;}, isMuted=function(){return true;};
 var colors=["#ffdf70","#f2c744","#fff7dc","#ff8fba","#8edcff","#b9a5ff"];
 var animations=new Map(), bannerTimer=null, audioNodes=new Set();
 var small=window.innerWidth<700;
 var MAX=small?180:520;

 function resize(){
   W=window.innerWidth;H=window.innerHeight;
   if(canvas){canvas.width=W;canvas.height=H;}
 }
 function init(){
   document.body.classList.add("fest-body","page-"+page);
   layer=document.createElement("div");layer.id="festLayer";layer.setAttribute("aria-hidden","true");
   canvas=document.createElement("canvas");layer.appendChild(canvas);document.body.appendChild(layer);
   ctx=canvas.getContext("2d");resize();
   window.addEventListener("resize",resize);

   var main=document.querySelector("body > main");
   if(main)enter(main,0);
   if(page==="index"){
     Array.prototype.forEach.call(document.querySelectorAll("main .card"),function(c,i){enter(c,i*55);});
   }
   var sections=document.querySelectorAll("body > main > section, body > section.screen");
   sections.forEach(function(s){
     var visible=shown(s);
     new MutationObserver(function(){
       var now=shown(s);
       if(now&&!visible&&s.id!=="cele")enter(s,0);
       visible=now;
     }).observe(s,{attributes:true,attributeFilter:["class","style","hidden"]});
   });
   document.addEventListener("click",function(e){
     var t=e.target.closest&&e.target.closest("[data-mode]");
     if(t&&page==="word-games")enter(document.querySelector("#app .card"),0);
   });
 }
 function shown(e){return !e.hidden&&!e.classList.contains("hidden")&&e.style.display!=="none";}
 function animate(el,frames,duration,delay){
   if(!el||typeof el==="string"){el=document.getElementById(el);}
   if(!el||reduced()||!el.animate)return;
   try{
     if(animations.has(el))animations.get(el).cancel();
     var a=el.animate(frames,{duration:duration||450,delay:delay||0,easing:"cubic-bezier(.2,.8,.3,1)",fill:delay?"backwards":"none"});
     animations.set(el,a);
     a.onfinish=function(){if(animations.get(el)===a)animations.delete(el);};
     a.oncancel=function(){if(animations.get(el)===a)animations.delete(el);};
   }catch(e){}
 }
 function enter(el,delay){
   if(typeof el==="string")el=document.getElementById(el);
   animate(el,[{opacity:.25,transform:"translateY(14px)"},{opacity:1,transform:"translateY(0)"}],380,delay||0);
 }
 function center(el){
   if(typeof el==="string")el=document.getElementById(el);
   if(el&&el.getBoundingClientRect){
     var b=el.getBoundingClientRect();
     if(b.width&&b.height)return{x:Math.max(0,Math.min(W,b.left+b.width/2)),y:Math.max(0,Math.min(H,b.top+b.height/2))};
   }
   return{x:W/2,y:H/2};
 }
 function add(p){if(parts.length<MAX)parts.push(p);}
 function burst(x,y,n,size){
   if(reduced()||!ctx)return;
   var scale=Math.max(.7,Math.min(1.5,W/1280));
   var base=colors[Math.floor(Math.random()*colors.length)];
   for(var i=0;i<n;i++){
     var a=Math.PI*2*i/n+(Math.random()-.5)*.12;
     var sp=(size||4)*(.65+Math.random()*.55)*scale;
     add({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:1,decay:.013+Math.random()*.009,
       c:i%4===0?"#ffffff":base,r:1.7+Math.random()*2.2,type:0});
   }
   run();
 }
 function confetti(n,origin){
   if(reduced()||!ctx)return;
   if(small)n=Math.ceil(n*.55);
   for(var i=0;i<n;i++){
     var p;
     if(origin==="sides"){
       var left=i%2===0;
       p={x:left?0:W,y:H*.88,vx:(left?1:-1)*(3+Math.random()*10)*(W/1280+.2),vy:-(10+Math.random()*13)*(H/720+.15)};
     }else{
       p={x:Math.random()*W,y:-20-Math.random()*H*.3,vx:(Math.random()-.5)*3,vy:2+Math.random()*4};
     }
     p.life=1;p.decay=.0035+Math.random()*.0035;p.c=colors[i%colors.length];
     p.r=5+Math.random()*6;p.type=1;p.rot=Math.random()*6;p.vr=(Math.random()-.5)*.2;
     add(p);
   }
   run();
 }
 function run(){if(!raf&&parts.length){last=performance.now();raf=requestAnimationFrame(frame);}}
 function frame(now){
   raf=0;
   if(!ctx)return;
   var dt=Math.min(2.5,Math.max(0,(now-last)/16.667));last=now;
   ctx.clearRect(0,0,W,H);
   if(reduced()){parts=[];return;}
   var write=0;
   for(var i=0;i<parts.length;i++){
     var p=parts[i];
     p.life-=p.decay*dt;
     p.x+=p.vx*dt;p.y+=p.vy*dt;
     if(p.type===1){
       p.vy+=.16*dt;
       if(p.vy>5.5)p.vy=5.5;
       p.vx*=Math.pow(.985,dt);
       p.rot+=p.vr*dt;
     }else{
       p.vy+=.055*dt;p.vx*=Math.pow(.965,dt);p.vy*=Math.pow(.965,dt);
     }
     if(p.life<=0||p.y>H+40)continue;
     parts[write++]=p;
     ctx.globalAlpha=Math.min(1,p.life*1.8);
     ctx.fillStyle=p.c;
     if(p.type===1){
       ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);
       ctx.fillRect(-p.r/2,-p.r/3,p.r,p.r*.55*(.35+Math.abs(Math.cos(p.rot*1.7))));
       ctx.restore();
     }else{
       ctx.fillRect(p.x-p.r/2,p.y-p.r/2,p.r*1.25,p.r*1.25);
     }
   }
   parts.length=write;ctx.globalAlpha=1;
   if(parts.length)raf=requestAnimationFrame(frame);
   else ctx.clearRect(0,0,W,H);
 }
 function clear(){
   parts=[];
   if(raf)cancelAnimationFrame(raf);raf=0;
   if(ctx)ctx.clearRect(0,0,W,H);
 }
 function temp(el,duration,frames){
   if(!layer)return;
   layer.appendChild(el);
   if(el.animate&&!reduced()){
     try{el.animate(frames,{duration:duration,easing:"ease-out",fill:"forwards"});}catch(e){}
   }else if(el.classList.contains("fest-edge")){el.remove();return;}
   setTimeout(function(){el.remove();},duration);
 }
 function banner(text,sub,kind){
   if(!layer)return;
   layer.querySelectorAll(".fest-banner").forEach(function(e){e.remove();});
   var b=document.createElement("div");b.className="fest-banner "+(kind||"");
   b.textContent=text;
   if(sub){var s=document.createElement("small");s.textContent=sub;b.appendChild(s);}
   temp(b,1250,[
     {opacity:0,transform:"translate(-50%,-44%) scale(.65)",offset:0},
     {opacity:1,transform:"translate(-50%,-50%) scale(1.06)",offset:.16},
     {opacity:1,transform:"translate(-50%,-50%) scale(1)",offset:.76},
     {opacity:0,transform:"translate(-50%,-53%) scale(1)",offset:1}
   ]);
 }
 function floatText(el,text){
   var c=center(el),d=document.createElement("div");
   d.className="fest-float";d.textContent=text;
   var half=Math.min(W/2,100);
   c.x=Math.max(half,Math.min(W-half,c.x));
   d.style.left=c.x+"px";d.style.top=Math.max(45,c.y-15)+"px";
   temp(d,950,[
     {opacity:0,transform:"translate(-50%,-30%) scale(.7)"},
     {opacity:1,transform:"translate(-50%,-70%) scale(1)",offset:.2},
     {opacity:0,transform:"translate(-50%,-160%) scale(1)"}
   ]);
 }
 function edge(kind){
   var e=document.createElement("div");e.className="fest-edge "+(kind||"");
   temp(e,650,[{opacity:0},{opacity:1,offset:.2},{opacity:0}]);
 }
 function bind(contextGetter,muteGetter){getCtx=contextGetter;isMuted=muteGetter;}
 function audioOK(){
   try{return !isMuted()&&getCtx();}catch(e){return null;}
 }
 function note(c,f,start,dur,type,vol,end){
   var t=c.currentTime+start,o=c.createOscillator(),g=c.createGain();
   o.type=type||"sine";o.frequency.setValueAtTime(f,t);
   if(end)o.frequency.exponentialRampToValueAtTime(end,t+dur);
   g.gain.setValueAtTime(.0001,t);
   g.gain.exponentialRampToValueAtTime(vol,t+.015);
   g.gain.exponentialRampToValueAtTime(.0001,t+dur);
   o.connect(g);g.connect(c.destination);
   audioNodes.add(o);
   o.onended=function(){audioNodes.delete(o);try{o.disconnect();g.disconnect();}catch(e){}};
   o.start(t);o.stop(t+dur+.04);
 }
 var noiseBuf=null,noiseCtx=null;
 function noise(c,start,dur,vol,freq){
   if(!noiseBuf||noiseCtx!==c){
     noiseCtx=c;noiseBuf=c.createBuffer(1,Math.floor(c.sampleRate*2),c.sampleRate);
     var d=noiseBuf.getChannelData(0);
     for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   }
   var t=c.currentTime+start,s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();
   s.buffer=noiseBuf;f.type="lowpass";f.frequency.value=freq||1800;
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.025);
   g.gain.exponentialRampToValueAtTime(.0001,t+dur);
   s.connect(f);f.connect(g);g.connect(c.destination);
   audioNodes.add(s);
   s.onended=function(){audioNodes.delete(s);try{s.disconnect();f.disconnect();g.disconnect();}catch(e){}};
   s.start(t);s.stop(t+Math.min(dur,2));
 }
 function sound(kind){
   var c=audioOK();if(!c)return;
   try{
     if(kind==="reveal"){
       noise(c,0,.22,.10,3000);
       [784,988,1175,1568].forEach(function(f,i){note(c,f,.05+i*.055,.4,"sine",.075);});
     }else if(kind==="score"){
       [659,784,988,1319].forEach(function(f,i){note(c,f,.08+i*.075,.55,"triangle",.10);});
       note(c,2093,.42,.65,"sine",.045);
     }else if(kind==="strike"||kind==="time"){
       note(c,180,0,.38,"sine",.19,55);
       noise(c,0,.3,.13,700);
     }else if(kind==="finale"){
       // Brass-like New Year fanfare followed by a warm final chord.
       var mel=[[392,0,.18],[523,.2,.18],[659,.4,.18],[784,.6,.55],
                [659,1.2,.18],[784,1.4,.18],[1047,1.6,.9],
                [988,2.6,.2],[1047,2.85,.2],[1319,3.1,1.3]];
       mel.forEach(function(n){
         note(c,n[0],n[1],n[2]+.12,"triangle",.16);
         note(c,n[0]/2,n[1],n[2]+.12,"sawtooth",.025);
       });
       [0,1.6,3.1].forEach(function(t,i){
         [130.81,261.63,329.63,392,523.25].forEach(function(f){note(c,f,t,i===2?1.8:1.1,"sine",.065);});
         noise(c,t,1.1,.24,650);
         for(var j=0;j<7;j++)noise(c,t+.35+j*.07+Math.random()*.04,.06,.055,6500);
       });
     }else if(kind==="firework"){
       noise(c,0,.8,.13,800);
       for(var k=0;k<4;k++)noise(c,.2+k*.09,.05,.04,6000);
     }
   }catch(e){}
 }
 function silence(){
   audioNodes.forEach(function(n){try{n.stop();}catch(e){}audioNodes.delete(n);});
 }
 function pulse(el){
   if(typeof el==="string")el=document.getElementById(el);
   animate(el,[{transform:"scale(1)"},{transform:"scale(1.18)",offset:.35},{transform:"scale(1)"}],500);
 }
 function safe(fn){return function(){try{return fn.apply(null,arguments);}catch(e){return undefined;}};}

 var api={
   reduced:reduced,bind:bind,
   reveal:safe(function(el,text,delay){
     if(typeof el==="string")el=document.getElementById(el);
     if(!delay){
       if(el)animate(el,[{opacity:.3,transform:"perspective(900px) rotateY(-65deg) scale(.94)"},{opacity:1,transform:"perspective(900px) rotateY(0) scale(1)"}],480);
       var c=center(el);burst(c.x,c.y,text?34:20,3.5);
       if(text)floatText(el,text);
     }else{
       if(el)animate(el,[{opacity:.3,transform:"perspective(900px) rotateY(-65deg)"},{opacity:1,transform:"perspective(900px) rotateY(0)"}],480,delay);
     }
     sound("reveal");
   }),
   flip:safe(function(tile,text,delay){
     if(!tile)return;
     var inner=tile.querySelector(".inner");
     animate(inner,[
       {transform:"rotateX(0deg)"},
       {transform:"rotateX(180deg)"}
     ],580,delay||0);
     // The face corners need perspective; parent .tile already provides it.
     if(!delay){
       var c=center(tile);burst(c.x,c.y,30,3.8);
       if(text)floatText(tile,text);
     }
   }),
   score:safe(function(el,text,sub,big){
     if(typeof el==="string")el=document.getElementById(el);
     pulse(el);
     var c=center(el);
     burst(c.x,c.y,big?65:25,big?5:3);
     if(big){
       confetti(65);
       burst(W*.2,H*.25,45,4.5);burst(W*.8,H*.25,45,4.5);
       banner(text||"🎉",sub||"");
       edge("gold");
     }else if(text)floatText(el,text);
     sound("score");
   }),
   strike:safe(function(el){
     if(typeof el==="string")el=document.getElementById(el);
     edge("");
     animate(el,[{transform:"translateX(0)"},{transform:"translateX(-9px)"},{transform:"translateX(8px)"},{transform:"translateX(-5px)"},{transform:"translateX(0)"}],380);
     sound("strike");
   }),
   timeup:safe(function(el){
     if(typeof el==="string")el=document.getElementById(el);
     edge("");
     animate(el,[{transform:"scale(1)"},{transform:"scale(.94)"},{transform:"scale(1.04)"},{transform:"scale(1)"}],600);
     banner("⏰ TIME'S UP!","Tapos na ang oras","timeup");
     sound("time");
   }),
   enter:safe(enter),sound:safe(sound),silence:silence,clear:clear,
   finale:safe(function(){
     confetti(150,"sides");
     burst(W*.5,H*.18,80,7);
     burst(W*.16,H*.3,70,6);
     burst(W*.84,H*.3,70,6);
     sound("finale");
   }),
   wave:safe(function(i){
     var positions=[[.12,.18],[.88,.2],[.28,.12],[.73,.13],[.08,.52],[.92,.5]];
     var p=positions[i%positions.length];
     burst(W*(p[0]+(Math.random()-.5)*.05),H*(p[1]+(Math.random()-.5)*.06),55,5.3);
     if(i%2===0)confetti(28);
     sound("firework");
   }),
   particles:function(){return parts.length;}
 };
 window.Fest=api;

 // Stop supplementary sounds immediately when the user mutes the page.
 setInterval(function(){if(audioNodes.size&&isMuted())silence();},150);
 document.addEventListener("click",function(){setTimeout(function(){if(audioNodes.size&&isMuted())silence();},0);});
 function motionChanged(){
   if(reduced()){
     clear();
     animations.forEach(function(a){try{a.cancel();}catch(e){}});
     animations.clear();
   }
 }
 if(mq){if(mq.addEventListener)mq.addEventListener("change",motionChanged);else if(mq.addListener)mq.addListener(motionChanged);}
 document.addEventListener("visibilitychange",function(){if(document.hidden)clear();});
 if(document.body)init();else document.addEventListener("DOMContentLoaded",init);
})();
