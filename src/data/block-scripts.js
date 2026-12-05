/**
 * Teialoom site kit: the two small scripts the trade blocks use, inlined once per page and
 * only on a live page that shows the block (never in preview builds, where the page must
 * stay still for editing). No framework; both are safe to run twice.
 *
 * FORM_SCRIPT  the quote form's inline messages. The browser's own checks (required,
 *              type="email") still decide; this shows each problem under its field
 *              (aria-invalid, aria-describedby) instead of a bubble, moves focus to the
 *              first one, and drops a post whose honeypot was filled.
 * FORM_TIME_SCRIPT  added to FORM_SCRIPT only when the site has a FORM_ACTION: fills the
 *              hidden `_t` field with the milliseconds since the page loaded, so the
 *              CMS can refuse posts sent faster than a person could (lib/leads/rules.ts).
 * SLIDER_SCRIPT  turns a before/after pair (side by side without JavaScript) into one
 *              photo with a range control (keyboard and touch).
 */
export const FORM_SCRIPT = `(function(){if(window.__teiaForms)return;window.__teiaForms=1;
var msg=function(el){var id=el.getAttribute&&el.getAttribute("data-teia-error");return id?document.getElementById(id):null;};
document.addEventListener("invalid",function(e){var el=e.target,f=el.form;if(!f||!f.hasAttribute("data-teia-form"))return;e.preventDefault();el.setAttribute("aria-invalid","true");var m=msg(el);if(m){m.textContent=el.validationMessage;m.hidden=false;}if(!f.__teiaFocus){f.__teiaFocus=1;el.focus();setTimeout(function(){f.__teiaFocus=0;},0);}},true);
document.addEventListener("input",function(e){var el=e.target;if(!el.getAttribute||el.getAttribute("aria-invalid")!=="true"||!el.checkValidity())return;el.removeAttribute("aria-invalid");var m=msg(el);if(m){m.textContent="";m.hidden=true;}});
document.addEventListener("submit",function(e){var f=e.target;if(!f.hasAttribute||!f.hasAttribute("data-teia-form"))return;var hp=f.querySelector("[data-teia-hp]");if(hp&&hp.value)e.preventDefault();});
})();`;

export const FORM_TIME_SCRIPT = `(function(){if(window.__teiaFormT)return;window.__teiaFormT=1;var t0=Date.now();
document.addEventListener("submit",function(e){var f=e.target;if(!f.querySelector||!f.hasAttribute("data-teia-form"))return;var t=f.querySelector("[data-teia-t]");if(t)t.value=String(Date.now()-t0);},true);
})();`;

// EMBED_SCRIPT (F7 Incorporações): a map, video or booking calendar is a facade until the
// visitor clicks its button; only then the provider's iframe is made (from the src the site
// built, https: only), so nothing is loaded from the provider and no cookie is set before.
// Focus moves to the iframe. Without JavaScript the facade's link opens the provider's page.
export const EMBED_SCRIPT = `(function(){if(window.__teiaEmbed)return;window.__teiaEmbed=1;
document.addEventListener("click",function(e){var b=e.target&&e.target.closest?e.target.closest("[data-teia-embed-load]"):null;if(!b)return;var f=b.closest("[data-teia-embed]");if(!f)return;var src=f.getAttribute("data-teia-embed")||"";if(!/^https:\\/\\//.test(src))return;e.preventDefault();
var i=document.createElement("iframe");i.src=src;i.title=f.getAttribute("data-teia-embed-title")||"";i.className="xs-embed-iframe";i.setAttribute("allow","autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write; payment");i.setAttribute("allowfullscreen","");i.setAttribute("referrerpolicy","strict-origin-when-cross-origin");
f.textContent="";f.appendChild(i);f.classList.add("is-loaded");try{i.focus();}catch(x){}});
})();`;

export const SLIDER_SCRIPT =`(function(){if(window.__teiaBa)return;window.__teiaBa=1;
var init=function(){var all=document.querySelectorAll("[data-teia-ba]");for(var i=0;i<all.length;i++)(function(p){if(p.__teiaBa)return;p.__teiaBa=1;var r=p.querySelector(".xs-ba-range");if(!r)return;var set=function(){p.style.setProperty("--pos",r.value+"%");};p.classList.add("is-slider");r.hidden=false;r.addEventListener("input",set);set();})(all[i]);};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();`;

// F6 (Formulários): a required group of check boxes ("várias escolhas") has no browser
// check of its own. On submit, a group marked data-teia-group with nothing ticked stops the
// post, shows its message (data-teia-group-msg) under it and moves focus to its first box;
// ticking one clears it. Radio groups get the browser's own check (FORM_SCRIPT); their
// marks are cleared here too when one is chosen.
export const FORM_GROUP_SCRIPT = `(function(){if(window.__teiaGroups)return;window.__teiaGroups=1;
var clear=function(g,m){var b=g.querySelectorAll("input");for(var i=0;i<b.length;i++)b[i].removeAttribute("aria-invalid");if(m){m.textContent="";m.hidden=true;}};
document.addEventListener("submit",function(e){var f=e.target;if(!f.querySelectorAll||!f.hasAttribute("data-teia-form"))return;var gs=f.querySelectorAll("[data-teia-group]"),bad=null;for(var i=0;i<gs.length;i++){var g=gs[i],m=document.getElementById(g.getAttribute("data-teia-group"));if(g.querySelector("input:checked")){clear(g,m);continue;}var b=g.querySelectorAll("input");for(var k=0;k<b.length;k++)b[k].setAttribute("aria-invalid","true");if(m){m.textContent=g.getAttribute("data-teia-group-msg")||"";m.hidden=false;}if(!bad)bad=g;}if(bad){e.preventDefault();e.stopImmediatePropagation();var c=bad.querySelector("input");if(c)c.focus();}},true);
document.addEventListener("change",function(e){var g=e.target&&e.target.closest?e.target.closest(".xs-group"):null;if(!g||!g.querySelector("input:checked"))return;var id=g.getAttribute("data-teia-group")||(e.target.getAttribute&&e.target.getAttribute("data-teia-error"));clear(g,id?document.getElementById(id):null);});
})();`;
