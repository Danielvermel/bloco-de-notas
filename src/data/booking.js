/**
 * Teialoom site kit: "Marcações" (section kind `pedido-marcacao`, block "booking"). The
 * business lists its services (name, duration, price or "sob consulta") and its hours; the
 * visitor picks a service, a day and a time, and "Pedir marcação" opens WhatsApp, SMS or
 * email with a message to the business, ready to send. There is no booking engine and no
 * availability check: the slots come from the hours and the service's duration, closed days
 * and closures (`fechos`) from the profile are disabled, and the request is subject to the
 * business's confirmation. Nothing goes through the CMS or any server of ours.
 *
 * Plain JS with no imports, used by the component (blocks/PedidoMarcacao.astro), by
 * blocks.js (the kind's checks) and by the CMS's tests (scripts/booking-selftest.ts).
 *
 *   bookingHours(rows, profileSet)     the hours to use: the section's own rows, else the
 *                                      profile's first hours set -> { seg: [["09:00","13:00"]], … }
 *   bookingDays(cfg, now)              the days a visitor can pick, each with its slots
 *   bookingMessage(m)                  the pt-PT message to the business
 *   bookingHref(canal, to, text, subj) the wa.me / sms: / mailto: link
 *   bookingChannels(canais, contactos) the owner's channels, in order, that the profile can serve
 *   durationLabel(min)                 "45 min", "1 h", "1 h 30 min"
 *
 * bookingDays, bookingMessage and bookingHref are inlined in the page's script by their
 * source (BOOKING_SCRIPT), like negocio.js isOpenAt: so they stay self-contained, with no
 * outside names, no inner functions or callbacks, plain loops only.
 */

export const BOOKING_DURATIONS = ["15", "20", "30", "45", "60", "75", "90", "120", "150", "180", "240"];
export const BOOKING_STEPS = ["15", "30", "60"];
// Minimum notice, in hours, before the first slot a visitor can ask for.
export const BOOKING_NOTICE = ["0", "1", "2", "4", "12", "24", "48"];
// How many days ahead the visitor can choose from, today included.
export const BOOKING_RANGE = ["7", "14", "21", "30", "60"];
export const BOOKING_CHANNELS = [
  { id: "whatsapp", nome: "WhatsApp" },
  { id: "sms", nome: "SMS" },
  { id: "email", nome: "Email" },
];
export const BOOKING_DAYS = ["seg", "ter", "qua", "qui", "sex", "sab", "dom"];
export const BOOKING_DAY_NAMES = { seg: "Segunda", ter: "Terça", qua: "Quarta", qui: "Quinta", sex: "Sexta", sab: "Sábado", dom: "Domingo" };
// Without any hours (neither the section's nor the profile's), the visitor picks a period.
export const BOOKING_PERIODS = ["Manhã", "Tarde"];
export const HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;

const str = (v) => (typeof v === "string" ? v : "");
const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

/** "45 min", "1 h", "1 h 30 min". */
export const durationLabel = (min) => {
  const n = Number(min);
  if (!Number.isFinite(n) || n <= 0) return "";
  const h = Math.floor(n / 60);
  const m = n % 60;
  return h ? `${h} h${m ? ` ${m} min` : ""}` : `${m} min`;
};

/** Problems with the section's own hours rows ({ dia, abre, fecha }), as short English lines. */
export const hoursProblems = (rows, where = "section.horasMarcacao") => {
  const out = [];
  (Array.isArray(rows) ? rows : []).forEach((r, i) => {
    if (!r || typeof r !== "object") return;
    const a = str(r.abre).trim();
    const b = str(r.fecha).trim();
    if (!HHMM.test(a)) out.push(`${where}.${i}.abre: a time such as 09:00`);
    if (!HHMM.test(b)) out.push(`${where}.${i}.fecha: a time such as 18:00`);
    if (HHMM.test(a) && HHMM.test(b) && toMin(b) <= toMin(a)) out.push(`${where}.${i}.fecha: must be after ${a}`);
  });
  return out;
};

/**
 * The hours the slots come from: the section's own rows when it has any valid one, else the
 * profile's hours set (negocio.json `horarios[0]`). -> { seg: [[open, close], …], … }; a day
 * without ranges is closed. A profile range past midnight is cut at midnight.
 */
export const bookingHours = (rows, profileSet) => {
  const out = Object.fromEntries(BOOKING_DAYS.map((d) => [d, []]));
  const own = (Array.isArray(rows) ? rows : []).filter((r) => r && BOOKING_DAYS.includes(r.dia) && HHMM.test(str(r.abre)) && HHMM.test(str(r.fecha)) && toMin(r.fecha) > toMin(r.abre));
  if (own.length) {
    for (const r of own) out[r.dia].push([r.abre, r.fecha]);
  } else {
    const dias = profileSet && typeof profileSet === "object" && profileSet.dias && typeof profileSet.dias === "object" ? profileSet.dias : {};
    for (const d of BOOKING_DAYS) {
      for (const r of Array.isArray(dias[d]) ? dias[d] : []) {
        if (!Array.isArray(r) || !HHMM.test(str(r[0])) || !(HHMM.test(str(r[1])) || r[1] === "24:00")) continue;
        out[d].push([r[0], r[1] === "24:00" || toMin(r[1]) <= toMin(r[0]) ? "24:00" : r[1]]);
      }
    }
  }
  for (const d of BOOKING_DAYS) out[d].sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0));
  return out;
};

/** Whether hours have at least one open range. */
export const hasHours = (hours) => BOOKING_DAYS.some((d) => Array.isArray(hours?.[d]) && hours[d].length > 0);

/**
 * The channels the visitor can use, in the owner's order, keeping only those the profile can
 * serve: WhatsApp needs `contactos.whatsapp` or the phone, SMS a mobile phone (in Portugal one
 * starting with 9; elsewhere any number), email `contactos.email`.
 * -> [{ id, to }] where `to` is the number (digits, with the country code) or the address.
 */
export const bookingChannels = (canais, contactos = {}) => {
  const digits = (s) => str(s).replace(/[^\d+]/g, "").replace(/^00/, "+");
  const phone = digits(contactos?.telefone);
  const wa = digits(contactos?.whatsapp) || phone;
  const intl = (n) => (n.startsWith("+") ? n.slice(1) : /^[29]\d{8}$/.test(n) ? `351${n}` : n);
  const mobile = (n) => {
    const i = intl(n);
    return i.startsWith("351") ? /^3519\d{8}$/.test(i) : i.length >= 8;
  };
  const email = str(contactos?.email).trim();
  const seen = new Set();
  const out = [];
  for (const c of Array.isArray(canais) ? canais : []) {
    const id = c && typeof c === "object" ? c.canal : c;
    if (seen.has(id)) continue;
    seen.add(id);
    if (id === "whatsapp" && intl(wa).length >= 8) out.push({ id, to: intl(wa) });
    if (id === "sms" && phone && mobile(phone)) out.push({ id, to: `+${intl(phone)}` });
    if (id === "email" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) out.push({ id, to: email });
  }
  return out;
};

/**
 * The days a visitor can choose from. cfg:
 *   hours     { seg: [["09:00","13:00"], …], … } (bookingHours)
 *   fechos    the profile's closures [{ de, ate?, horas? }] (dates YYYY-MM-DD); a closure with
 *             `horas` opens at those hours instead of closing
 *   duration  the service's length in minutes
 *   step      minutes between slot starts
 *   notice    minimum notice in hours
 *   days      how many days, today included
 *   timeZone  the business's (negocio.js timeZoneFor)
 * -> [{ date: "2026-12-12", wd: "sab", d: 12, m: 12, slots: ["09:00", …], closed: bool }]
 * A day is closed when the business is closed then (no hours, or a closure); a day that is
 * open but where no slot fits (too late today, the service longer than the hours) has
 * `closed: false` and no slots. Without any hours at all, every day that is not a closure
 * offers the periods (BOOKING_PERIODS) instead of times.
 */
export function bookingDays(cfg, now) {
  var c = cfg || {};
  var hours = c.hours || {};
  var fechos = Array.isArray(c.fechos) ? c.fechos : [];
  var dur = Number(c.duration) > 0 ? Number(c.duration) : 30;
  var step = Number(c.step) > 0 ? Number(c.step) : 30;
  var notice = Number(c.notice) >= 0 ? Number(c.notice) : 0;
  var count = Number(c.days) > 0 ? Math.min(Number(c.days), 90) : 14;
  var re = /^([01]\d|2[0-3]):[0-5]\d$/;
  var keys = ["dom", "seg", "ter", "qua", "qui", "sex", "sab"];
  var p = {};
  var parts = new Intl.DateTimeFormat("en-GB", { timeZone: c.timeZone || "Europe/Lisbon", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(now));
  for (var i = 0; i < parts.length; i++) p[parts[i].type] = parts[i].value;
  var y = Number(p.year);
  var mo = Number(p.month);
  var da = Number(p.day);
  // Minutes from today's midnight (business time) before which no slot may start.
  var earliest = (Number(p.hour) % 24) * 60 + Number(p.minute) + notice * 60;
  var any = false;
  for (var k = 0; k < keys.length; k++) if (Array.isArray(hours[keys[k]]) && hours[keys[k]].length) any = true;
  var out = [];
  for (var n = 0; n < count; n++) {
    var dt = new Date(Date.UTC(y, mo - 1, da + n));
    var date = dt.toISOString().slice(0, 10);
    var wd = keys[dt.getUTCDay()];
    var ranges = Array.isArray(hours[wd]) ? hours[wd] : [];
    var closure = null;
    for (var f = 0; f < fechos.length; f++) {
      var fe = fechos[f];
      if (!fe || typeof fe.de !== "string") continue;
      var end = typeof fe.ate === "string" && fe.ate ? fe.ate : fe.de;
      if (date >= fe.de && date <= end) closure = fe;
    }
    if (closure) ranges = Array.isArray(closure.horas) ? closure.horas : [];
    var slots = [];
    if (!any && !closure) {
      // No hours anywhere: a period, today only when the afternoon has not gone.
      for (var q = 0; q < 2; q++) if (n * 1440 + (q === 0 ? 13 : 19) * 60 > earliest) slots.push(q === 0 ? "Manhã" : "Tarde");
      out.push({ date: date, wd: wd, d: dt.getUTCDate(), m: dt.getUTCMonth() + 1, slots: slots, closed: false });
      continue;
    }
    for (var r = 0; r < ranges.length; r++) {
      var a = ranges[r] && ranges[r][0];
      var b = ranges[r] && ranges[r][1];
      if (typeof a !== "string" || !re.test(a) || typeof b !== "string" || !(re.test(b) || b === "24:00")) continue;
      var o = Number(a.slice(0, 2)) * 60 + Number(a.slice(3));
      var e = Number(b.slice(0, 2)) * 60 + Number(b.slice(3));
      if (e <= o) e = 1440;
      for (var t = o; t + dur <= e; t += step) {
        if (n * 1440 + t < earliest) continue;
        var hh = Math.floor(t / 60);
        var mm = t % 60;
        var label = (hh < 10 ? "0" : "") + hh + ":" + (mm < 10 ? "0" : "") + mm;
        if (slots.indexOf(label) < 0) slots.push(label);
      }
    }
    slots.sort();
    out.push({ date: date, wd: wd, d: dt.getUTCDate(), m: dt.getUTCMonth() + 1, slots: slots, closed: ranges.length === 0 });
  }
  return out;
}

/**
 * The message to the business, in Portuguese. m: { servico, duracao (label), preco, dia
 * (long date), hora, nome, notas, negocio }. Empty parts are left out.
 */
export function bookingMessage(m) {
  var v = m || {};
  var lines = ["Olá" + (v.negocio ? ", " + v.negocio : "") + "! Gostaria de pedir uma marcação."];
  if (v.servico) lines.push("Serviço: " + v.servico + (v.duracao ? " (" + v.duracao + ")" : ""));
  if (v.dia) lines.push("Dia: " + v.dia);
  if (v.hora) lines.push((/^\d/.test(v.hora) ? "Hora: " : "Período: ") + v.hora);
  if (v.nome) lines.push("Nome: " + v.nome);
  if (v.notas) lines.push("Observações: " + v.notas);
  lines.push("Fico a aguardar a vossa confirmação.");
  return lines.join("\n");
}

/** The link that opens the visitor's app with the message: wa.me, sms: or mailto:. */
export function bookingHref(canal, to, text, subject) {
  var t = String(to || "");
  var body = encodeURIComponent(String(text || ""));
  if (canal === "whatsapp") return "https://wa.me/" + t.replace(/[^\d]/g, "") + "?text=" + body;
  // "?&body=" is read by both iOS and Android.
  if (canal === "sms") return "sms:" + t.replace(/[^\d+]/g, "") + "?&body=" + body;
  if (canal === "email") return "mailto:" + encodeURIComponent(t).replace(/%40/g, "@") + "?subject=" + encodeURIComponent(String(subject || "Pedido de marcação")) + "&body=" + body;
  return "";
}

export const WEEKDAYS_LONG = { seg: "segunda-feira", ter: "terça-feira", qua: "quarta-feira", qui: "quinta-feira", sex: "sexta-feira", sab: "sábado", dom: "domingo" };
export const WEEKDAYS_SHORT = { seg: "seg", ter: "ter", qua: "qua", qui: "qui", sex: "sex", sab: "sáb", dom: "dom" };
export const MONTHS_LONG = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
export const MONTHS_SHORT = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/** "sexta-feira, 12 de dezembro" for a bookingDays entry. */
export const dayLabel = (day) => `${WEEKDAYS_LONG[day.wd]}, ${day.d} de ${MONTHS_LONG[day.m - 1]}`;

// ---- The page's script ----------------------------------------------------------------------
// BOOKING_DRIVER runs on a live page that shows the section (never in preview builds), once
// per page, for every form marked data-teia-bk (its JSON: h hours, f closures, tz, step,
// notice, days, min the shortest duration, neg the business's name, c the channels in order,
// to { canal: number or address }, names { canal: "WhatsApp" }). It shows the day and time
// steps (hidden without JavaScript, when the page shows plain contact links instead), draws
// the days for the chosen service (radio buttons, closed days disabled), the times for the
// chosen day, checks the choices on "Pedir marcação" (pt-PT messages under each group, focus
// on the first problem) and opens the channel of the button pressed with the message
// written. Nothing is sent anywhere else.
const BOOKING_DRIVER = `
var mk=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
var init=function(f){if(f.__teiaBk)return;f.__teiaBk=1;var cfg;try{cfg=JSON.parse(f.getAttribute("data-teia-bk")||"{}");}catch(x){return;}
var uid=f.getAttribute("data-teia-bk-id")||"bk",q=function(s){return f.querySelector(s);};
var more=q("[data-teia-bk-more]");if(more)more.hidden=false;
var daysBox=q("[data-teia-bk-days]"),slotsBox=q("[data-teia-bk-slots]"),hint=q("[data-teia-bk-hint]"),when=q("[data-teia-bk-when]"),status=q("[data-teia-bk-status]"),days=[];
if(!daysBox||!slotsBox||!hint)return;
var service=function(){return q("input[data-teia-bk-service]:checked");};
var picked=function(n){var r=q('input[name="'+uid+"-"+n+'"]:checked');return r?r.value:"";};
var err=function(n,m){var p=document.getElementById(uid+"-"+n+"-erro");if(p){p.textContent=m||"";p.hidden=!m;}};
var dayOf=function(v){for(var i=0;i<days.length;i++)if(days[i].date===v)return days[i];return null;};
var longDay=function(d){return WL[d.wd]+", "+d.d+" de "+ML[d.m-1];};
var radio=function(box,n,i,v,off,label,parts,sr){var id=uid+"-"+n+"-"+i,inp=mk("input","xs-bk-radio");inp.type="radio";inp.name=uid+"-"+n;inp.id=id;inp.value=v;inp.disabled=!!off;var l=mk("label","xs-bk-chip"+(off?" is-off":""));l.htmlFor=id;
if(parts){for(var k=0;k<parts.length;k++){var s=mk(k===1?"strong":"span",null,parts[k]);s.setAttribute("aria-hidden","true");l.appendChild(s);}l.appendChild(mk("span","xs-sr",sr));}else l.textContent=label;var cell=mk("span","xs-bk-cell");cell.appendChild(inp);cell.appendChild(l);box.appendChild(cell);return inp;};
var drawSlots=function(){var d=dayOf(picked("dia")),before=picked("hora");slotsBox.textContent="";var period=d&&d.slots.length&&!/^\\d/.test(d.slots[0]);if(when)when.textContent=period?"Período":"Hora";
if(!d){hint.textContent=service()?"Escolha primeiro o dia.":"Escolha primeiro o serviço e o dia.";return;}
for(var i=0;i<d.slots.length;i++){var r=radio(slotsBox,"hora",i,d.slots[i],false,d.slots[i]);if(d.slots[i]===before)r.checked=true;}
hint.textContent=period?"Escolha o período que prefere para "+longDay(d)+".":d.slots.length+(d.slots.length===1?" hora possível":" horas possíveis")+" para "+longDay(d)+".";};
var drawDays=function(){var s=service(),before=picked("dia"),dur=s?Number(s.getAttribute("data-dur")):Number(cfg.min||30);
days=bookingDays({hours:cfg.h,fechos:cfg.f,duration:dur,step:cfg.step,notice:cfg.notice,days:cfg.days,timeZone:cfg.tz},Date.now());daysBox.textContent="";
for(var i=0;i<days.length;i++){var d=days[i],off=!d.slots.length;var r=radio(daysBox,"dia",i,d.date,off,null,[WS[d.wd],String(d.d),MS[d.m-1]],longDay(d)+(off?(d.closed?", fechado":", sem horas livres"):""));if(!off&&d.date===before)r.checked=true;}
drawSlots();};
f.addEventListener("change",function(e){var t=e.target;if(!t||!t.name)return;if(t.hasAttribute("data-teia-bk-service")){err("servico");drawDays();}else if(t.name===uid+"-dia"){err("dia");drawSlots();}else if(t.name===uid+"-hora")err("hora");});
f.addEventListener("input",function(e){var t=e.target;if(t&&t.name===uid+"-nome"&&t.value.trim()){err("nome");t.removeAttribute("aria-invalid");}});
f.addEventListener("submit",function(e){e.preventDefault();var canal=(e.submitter&&e.submitter.value)||(cfg.c&&cfg.c[0])||"";if(!cfg.to||!cfg.to[canal])return;
var s=service(),d=dayOf(picked("dia")),h=picked("hora"),nome=q('[name="'+uid+'-nome"]'),notas=q('[name="'+uid+'-notas"]'),first=null;
var need=function(ok,n,m,el){if(ok){err(n);return;}err(n,m);if(!first)first=el;};
need(s,"servico","Escolha um serviço.",q("input[data-teia-bk-service]"));
need(d,"dia","Escolha o dia.",q('input[name="'+uid+'-dia"]:not(:disabled)'));
need(!d||h,"hora",when&&when.textContent==="Período"?"Escolha o período.":"Escolha a hora.",q('input[name="'+uid+'-hora"]'));
need(!nome||nome.value.trim(),"nome","Escreva o seu nome.",nome);
if(nome){if(nome.value.trim())nome.removeAttribute("aria-invalid");else nome.setAttribute("aria-invalid","true");}
if(first){try{first.focus();}catch(x){}return;}
var name=s.getAttribute("data-nome")||"";var text=bookingMessage({negocio:cfg.neg,servico:name,duracao:s.getAttribute("data-dur-label")||"",dia:longDay(d),hora:h,nome:nome?nome.value.trim():"",notas:notas?notas.value.trim():""});
var href=bookingHref(canal,cfg.to[canal],text,"Pedido de marcação: "+name);if(!href)return;
if(canal==="whatsapp"){var w=null;try{w=window.open(href,"_blank");}catch(x){}if(w){try{w.opener=null;}catch(x){}}else location.href=href;}else location.href=href;
if(status)status.textContent=(canal==="email"?"Abrimos o seu programa de email":"Abrimos o "+((cfg.names&&cfg.names[canal])||canal))+" com o pedido escrito. Só falta enviar a mensagem. O pedido fica sujeito a confirmação.";});
drawDays();};
var run=function(){var all=document.querySelectorAll("[data-teia-bk]");for(var i=0;i<all.length;i++)init(all[i]);};
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();`;

/** The script a live page with the section carries once (blocks/PedidoMarcacao.astro). */
export const bookingScript = () =>
  `(function(){if(window.__teiaBk)return;window.__teiaBk=1;var bookingDays=${bookingDays.toString()};var bookingMessage=${bookingMessage.toString()};var bookingHref=${bookingHref.toString()};` +
  `var WL=${JSON.stringify(WEEKDAYS_LONG)},WS=${JSON.stringify(WEEKDAYS_SHORT)},ML=${JSON.stringify(MONTHS_LONG)},MS=${JSON.stringify(MONTHS_SHORT)};` +
  `${BOOKING_DRIVER}\n})();`;
