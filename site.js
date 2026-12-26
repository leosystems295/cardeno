/* Kopf beim Scrollen, nach oben, Vorauswahl im Formular */
(function(){"use strict";
var k=document.querySelector(".kopf"),h=document.querySelector(".hoch"),t=false;
function s(){t=false;k.classList.toggle("zu",scrollY>90);h.classList.toggle("an",scrollY>600)}
addEventListener("scroll",function(){if(!t){t=true;requestAnimationFrame(s)}},{passive:true});s();
h.addEventListener("click",function(){scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})});
/* Pfeil: hinunterscrollen, ohne die Adresse zu ändern */
var pf=document.querySelector(".runter");if(pf)pf.addEventListener("click",function(e){e.preventDefault();document.getElementById("weiter").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})});
/* Auswahl aus dem Link übernehmen, z. B. leistung-anfragen.html?stufe=Stage 1 */
new URLSearchParams(location.search).forEach(function(v,n){if(!/^(art|stufe|anliegen)$/.test(n))return;document.querySelectorAll("form[data-request] select").forEach(function(s){if(s.name===n)Array.from(s.options).forEach(function(o){if(o.text===v){o.selected=true;o.defaultSelected=true}})})});
})();
