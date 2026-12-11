(function(){var k="cst-lang",h=document.documentElement,s=null;try{s=localStorage.getItem(k)}catch(e){}
var l=s||((navigator.language||"").toLowerCase().indexOf("vi")===0?"vi":"en");
function set(x){h.lang=x;document.querySelectorAll(".lang button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.set===x)});try{localStorage.setItem(k,x)}catch(e){}}
document.addEventListener("click",function(e){var b=e.target.closest("[data-set]");if(b)set(b.dataset.set)});
set(l)})();
