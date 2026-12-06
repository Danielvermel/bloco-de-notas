/**
 * Teialoom site kit: "Contagem decrescente" (gap check G7). A countdown to a day and time on
 * the business's clock (Europe/Lisbon; Europe/London for UK businesses), with the owner's
 * words before it ("Abrimos dentro de", "A promoção acaba em") and what happens when it
 * ends: hide (the notice or section goes away) or show other words ("Já abrimos!").
 *
 * Used in two places:
 *   - the announcement bar and the pop-up (avisos.json `barra.contagem`, `popup.contagem`,
 *     capability avisos version 3; components/Avisos.astro);
 *   - the "Contagem decrescente" section kind (`contagem`, blocks.js;
 *     components/blocks/Contagem.astro), for a campaign page's call to action.
 *
 * Without JavaScript the date shows as words ("24 de dezembro às 18:00"); the inline script
 * (COUNTDOWN_SCRIPT) swaps it for days, hours, minutes and seconds and updates them. The
 * numbers are hidden from screen readers: a polite live region says the time left only
 * when the minute changes. With prefers-reduced-motion the seconds are not shown and the
 * numbers change once a minute. Nothing is stored and nothing is sent.
 *
 * Plain JS (imports only ./events.js, plain too): the CMS imports this file (the Avisos
 * screen's preview, the validation and scripts/contagem-selftest.ts).
 *
 *   COUNTDOWN_AFTER             "esconder" | "texto"
 *   normalizeCountdown(c)       { ativo, data, hora, texto, aoAcabar, textoFim }, nothing unsafe
 *   countdownEnd(c, tz)         the instant it ends (epoch ms), or null without a valid day
 *   countdownLeft(ms)           { dias, horas, minutos, segundos } of a duration
 *   countdownDateLabel(c, lang, year)   "24 de dezembro às 18:00" (the year when not `year`)
 *   countdownSpoken(ms, lang, seconds)  "2 dias, 3 horas e 4 minutos"
 *   countdownProblems(c, where) problems with a countdown's day and time (short English lines)
 *   countdownWords(lang)        the unit words in the page's language
 *   COUNTDOWN_SCRIPT, COUNTDOWN_CSS
 */

import { HHMM, parseDay, zonedTime } from "./events.js";

export const COUNTDOWN_AFTER = ["esconder", "texto"];
export const COUNTDOWN_LIMITS = { texto: 80, textoFim: 160 };

const str = (v) => (typeof v === "string" ? v.trim() : "");
const pad = (n) => String(n).padStart(2, "0");

/** A countdown with every key filled in: off, no day, no time (midnight), hide when it ends. */
export const normalizeCountdown = (c) => {
  const o = c && typeof c === "object" && !Array.isArray(c) ? c : {};
  return {
    ativo: o.ativo === true,
    data: parseDay(o.data) ? str(o.data) : "",
    hora: HHMM.test(str(o.hora)) ? str(o.hora) : "",
    texto: str(o.texto),
    aoAcabar: COUNTDOWN_AFTER.includes(o.aoAcabar) ? o.aoAcabar : "esconder",
    textoFim: str(o.textoFim),
  };
};

/** When a countdown ends, in epoch ms: its day at its time (midnight without one), on `timeZone`'s clock. */
export const countdownEnd = (c, timeZone = "Europe/Lisbon") => {
  const day = parseDay(c && c.data);
  if (!day) return null;
  return zonedTime(day, HHMM.test(str(c.hora)) ? str(c.hora) : "00:00", timeZone);
};

/** Whether a countdown is on and has a day to count to. */
export const countdownOn = (c) => Boolean(c && c.ativo === true && parseDay(c.data));

/** A duration (ms, negative counts as 0) as whole days, hours, minutes and seconds. */
export const countdownLeft = (ms) => {
  const s = Math.max(0, Math.floor((Number(ms) || 0) / 1000));
  return { dias: Math.floor(s / 86400), horas: Math.floor((s % 86400) / 3600), minutos: Math.floor((s % 3600) / 60), segundos: s % 60 };
};

// The words around the numbers, in the languages the kit speaks (src/data/idiomas.js).
const WORDS = {
  pt: { dia: ["dia", "dias"], hora: ["hora", "horas"], minuto: ["minuto", "minutos"], segundo: ["segundo", "segundos"], short: ["dias", "horas", "min", "seg"], and: "e", at: "às",
    months: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"], date: (d, m, y) => `${d} de ${m}${y ? ` de ${y}` : ""}` },
  en: { dia: ["day", "days"], hora: ["hour", "hours"], minuto: ["minute", "minutes"], segundo: ["second", "seconds"], short: ["days", "hours", "min", "sec"], and: "and", at: "at",
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], date: (d, m, y) => `${d} ${m}${y ? ` ${y}` : ""}` },
  es: { dia: ["día", "días"], hora: ["hora", "horas"], minuto: ["minuto", "minutos"], segundo: ["segundo", "segundos"], short: ["días", "horas", "min", "seg"], and: "y", at: "a las",
    months: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"], date: (d, m, y) => `${d} de ${m}${y ? ` de ${y}` : ""}` },
  fr: { dia: ["jour", "jours"], hora: ["heure", "heures"], minuto: ["minute", "minutes"], segundo: ["seconde", "secondes"], short: ["jours", "heures", "min", "s"], and: "et", at: "à",
    months: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], date: (d, m, y) => `${d} ${m}${y ? ` ${y}` : ""}` },
};

/** The unit words in a language (Portuguese for anything unknown). */
export const countdownWords = (lang) => WORDS[lang] ?? WORDS.pt;

/** "24 de dezembro às 18:00"; "24 de dezembro de 2027" when the year is not `year`; "" without a day. */
export const countdownDateLabel = (c, lang = "pt", year) => {
  const day = parseDay(c && c.data);
  if (!day) return "";
  const w = countdownWords(lang);
  const date = w.date(day.d, w.months[day.m - 1], year && day.y === year ? "" : day.y);
  return HHMM.test(str(c.hora)) ? `${date} ${w.at} ${str(c.hora)}` : date;
};

/** The time left in words: "2 dias, 3 horas e 4 minutos" (zero parts left out; seconds only when asked or under a minute). */
export const countdownSpoken = (ms, lang = "pt", seconds = false) => {
  const w = countdownWords(lang);
  const t = countdownLeft(ms);
  const parts = [[t.dias, w.dia], [t.horas, w.hora], [t.minutos, w.minuto]];
  if (seconds || (!t.dias && !t.horas && !t.minutos)) parts.push([t.segundos, w.segundo]);
  const said = parts.filter(([n], i) => n > 0 || (i === parts.length - 1 && parts.every(([x]) => !x))).map(([n, u]) => `${n} ${n === 1 ? u[0] : u[1]}`);
  return said.length > 1 ? `${said.slice(0, -1).join(", ")} ${w.and} ${said[said.length - 1]}` : said[0];
};

/** Problems with a countdown's day and time, for blocks.js and the CMS (short English lines). */
export const countdownProblems = (c, where = "contagem") => {
  const out = [];
  if (!c || typeof c !== "object") return out;
  const data = str(c.data);
  if (data && !parseDay(data)) out.push(`${where}.data: must be a day (YYYY-MM-DD)`);
  const hora = str(c.hora);
  if (hora && !HHMM.test(hora)) out.push(`${where}.hora: write the time as 18:00`);
  if (c.aoAcabar !== undefined && !COUNTDOWN_AFTER.includes(c.aoAcabar)) out.push(`${where}.aoAcabar: one of ${COUNTDOWN_AFTER.join(", ")}`);
  return out;
};

/** The ISO instant for a <time datetime>: "2026-12-24T18:00:00.000Z". */
export const countdownDatetime = (end) => (Number.isFinite(end) ? new Date(end).toISOString() : "");

/** The attributes the script reads, as a JSON string for data-teia-palavras. */
export const countdownWordsAttr = (lang) => {
  const w = countdownWords(lang);
  return JSON.stringify([w.dia, w.hora, w.minuto, w.segundo, w.and]);
};

/**
 * The inline script, safe to include more than once: the first copy defines the ticker, and
 * every copy picks up the countdowns on the page that are not running yet (and once more
 * when the page has loaded, for countdowns further down than the copy). Markup:
 *
 *   <div class="teia-ct" data-teia-contagem data-fim="<epoch ms>" data-acabar="esconder|texto"
 *        data-alvo="<selector of what to hide>" data-teia-palavras='[…]' [data-previa]>
 *     <span class="teia-ct-rotulo">Abrimos dentro de</span>
 *     <time class="teia-ct-data" datetime="…">24 de dezembro às 18:00</time>   (no JS)
 *     <span class="teia-ct-num" hidden aria-hidden="true">
 *       <span class="teia-ct-n" data-u="d"><b>0</b><small data-um="dia" data-muitos="dias">dias</small></span> … h, m, s
 *     </span>
 *     <span class="teia-ct-sr" aria-live="polite"></span>
 *     <span class="teia-ct-fim" hidden>Já abrimos!</span>
 *   </div>
 *
 * When it ends: "esconder" hides the closest `data-alvo` (a bar, a pop-up, which closes, or a
 * section); "texto" hides the numbers and shows .teia-ct-fim. In a preview build
 * (data-previa) nothing is hidden: the numbers stop at zero.
 */
export const COUNTDOWN_SCRIPT = `(function(){var W=window;if(!W.__teiaCt){var rm=false;try{rm=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}
var L=[],T=0;function q(e,s){return e.querySelector(s)}function p2(n){return n<10?"0"+n:""+n}
function parts(ms){var s=Math.max(0,Math.floor(ms/1e3));return[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60]}
function said(el,v){var w=[];try{w=JSON.parse(el.getAttribute("data-teia-palavras")||"[]")}catch(e){}if(w.length<5)return"";var o=[],n=[v[0],v[1],v[2]];if(!v[0]&&!v[1]&&!v[2])n.push(v[3]);for(var i=0;i<n.length;i++)if(n[i]>0)o.push(n[i]+" "+(n[i]===1?w[i][0]:w[i][1]));if(!o.length)o.push("0 "+w[n.length-1][1]);return o.length>1?o.slice(0,-1).join(", ")+" "+w[4]+" "+o[o.length-1]:o[0]}
function end(el){el.__ct=2;var pv=el.hasAttribute("data-previa");if(pv)return;var a=el.getAttribute("data-acabar");if(a==="texto"){var n=q(el,".teia-ct-num"),r=q(el,".teia-ct-rotulo"),d=q(el,".teia-ct-data"),f=q(el,".teia-ct-fim"),s=q(el,".teia-ct-sr");if(n)n.hidden=true;if(r)r.hidden=true;if(d)d.hidden=true;if(s)s.textContent="";if(f)f.hidden=false;return}
var t=el.closest(el.getAttribute("data-alvo")||"[data-teia-contagem]")||el;t.setAttribute("data-acabou","");if(t.tagName==="DIALOG"&&t.open)try{t.close()}catch(e){}t.hidden=true}
function paint(el,now){var left=+el.getAttribute("data-fim")-now,v=parts(left);
var b=el.querySelectorAll("[data-u]");for(var i=0;i<b.length;i++){var u=b[i].getAttribute("data-u"),x=u==="d"?v[0]:u==="h"?v[1]:u==="m"?v[2]:v[3],k=b[i].querySelector("b"),sm=b[i].querySelector("small");if(k)k.textContent=u==="d"?String(x):p2(x);if(sm&&sm.getAttribute("data-um"))sm.textContent=x===1?sm.getAttribute("data-um"):sm.getAttribute("data-muitos");if(u==="d")b[i].hidden=!v[0];if(u==="s")b[i].hidden=rm}
var m=Math.ceil(Math.max(0,left)/6e4);if(m!==el.__m){el.__m=m;var s=q(el,".teia-ct-sr"),r=q(el,".teia-ct-rotulo");if(s&&left>0)s.textContent=(r?r.textContent+" ":"")+said(el,v)}
if(left<=0){end(el);return 0}return left}
function tick(){T=0;var now=Date.now(),wait=0;for(var i=0;i<L.length;i++)if(L[i].__ct===1){var left=paint(L[i],now);if(left>0){var w=rm?left%6e4:left%1e3;w=(w||(rm?6e4:1e3))+20;if(!wait||w<wait)wait=w}}if(wait)T=setTimeout(tick,wait)}
W.__teiaCt=function(){var a=document.querySelectorAll("[data-teia-contagem]");for(var i=0;i<a.length;i++){var el=a[i];if(el.__ct)continue;if(!(+el.getAttribute("data-fim")>0))continue;el.__ct=1;L.push(el);var d=q(el,".teia-ct-data"),n=q(el,".teia-ct-num");if(+el.getAttribute("data-fim")>Date.now()){if(d)d.hidden=true;if(n)n.hidden=false}}if(T)clearTimeout(T);tick()};
document.addEventListener("visibilitychange",function(){if(!document.hidden&&W.__teiaCt){if(T)clearTimeout(T);tick()}});if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){W.__teiaCt()})}
W.__teiaCt()})();`;

/**
 * The countdown's own styles: the numbers in a row of small boxes (.teia-ct--caixas, the
 * pop-up and the section) or inline (.teia-ct--linha, the bar). Colours come from the
 * element it sits in (currentColor), so every notice style and every design keeps its
 * checked contrast; nothing moves.
 */
export const COUNTDOWN_CSS = `.teia-ct [hidden]{display:none!important}
.teia-ct-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
.teia-ct-num{font-variant-numeric:tabular-nums}
.teia-ct-n b{font-weight:700}
.teia-ct--linha{display:inline-flex;flex-wrap:wrap;align-items:baseline;justify-content:center;gap:2px 8px}
.teia-ct--linha .teia-ct-num{display:inline-flex;flex-wrap:wrap;gap:0 8px;white-space:nowrap}
.teia-ct--linha .teia-ct-n small{margin-left:3px;font-size:1em;font-weight:600}
.teia-ct--linha .teia-ct-data{font-weight:700}
.teia-ct--caixas{display:grid;justify-items:start;gap:8px}
.teia-ct--caixas .teia-ct-rotulo{font-weight:700}
.teia-ct--caixas .teia-ct-num{display:flex;flex-wrap:wrap;gap:8px}
.teia-ct--caixas .teia-ct-n{display:grid;justify-items:center;align-content:center;min-width:58px;padding:8px 6px;box-sizing:border-box;border:1px solid currentColor;border-color:color-mix(in srgb,currentColor 30%,transparent);border-radius:calc(var(--radius-card,16px) * .5);line-height:1.1}
.teia-ct--caixas .teia-ct-n b{font-family:var(--font-head);font-size:calc(26px * var(--fs-head,1))}
.teia-ct--caixas .teia-ct-n small{font-size:calc(12px * var(--fs-body,1));text-transform:uppercase;letter-spacing:.04em}
.teia-ct--caixas .teia-ct-data{font-family:var(--font-head);font-weight:700;font-size:calc(20px * var(--fs-head,1))}
.teia-ct-fim{font-weight:700}`;
