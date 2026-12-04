/**
 * Teialoom site kit: the two small scripts the trade blocks use, inlined once per page and
 * only on a live page that shows the block (never in preview builds, where the page must
 * stay still for editing). No framework; both are safe to run twice.
 *
 * FORM_SCRIPT  the quote form's inline messages. The browser's own checks (required,
 *              type="email") still decide; this shows each problem under its field
 *              (aria-invalid, aria-describedby) instead of a bubble, moves focus to the
 *              first one, and drops a post whose honeypot was filled.
 * SLIDER_SCRIPT  turns a before/after pair (side by side without JavaScript) into one
 *              photo with a range control (keyboard and touch).
 */
export const FORM_SCRIPT = `(function(){if(window.__teiaForms)return;window.__teiaForms=1;
var msg=function(el){var id=el.getAttribute&&el.getAttribute("data-teia-error");return id?document.getElementById(id):null;};
document.addEventListener("invalid",function(e){var el=e.target,f=el.form;if(!f||!f.hasAttribute("data-teia-form"))return;e.preventDefault();el.setAttribute("aria-invalid","true");var m=msg(el);if(m){m.textContent=el.validationMessage;m.hidden=false;}if(!f.__teiaFocus){f.__teiaFocus=1;el.focus();setTimeout(function(){f.__teiaFocus=0;},0);}},true);
document.addEventListener("input",function(e){var el=e.target;if(!el.getAttribute||el.getAttribute("aria-invalid")!=="true"||!el.checkValidity())return;el.removeAttribute("aria-invalid");var m=msg(el);if(m){m.textContent="";m.hidden=true;}});
document.addEventListener("submit",function(e){var f=e.target;if(!f.hasAttribute||!f.hasAttribute("data-teia-form"))return;var hp=f.querySelector("[data-teia-hp]");if(hp&&hp.value)e.preventDefault();});
})();`;

export const SLIDER_SCRIPT = `(function(){if(window.__teiaBa)return;window.__teiaBa=1;
var init=function(){var all=document.querySelectorAll("[data-teia-ba]");for(var i=0;i<all.length;i++)(function(p){if(p.__teiaBa)return;p.__teiaBa=1;var r=p.querySelector(".xs-ba-range");if(!r)return;var set=function(){p.style.setProperty("--pos",r.value+"%");};p.classList.add("is-slider");r.hidden=false;r.addEventListener("input",set);set();})(all[i]);};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();`;
