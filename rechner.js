/* Leistungsrechner auf «Leistung anfragen»: zuerst rechnen, dann das Formular */
(function(){"use strict";
var B=window.CARDENO_BRANDS||[],P=window.CARDENO_POWER||{},G=window.CARDENO_GENS||{},$=function(s){return document.querySelector(s)};
var box=$("#rechner"),teil2=$("#anfrage-teil");if(!box||!teil2||!B.length)return;
var q=new URLSearchParams(location.search).get("stufe")||"",fest=/^Stage [123]$/.test(q),st=fest?+q.slice(6):1,cur={};
var sB=$("#r-marke"),sM=$("#r-modell"),sG=$("#r-gen"),sE=$("#r-motor"),out=$("#r-ergebnis"),fS=$("#k-stufe"),w=$("#r-wahl"),h1=$("h1");
function esc(t){var d=document.createElement("i");d.textContent=t==null?"":t;return d.innerHTML}
function opt(l,f,erst){return '<option value="">'+erst+"</option>"+l.map(function(x,i){return '<option value="'+i+'">'+esc(f(x))+"</option>"}).join("")}
function slug(s){return window.CARDENO_SLUG?window.CARDENO_SLUG(s):s}
function gens(b,m){var k=b.id+"/"+m.id,d=P[k],n=G[k]||[],pl=!d?[]:Array.isArray(d)?[{id:"alle",name:"",motoren:d}]:d.generationen||[];
pl=pl.filter(function(g){return g.motoren&&g.motoren.length});
return pl.map(function(g){var id=g.id||slug(g.name),x=n.filter(function(y){return y.id===id})[0]||g;return{name:x.name||"",jahre:x.jahre||g.jahre||"",motoren:g.motoren}})}
function mn(e){return/\d\s*PS/.test(e.name)?e.name:e.name+", "+e.serie.ps+" PS"}
function zeig(s,an){s.closest(".field").hidden=!an}
function name(){var a=[cur.b.name];if(cur.m){a.push(cur.m.name);if(cur.g&&cur.g.name)a.push(cur.g.name);if(cur.e&&cur.e.name!==cur.m.name)a.push(cur.e.name)}return a.join(" ")}
function pc(a,b){return Math.round((b-a)/a*100)}
function balken(t,a,b,u){return '<div class="power__bar"><h4>'+t+'</h4><div class="pb"><span>Serie</span><i><b style="width:'+(a/b*100).toFixed(1)+'%"></b></i><em>'+a+" "+u+'</em></div><div class="pb pb--on"><span>Stage 1</span><i><b style="width:100%"></b></i><em>'+b+" "+u+"</em></div></div>"}
var WEITER='<div class="power__foot"><button class="btn" type="button" data-weiter>Weiter zur Anfrage</button></div>';
function mehr(){return st===1?"":'<p class="r-mehr"><strong>Stage '+st+":</strong> "+(st===2?"Hier kommen passende Teile dazu, zum Beispiel Abgasanlage, Ansaugung oder Ladeluftkühler.":"Hier kommen grössere Komponenten dazu, etwa Turbolader oder Einspritzanlage.")+" Wie viel mehr drin liegt, hängt von den Teilen ab. Den Wert für Ihr Fahrzeug nennen wir Ihnen im Angebot.</p>"}
function male(){
if(!cur.m){out.hidden=true;return}
if(cur.e){var s=cur.e.serie,t=cur.e.s1,m=[cur.e.art,cur.e.hubraum?cur.e.hubraum+" ccm":"",cur.e.jahre?"Baujahre "+cur.e.jahre:""].filter(Boolean).join(", ");
out.innerHTML='<p class="kicker">'+(st===1?"So viel liegt mit Stage 1 drin":"Schon mit Stage 1 möglich")+"</p><h3>"+esc(name())+"</h3>"+(m?'<p class="power__motor">'+esc(m)+"</p>":"")+
'<div class="r-gross"><strong>'+s.ps+'</strong><span aria-hidden="true"></span><strong class="neu">'+t.ps+"</strong><em>PS</em></div>"+
'<div class="power__stats"><div><strong>+'+(t.ps-s.ps)+" PS</strong><span>mehr Leistung</span></div><div><strong>+"+(t.nm-s.nm)+" Nm</strong><span>mehr Drehmoment</span></div><div><strong>+"+pc(s.ps,t.ps)+" %</strong><span>Leistung</span></div></div>"+
balken("Leistung",s.ps,t.ps,"PS")+balken("Drehmoment",s.nm,t.nm,"Nm")+mehr()+'<p class="power__note">Richtwerte, nicht verbindlich. Die genauen Werte hängen von Motor, Baujahr und Zustand ab.</p>'+WEITER;out.hidden=false;return}
if(!cur.gs.length){out.innerHTML='<p class="kicker">Typische Werte mit Stage 1</p><h3>'+esc(name())+'</h3><div class="power__typ">'+[["Turbo-Diesel","+18 bis +25 %","+20 bis +30 %"],["Turbo-Benziner","+15 bis +25 %","+15 bis +25 %"],["Saug-Benziner","+3 bis +7 %","+3 bis +6 %"]].map(function(r){return"<div><h4>"+r[0]+"</h4><p><strong>"+r[1]+"</strong><span>Leistung</span></p><p><strong>"+r[2]+"</strong><span>Drehmoment</span></p></div>"}).join("")+"</div>"+mehr()+'<p class="power__note">Für dieses Modell haben wir noch keine genauen Werte. Schicken Sie uns Ihre Angaben, wir rechnen es für Sie aus.</p>'+WEITER;out.hidden=false;return}
out.hidden=true}
function stufe(n,tipp){st=n;box.querySelectorAll("[data-st]").forEach(function(b){b.setAttribute("aria-pressed",String(+b.dataset.st===n))});if(tipp)fest=true;if(fest){fS.value="Stage "+n;h1.textContent="Stage "+n+" anfragen";var p=document.querySelector(".pfad [aria-current]");if(p)p.textContent=h1.textContent}male();if(!teil2.hidden)wahl()}
function motor(){cur.e=null;var l=cur.g?cur.g.motoren:[];sE.innerHTML=opt(l,function(e){return mn(e)},"Motor wählen");zeig(sE,l.length);if(l.length===1){sE.value="0";cur.e=l[0]}male()}
sB.innerHTML=opt(B,function(b){return b.name},"Marke wählen");
sB.addEventListener("change",function(){cur={b:B[sB.value],gs:[]};sM.innerHTML=opt(cur.b?cur.b.models:[],function(m){return m.name},cur.b?"Modell wählen":"Zuerst Marke wählen");sM.disabled=!cur.b;zeig(sG,false);zeig(sE,false);male()});
sM.addEventListener("change",function(){cur.m=cur.b.models[sM.value];cur.g=null;cur.e=null;cur.gs=cur.m?gens(cur.b,cur.m):[];sG.innerHTML=opt(cur.gs,function(g){return(g.name||cur.m.name)+(g.jahre?" ("+g.jahre+")":"")},"Generation wählen");zeig(sG,cur.gs.length>1);if(cur.gs.length===1)cur.g=cur.gs[0];motor()});
sG.addEventListener("change",function(){cur.g=cur.gs[sG.value]||null;motor()});
sE.addEventListener("change",function(){cur.e=cur.g.motoren[sE.value]||null;male();if(cur.e)out.scrollIntoView({behavior:"smooth",block:"nearest"})});
box.addEventListener("click",function(e){var b=e.target.closest("[data-st]");if(b)stufe(+b.dataset.st,true);if(e.target.closest("[data-weiter]"))weiter()});
function wahl(){if(!cur.m){w.hidden=true;return}var t=cur.e;w.innerHTML="<div><strong>"+esc(name())+"</strong><span>"+esc(fS.value==="Bitte beraten"?"Beratung":fS.value)+(t?". Serie "+t.serie.ps+" PS, mit Stage 1 rund "+t.s1.ps+" PS":"")+'</span></div><button type="button" class="text-link" data-zurueck>Ändern</button>';w.hidden=false}
function weiter(){if(cur.m){$("#k-marke").value=cur.b.name;$("#k-modell").value=cur.m.name+(cur.g&&cur.g.name?" "+cur.g.name:"");$("#k-motor").value=cur.e?mn(cur.e):""}
wahl();teil2.hidden=false;schritt(2);teil2.scrollIntoView({behavior:"smooth",block:"start"})}
function schritt(n){document.querySelectorAll(".schritte li").forEach(function(l,i){l.classList.toggle("an",i+1===n);if(i+1===n)l.setAttribute("aria-current","step");else l.removeAttribute("aria-current")})}
w.addEventListener("click",function(e){if(e.target.closest("[data-zurueck]")){schritt(1);box.scrollIntoView({behavior:"smooth",block:"start"})}});
fS.addEventListener("change",function(){if(/^Stage/.test(fS.value))stufe(+fS.value.slice(6),true);else{fest=false;wahl()}});
box.hidden=false;teil2.hidden=true;zeig(sG,false);zeig(sE,false);stufe(st,false);
})();
