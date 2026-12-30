
(function(){
"use strict";
var D={
 count:{
  file:"bawal-magkasabay.html",icon:"🔢",name:"Bawal Magkasabay",
  desc:"Magbilang nang sabay-sabay na walang nagtutugmang boses",
  rules:[
   "Umupo o tumayo nang pabilog. Kahit sino ang pwedeng magsabi ng susunod na numero: 1, 2, 3… Walang fixed na turn.",
   "Pindutin ng host ang gintong button o Space kapag isang tao lang ang nagsabi.",
   "Kapag dalawa o higit pa ang nagsabay, pindutin ang Magkasabay! Uulit sa 1, o titigil muna sila kung Elimination ang mode.",
   "Panalo ang buong pamilya kapag naabot ang target!"
  ],
  tip:"Para sa maliliit: pwedeng gamitin ang 10 bilang target. Sa Elimination, manonood muna ang mga natanggal at muling sasali sa susunod na laro."
 },
 bring:{
  file:"bring-me.html",icon:"🙌",name:"Bring Me",
  desc:"Makinig nang mabuti at ituro o sabihin ang hinihingi",
  rules:[
   "Hatiin ang pamilya sa dalawang team. Basahin ng host ang Bring Me prompt at simulan ang timer.",
   "Ituro o sabihin ang isang bagay na tumutugma. Walang tatakbo, at pwedeng manatiling nakaupo ang lolo at lola.",
   "Ang unang team na may tamang sagot ay +1. Pindutin ang score ng team na iyon, tapos Next Round.",
   "Tapusin ang 8 rounds. Ang team na may pinakamataas na score ang panalo!"
  ],
  tip:"Hindi kailangang kumuha ng kahit ano. Pwede ring magpantomime ang bata o tumulong ang nakatatanda."
 },
 sino:{
  file:"sino-ako.html",icon:"🤔",name:"Sino Ako?",
  desc:"Yes o No questions para mahulaan ang nasa screen",
  rules:[
   "Ang manghuhula ay tatalikod sa projector. Pindutin ang Ipakita para makita ng iba ang sagot.",
   "Magtatanong siya ng Yes o No. Pwedeng magbigay ng ikot-ikot na clue ang pamilya, pero bawal sabihin ang sagot.",
   "Kapag nahirapan, buksan ang clues nang isa-isa. May 60 segundo bawat player.",
   "Pindutin ang Nahulaan! para sa +1. Tapos, salitan para makalaro ang lahat."
  ],
  tip:"Huwag ipakita ang screen sa manghuhula bago siya tumalikod. Itago muna ang sagot gamit ang Itago."
 },
 boom:{
  file:"boom.html",icon:"💥",name:"Boom! Multiples",
  desc:"Magbilang nang salitan at sumigaw ng BOOM!",
  rules:[
   "Salitan ang pagbilang nang pabilog: 1, 2, 3… hanggang 30.",
   "Sa Normal mode, sabihin ang BOOM! sa multiples ng 7: 7, 14, 21, 28.",
   "Easy para sa kids: multiples ng 5. Challenge: multiples ng 7 at anumang numerong may 7.",
   "Pindutin ang Next kung tama. Kapag may mali, +1 ang Mistakes at magpatuloy. Panalo ang lahat pagdating sa 30!"
  ],
  tip:"Buksan ang Hints kung maraming maliliit na bata. Pwedeng palitan ang BOOM ng masayang palakpak."
 },
 simon:{
  file:"simon-says.html",icon:"📣",name:"Simon Says",
  desc:"Sundin lang kapag Sabi ni Simon!",
  rules:[
   "Basahin ng host ang susunod na utos. Sundin lang ito kung nagsisimula sa \"Sabi ni Simon…\".",
   "Kung walang \"Sabi ni Simon\", huwag gagalaw! Pwedeng umupo o tumayo.",
   "Walang elimination: bawat round, pumili ng team na tama ang ginawa at bigyan ng +1. Pwedeng parehong makakuha.",
   "Tapusin ang 10 rounds at tingnan kung aling team ang may pinakamataas na score."
  ],
  tip:"Ligtas at banayad ang lahat ng galaw. Pwedeng manatiling nakaupo ang lahat kung mas komportable."
 }
};

var bring=[
 "isang bagay na kulay pula ❤️","isang bagay na bilog ⭕","isang bagay na isinusuot sa paa 👟",
 "isang bagay na kumikinang ✨","isang bagay na malambot 🧸","isang bagay na may numero 🔢",
 "isang bagay na kulay dilaw 💛","isang bagay na ginagamit sa pagkain 🍽️","isang bagay na may guhit o pattern",
 "isang bagay na gawa sa papel 📄","isang bagay na kulay berde 💚","isang taong naka-salamin 👓",
 "isang bagay na pwedeng gamitin para magpahangin 🌬️","isang bagay na kulay asul 💙",
 "isang bagay na may tunog 🔔","isang taong may kapareho mong kulay ng damit"
];
var sino=[
 ["🐶","Aso",["Ako ay alagang hayop.","Marunong akong tumahol.","Kadalasan, umuugoy ang buntot ko kapag masaya."]],
 ["🦋","Paruparo",["Ako ay insekto.","Dating uod ako.","Makukulay ang mga pakpak ko."]],
 ["👨‍🍳","Chef",["Ako ay may trabaho.","Madalas akong nasa kusina.","Nagluluto ako ng pagkain para sa ibang tao."]],
 ["🐘","Elepante",["Ako ay malaking hayop.","Malalaki ang tenga ko.","May mahaba akong ilong."]],
 ["🧑‍🏫","Teacher",["Ako ay may trabaho.","Nasa paaralan ako madalas.","Tinuturuan ko ang mga bata."]],
 ["🐠","Isda",["Ako ay hayop.","Sa tubig ako nakatira.","May palikpik ako at marunong lumangoy."]],
 ["🎅","Santa Claus",["Kilala ako sa Disyembre.","Pula at puti ang suot ko.","Nagdadala ako ng regalo sa mga bata."]],
 ["🐒","Unggoy",["Ako ay hayop.","Mahilig akong umakyat sa puno.","Madalas akong gumuhit… hindi, mahilig akong kumain ng saging."]],
 ["👩‍🚒","Bumbero",["Ako ay may trabaho.","May pula akong truck.","Pinapatay ko ang apoy."]],
 ["🐸","Palaka",["Ako ay hayop.","Mahilig akong tumalon.","Ang tunog ko ay kokak, kokak."]],
 ["🦸","Superhero",["Ako ay karakter sa kuwento.","Tinutulungan ko ang mga tao.","Madalas akong may cape."]],
 ["🐔","Manok",["Ako ay hayop sa bukid.","Nangangarap… hindi, nangingitlog ako.","Kuk-kuk-kuraaw ang gising ko."]],
 ["🧑‍🚀","Astronaut",["Ako ay may trabaho.","Sumasakay ako sa rocket.","Pumupunta ako sa kalawakan."]],
 ["🐢","Pagong",["Ako ay hayop.","Mabagal akong gumalaw.","May dala akong bahay sa likod ko."]],
 ["🎤","Mang-aawit",["Ako ay entertainer.","Gumagamit ako ng microphone.","Kanta ang ginagawa ko sa entablado."]],
 ["🐱","Pusa",["Ako ay alagang hayop.","Mahilig akong matulog.","Meow ang tunog ko."]],
 ["🦁","Leon",["Ako ay mabangis na hayop.","Kilala ako bilang hari ng gubat.","Malakas ang ungol ko."]],
 ["🧑‍⚕️","Doktor",["Ako ay may trabaho.","Nasa ospital o clinic ako.","Tinitingnan ko ang mga may sakit."]]
];
sino.forEach(function(x){
 if(x[1]==="Unggoy")x[2][2]="Mahilig akong kumain ng saging.";
 if(x[1]==="Manok")x[2][1]="Nangingitlog ako at may balahibo.";
});
var actions=[
 ["Itaas ang dalawang kamay","🙌"],["Pumalakpak nang tatlong beses","👏"],["Hawakan ang ulo","🙆"],
 ["Kumaway sa katabi","👋"],["Ngumiti nang malaki","😄"],["Hawakan ang ilong","👃"],
 ["Tumalon…",""],["Igalaw ang mga balikat","🕺"],["Magkunwaring elepante","🐘"],
 ["Hawakan ang mga tenga","👂"],["Mag-thumbs up","👍"],["Ipakita ang puso gamit ang mga kamay","🫶"],
 ["Kumurap-kurap","😉"],["Yakapin ang sarili","🤗"],["Ipakpak ang mga braso na parang ibon","🐦"],
 ["Itaas ang kanang kamay","✋"],["Sabihin ang Happy New Year!","🎆"],["Magkunwaring umuulan gamit ang mga daliri","🌧️"]
];
actions=actions.filter(function(a){return a[1]!=="";});

var api={D:D,bring:bring,sino:sino,actions:actions};
if(typeof module!=="undefined")module.exports=api;
var game=document.body&&document.body.getAttribute("data-game");
if(!game)return;
var def=D[game],$=function(id){return document.getElementById(id);};
var KEY="nyGroup2027-"+game;
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function fresh(prev){
 var s={started:false,done:false,count:0,target:game==="boom"?30:20,mistakes:0,mode:"restart",a:0,b:0,round:0,shown:false,clues:0,running:false,end:0,left:0,expired:false,last:0,msg:"",history:[],scored:false,hints:false};
 s.deck=shuffle(game==="bring"?bring.map(function(_,i){return i;}):game==="sino"?sino.map(function(_,i){return i;}):game==="simon"?actions.map(function(_,i){return i;}):[]);
 if(prev){s.target=prev.target;s.mode=prev.mode;s.hints=prev.hints;}
 if(game==="count"&&!prev)s.target=20;
 if(game==="boom"&&!prev){s.target=30;s.mode="7";}
 if(game==="bring")s.left=20;
 if(game==="sino")s.left=60;
 if(game==="simon")s.trueCommands=buildSimon();
 return s;
}
function buildSimon(){
 var a=[true,true,false];
 var list=[true,false];
 while(list.length<10)list.push(Math.random()<.62);
 return shuffle(list);
}
var S=fresh(),undo=[],muted=false,AC=null,master=null;
try{var saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&typeof saved.count==="number"){S=saved;if(S.running){S.running=false;S.left=Math.max(0,(S.end-Date.now())/1000);}if((game==="bring"||game==="sino")&&S.started&&S.left<=0&&!S.done&&S.shown)S.expired=true;}}catch(e){}
try{muted=localStorage.getItem("nyGroup2027-muted")==="1";}catch(e){}

function save(){try{var copy=JSON.parse(JSON.stringify(S));copy.history=[];localStorage.setItem(KEY,JSON.stringify(copy));}catch(e){}}
function audio(){
 if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{AC=new C();master=AC.createGain();master.gain.value=muted?0:1;master.connect(AC.destination);}catch(e){return null;}}
 if(AC.state==="suspended"){try{AC.resume();}catch(e){}}
 return AC;
}
function beep(kind){
 if(muted)return;var c=audio();if(!c)return;
 var notes=kind==="bad"?[180,140]:kind==="win"?[523,659,784,1047]:kind==="tick"?[880]:[660,880];
 notes.forEach(function(f,i){
  var o=c.createOscillator(),g=c.createGain(),t=c.currentTime+i*(kind==="win"?.12:.07);
  o.type=kind==="bad"?"sawtooth":"triangle";o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(kind==="bad"?.10:.16,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.2);
  o.connect(g);g.connect(master);o.start(t);o.stop(t+.22);
 });
}
if(window.Fest)Fest.bind(function(){return AC;},function(){return muted;});

function remaining(){return S.running?Math.max(0,(S.end-Date.now())/1000):S.left;}
function startTimer(){
 if(S.running||S.expired||S.done)return;
 if(S.left<=0)return;
 S.running=true;S.end=Date.now()+S.left*1000;
}
function pauseTimer(){if(S.running){S.left=remaining();S.running=false;}}
function setTime(n){S.running=false;S.left=n;S.expired=false;}
function remember(){
 var c=JSON.parse(JSON.stringify(S));
 if(c.running){c.left=remaining();c.running=false;}
 undo.push(c);if(undo.length>30)undo.shift();
}
function b(id,label,cls,disabled){return '<button type="button" class="btn '+(cls||"")+'" data-act="'+id+'" id="'+(id==="primary"?"primary":"act-"+id)+'"'+(disabled?" disabled":"")+'>'+label+'</button>';}
function opts(group,items,val){
 return '<div class="opts">'+items.map(function(x){return '<button type="button" class="opt'+(String(val)===String(x[0])?" on":"")+'" aria-pressed="'+(String(val)===String(x[0]))+'" data-act="'+group+'" data-val="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>';
}
function timerHTML(){return '<div class="timer'+(remaining()<=5&&S.started&&!S.expired?" low":"")+'" id="timer">⏱ '+Math.ceil(remaining()-0.0001)+'</div>';}
function teams(){
 return '<div class="teams"><div class="team"><span class="tn" data-team="A">Team Media Noche</span><b>'+S.a+'</b></div><div class="team"><span class="tn" data-team="B">Team Bagong Taon</span><b>'+S.b+'</b></div></div>';
}
function resultText(){
 if(S.a===S.b)return "Tabla ang dalawang team! 🎉";
 return (S.a>S.b?"Team Media Noche":"Team Bagong Taon")+" ang panalo! 🎉";
}
function boomAnswer(n){
 if(S.mode==="5")return n%5===0;
 if(S.mode==="7x")return n%7===0||String(n).indexOf("7")>=0;
 return n%7===0;
}
function progress(n,total){return '<div class="progress" aria-hidden="true"><i style="width:'+Math.min(100,n/total*100)+'%"></i></div>';}

function render(){
 var h="",settings="";
 if(game==="count"){
  settings='<div class="setting"><b>Target</b>'+opts("target",[[10,"10"],[20,"20"],[30,"30"]],S.target)+'</div>'+
   '<div class="setting"><b>Kapag nagsabay</b>'+opts("mode",[["restart","Ulit sa 1"],["elim","Elimination"]],S.mode)+'</div>';
  if(S.done){
   h='<div class="kicker">TARGET: '+S.target+'</div><div class="big">🎉 '+S.target+'</div><div class="sub">Abot na! Panalo ang buong pamilya!</div>'+progress(S.count,S.target);
  }else{
   h='<div class="kicker">'+(S.started?"SUSUNOD NA SASABIHIN":"HANDA NA? KAHIT SINO ANG MAAARING MAGSIMULA")+'</div>'+
    '<div class="big" id="big">'+S.count+'</div><div class="sub">'+(S.count===0?"Simula…":"Huling nasabi")+' · Susunod: <b>'+(S.count+1)+'</b></div>'+progress(S.count,S.target);
   // Show the next number prominently; players need to know what to say next.
   h=h.replace('<div class="big" id="big">'+S.count+'</div><div class="sub">'+(S.count===0?"Simula…":"Huling nasabi")+' · Susunod: <b>'+(S.count+1)+'</b></div>',
    '<div class="big" id="big">'+(S.count+1)+'</div><div class="sub">'+(S.count===0?"Simulan sa 1":"Huling nasabi: "+S.count)+' · Target: <b>'+S.target+'</b></div>');
  }
  h='<div class="stats"><span>🎯 Target: <b>'+S.target+'</b></span><span>'+(S.mode==="restart"?"🔄 Ulit sa 1":"🪑 Elimination")+'</span><span>💥 Nagsabay: <b>'+S.mistakes+'</b></span></div>'+h;
  h+='<div class="message">'+esc(S.msg||"Pakinggan ang isa't isa. Isa lang dapat ang magsalita!")+'</div>';
  h+='<div class="controls">'+(S.done?b("again","▶ Ulit","gold"):b("primary","✓ Nasabi ang "+(S.count+1)+" (Space)","gold")+b("collide","💥 Magkasabay! (X)","red"))+'</div>';
 }
 if(game==="boom"){
  settings='<div class="setting"><b>Level</b>'+opts("mode",[["5","Easy · 5"],["7","Normal · 7"],["7x","Challenge"]],S.mode)+'</div>'+
   '<div class="setting"><b>Target</b>'+opts("target",[[20,"20"],[30,"30"],[40,"40"]],S.target)+'</div>'+
   '<div class="setting">'+opts("hints",[[0,"Itago ang hints"],[1,"Ipakita ang hints"]],S.hints?1:0)+'</div>';
  var n=S.count+1;
  h='<div class="stats"><span>🎯 Target: <b>'+S.target+'</b></span><span>💥 '+(S.mode==="5"?"Multiples ng 5":S.mode==="7x"?"7 at may numerong 7":"Multiples ng 7")+'</span><span>❌ Mali: <b>'+S.mistakes+'</b></span></div>';
  if(S.done)h+='<div class="kicker">TAPOS NA!</div><div class="big">🎉 '+S.target+'</div><div class="sub">Panalo ang buong pamilya!</div>';
  else h+='<div class="kicker">SUSUNOD NA SASABIHIN</div><div class="big" id="big">'+n+'</div><div class="sub">'+(S.hints?(boomAnswer(n)?"<b>💥 BOOM!</b>":"Sabihin ang <b>"+n+"</b>"):"Numero o BOOM?")+'</div>';
  h+=progress(S.count,S.target);
  var hist=[];for(var k=Math.max(1,S.count-6);k<=Math.min(S.count,S.target);k++)hist.push('<span class="'+(boomAnswer(k)?"bh":"")+'">'+(boomAnswer(k)?"BOOM":k)+'</span>');
  h+='<div class="history">'+(hist.join("")||"<span>Magsimula sa 1</span>")+'</div>';
  h+='<div class="message">'+esc(S.msg||"Salitan sa pagbilang. Sundan ang direksyon ng bilog.")+'</div>';
  h+='<div class="controls">'+(S.done?b("again","▶ Ulit","gold"):b("primary","✓ Tama → Next (Space)","gold")+b("mistake","❌ May mali (X)","red"))+'</div>';
 }
 if(game==="bring"){
  var total=8;
  if(S.done)h=teams()+'<div class="kicker">TAPOS NA ANG 8 ROUNDS</div><div class="prompt">'+resultText()+'</div><div class="controls">'+b("again","▶ Ulit","gold")+'</div>';
  else{
   h='<div class="stats"><span>Round <b>'+(S.round+1)+' / '+total+'</b></span></div>'+teams()+
    '<div class="kicker">BRING ME…</div><div class="prompt" id="big">'+esc(bring[S.deck[S.round%S.deck.length]])+'</div>'+timerHTML()+
    '<div class="message">'+esc(S.msg||"Ituro o sabihin ang sagot. Walang tatakbo!")+'</div><div class="controls">'+
    b("primary",S.running?"⏸ Pause":S.expired?"⏱ Time's up":(S.left<20?"▶ Resume":"▶ Start (Space)"),"",S.expired||S.scored)+
    b("a","+1 Media Noche","gold",S.scored)+b("b","+1 Bagong Taon","gold",S.scored)+
    b("next",S.round===total-1?"🏁 Finish":"Next Round ▶",S.scored||S.expired?"gold":"")+'</div>';
  }
 }
 if(game==="sino"){
  var who=sino[S.deck[S.round%S.deck.length]];
  settings='<div class="setting"><b>Oras bawat player</b>'+opts("duration",[[30,"30s"],[60,"60s"],[90,"90s"]],S.duration||60)+'</div>';
  h='<div class="stats"><span>Player / Turn <b>'+(S.round+1)+'</b></span><span>✅ Nahulaan: <b>'+S.count+'</b></span><span>⏭ Nilaktawan: <b>'+S.mistakes+'</b></span></div>';
  if(!S.shown){
   h+='<div class="kicker">'+(S.finishedTurn?"TAPOS NA ANG TURN":"TUMALIKOD MUNA ANG MANGHUHULA")+'</div><div class="big">🙈</div><div class="sub">'+esc(S.msg||"Nakatalikod na ba siya? Ikaw ang host, ipakita mo na.")+'</div><div class="controls">'+b("primary","👀 Ipakita (Space)","gold")+'</div>';
  }else{
   h+='<div class="kicker">SINO AKO?</div><div class="who" id="big"><span>'+who[0]+'</span> '+esc(who[1])+'</div>'+timerHTML()+'<div class="clues">';
   for(var c=0;c<S.clues;c++)h+='<div>💡 '+esc(who[2][c])+'</div>';
   h+='</div><div class="message">'+esc(S.msg||"Magtanong ng Yes o No!")+'</div><div class="controls">'+
    b("primary",S.expired?"⏭ Susunod na player":"✅ Nahulaan! +1","gold")+
    (S.expired?"":b("pause",S.running?"⏸ Pause":"▶ Resume")+b("clue","💡 Clue "+Math.min(3,S.clues+1)+"/3","",S.clues>=3)+b("skip","⏭ Skip"))+
    b("hide","🙈 Itago")+'</div>';
  }
 }
 if(game==="simon"){
  var max=10;
  if(S.done)h=teams()+'<div class="kicker">TAPOS NA ANG 10 ROUNDS</div><div class="prompt">'+resultText()+'</div><div class="controls">'+b("again","▶ Ulit","gold")+'</div>';
  else{
   h=teams()+'<div class="stats"><span>Round <b>'+(S.round+1)+' / '+max+'</b></span></div>';
   var act=actions[S.deck[S.round%S.deck.length]];
   if(!S.shown){
    h+='<div class="big">📣</div><div class="sub">Makinig nang mabuti sa susunod na utos!</div><div class="message">Sundin lang kung may “Sabi ni Simon”.</div><div class="controls">'+b("primary","📣 Ibigay ang utos (Space)","gold")+'</div>';
   }else{
    var yes=S.trueCommands[S.round];
    h+='<div class="command '+(yes?"yes":"no")+'">'+(yes?"Sabi ni Simon…":"Handa…")+'</div>'+
      '<div class="emoji">'+act[1]+'</div><div class="prompt" id="big">'+esc(act[0])+'!</div>'+
      '<div class="message">'+(S.checked?(yes?"✅ Sabi ni Simon — dapat sumunod!":"🛑 Walang Sabi ni Simon — hindi dapat gumalaw!"):"Basahin nang malakas. Pagkatapos, tingnan kung sino ang tama.")+'</div>'+
      '<div class="controls">'+(S.checked?
       b("a","+1 Media Noche"+(S.ga?" ✓":""),"gold",S.ga)+b("b","+1 Bagong Taon"+(S.gb?" ✓":""),"gold",S.gb)+b("primary",S.round===max-1?"🏁 Finish":"Next Round ▶","")
       :b("primary","👀 Tingnan ang tamang sagot (Space)","gold"))+'</div>';
   }
  }
 }
 if(game==="count"){
  $("ruleMode").textContent=S.mode==="restart"?"Napiling mode: uulit sa 1 ang buong grupo.":"Napiling mode: ang mga nagsabay ay uupo at maghihintay sa susunod na laro.";
 } 
 $("stage").innerHTML=h;
 $("settings").innerHTML=settings;
 $("undoBtn").disabled=!undo.length;
 $("muteBtn").textContent=muted?"🔇 Muted":"🔊 Sound On";
 if(window.Fest&&arguments[0])Fest.enter("big");
}
function finish(){
 S.done=true;S.running=false;beep("win");
 if(window.Fest)Fest.score(null,"🎉","",false);
}
function nextRound(){
 S.round++;S.shown=false;S.scored=false;S.checked=false;S.ga=false;S.gb=false;S.clues=0;S.msg="";S.finishedTurn=false;
 if(game==="bring"){if(S.round>=8){finish();return;}setTime(20);}
 if(game==="simon"&&S.round>=10)finish();
 if(game==="sino")setTime(S.duration||60);
}
function reset(keep){
 S=fresh(keep?S:null);save();render();
}
function act(a,val){
 audio();
 if(a==="undo"){if(undo.length){S=undo.pop();save();render();}return;}
 if(a==="reset"){if(S.started&&!S.done&&!confirm("I-reset ang buong laro?"))return;reset(true);undo=[];render();return;}
 if(a==="target"||a==="mode"||a==="duration"){
   if(S.started&&!S.done&&!confirm("Palitan ang setting at simulan muli ang laro?"))return;
   var p=JSON.parse(JSON.stringify(S));
   if(a==="target")p.target=+val;
   if(a==="mode")p.mode=val;
   S=fresh(p);
   if(game==="sino"){S.duration=a==="duration"?+val:(p.duration||60);S.left=S.duration;}
   undo=[];save();render();return;
 }
 if(a==="hints"){S.hints=val==="1";save();render();return;}
 if(a==="again"){reset(true);undo=[];render();return;}
 if(S.done)return;
 remember();
 var changed=false,celebrate=false;

 if(game==="count"||game==="boom"){
   if(a==="primary"){
     S.started=true;var num=S.count+1;S.count++;S.msg="";
     if(game==="boom"&&boomAnswer(num))S.msg="💥 "+num+" = BOOM!";
     if(S.count>=S.target)finish();else beep("ok");
   }else if(a==="collide"&&game==="count"){
     S.started=true;S.mistakes++;beep("bad");
     if(S.mode==="restart"){S.count=0;S.msg="💥 Nagsabay! Umpisahan muli sa 1.";}
     else S.msg="💥 Nagsabay! Uupo muna ang mga nagsabay. Ituloy sa "+(S.count+1)+".";
     if(window.Fest)Fest.strike("stage");
   }else if(a==="mistake"&&game==="boom"){
     S.started=true;S.mistakes++;var wrong=S.count+1;S.count++;
     S.msg="❌ Ang "+wrong+" ay dapat "+(boomAnswer(wrong)?"BOOM!":wrong+".")+" Ituloy!";
     beep("bad");
     if(S.count>=S.target)finish();
   }
 }
 if(game==="bring"){
   if(a==="primary"){
     S.started=true;
     if(S.running)pauseTimer();else startTimer();
   }else if((a==="a"||a==="b")&&!S.scored){
     S.started=true;pauseTimer();S.scored=true;S[a]++;
     S.msg="✅ +1 para sa "+(a==="a"?"Team Media Noche":"Team Bagong Taon")+"!";beep("ok");celebrate=true;
   }else if(a==="next"){S.started=true;nextRound();changed=true;}
 }
 if(game==="sino"){
   if(a==="primary"&&!S.shown){
     if(!S.expired){S.started=true;S.shown=true;S.msg="";startTimer();beep("ok");changed=true;}
     else {nextRound();S.shown=true;startTimer();changed=true;}
   }else if(a==="primary"&&S.shown){
     if(!S.expired){S.count++;celebrate=true;beep("ok");nextRound();S.msg="🎉 Nahulaan! Tatalikod muna ang susunod na player.";S.finishedTurn=true;}
     else{S.mistakes++;nextRound();S.msg="Susunod na player, tumalikod muna.";}
     changed=true;
   }else if(a==="pause"){
     if(S.running)pauseTimer();else startTimer();
   }else if(a==="clue"){if(S.clues<3)S.clues++;}
   else if(a==="skip"){S.mistakes++;nextRound();S.msg="Nilaktawan. Tumalikod muna ang susunod na player.";S.finishedTurn=true;changed=true;}
   else if(a==="hide"){pauseTimer();S.shown=false;S.msg=S.expired?"⏰ Time's up! Pindutin ang Ipakita para sa susunod na player.":"Naka-pause at nakatago. Pindutin ang Ipakita para magpatuloy.";}
 }
 if(game==="simon"){
   if(a==="primary"){
     S.started=true;
     if(!S.shown){S.shown=true;changed=true;beep("ok");}
     else if(!S.checked){S.checked=true;}
     else{nextRound();changed=true;}
   }else if(S.checked&&a==="a"&&!S.ga){S.ga=true;S.a++;beep("ok");celebrate=true;}
   else if(S.checked&&a==="b"&&!S.gb){S.gb=true;S.b++;beep("ok");celebrate=true;}
 }
 save();render(changed);
 if(celebrate&&window.Fest)Fest.score(null,"+1","",false);
}
document.addEventListener("click",function(e){
 var t=e.target.closest&&e.target.closest("[data-act]");
 if(t&&!t.disabled)act(t.getAttribute("data-act"),t.getAttribute("data-val"));
});
document.addEventListener("keydown",function(e){
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 var t=e.target;if(t&&(t.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))return;
 if(e.code==="Space"){
   e.preventDefault();if(e.repeat)return;
   var p=$("primary");if(p&&!p.disabled)p.click();
 }else if(e.key==="x"||e.key==="X"){
   if(e.repeat)return;
   if(game==="count")act("collide");else if(game==="boom")act("mistake");
 }
});
var lastTick=-1;
setInterval(function(){
 if(!S.running)return;
 var r=remaining(),sec=Math.ceil(r);
 var el=$("timer");if(el){el.textContent="⏱ "+sec;el.classList.toggle("low",r<=5);}
 if(r<=0){
   S.running=false;S.left=0;S.expired=true;
   S.msg=game==="sino"?"⏰ Time's up! Pindutin ang Susunod na player.":"⏰ Time's up! Pwede pa ring bigyan ng point ang tamang sagot, o lumipat ng round.";
   save();render();if(window.Fest)Fest.timeup("stage");else beep("bad");
 }else if(sec!==lastTick){lastTick=sec;if(sec<=3)beep("tick");}
},200);
$("menuBtn").onclick=function(){
 pauseTimer();save();
 if(S.started&&!S.done&&!confirm("Babalik sa main menu? Naka-save ang progress ng laro.")){render();return;}
 location.href="./index.html";
};
$("muteBtn").onclick=function(){
 muted=!muted;try{localStorage.setItem("nyGroup2027-muted",muted?"1":"0");}catch(e){}
 if(muted){if(master)master.gain.value=0;if(window.Fest)Fest.silence();}
 else{audio();if(master)master.gain.value=1;}
 render();
};
$("fsBtn").onclick=function(){
 try{
  if(document.fullscreenElement)document.exitFullscreen();
  else if(document.documentElement.requestFullscreen){var p=document.documentElement.requestFullscreen();if(p&&p.catch)p.catch(function(){});}
 }catch(e){}
};
$("rulesBtn").onclick=function(){document.body.classList.toggle("showrules");};
window.addEventListener("pagehide",function(){pauseTimer();save();});
save();render();
if("serviceWorker" in navigator)window.addEventListener("load",function(){navigator.serviceWorker.register("./sw.js").catch(function(){});});
})();
