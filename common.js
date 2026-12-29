/* Shared helpers. Everything from data.js is set with textContent, never as HTML. */
function h(tag, attrs, ...kids){
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})){
    if (v === false || v == null) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e[k] = v;
    else e.setAttribute(k, v);
  }
  for (const c of kids.flat()){ if (c == null || c === false) continue; e.append(c.nodeType ? c : document.createTextNode(c)); }
  return e;
}
const okUrl = u => typeof u === 'string' && /^https:\/\//i.test(u);
const tel = p => 'tel:+1' + String(p).replace(/\D/g, '');
const okPage = u => typeof u === 'string' && /^[\w-]+\.html$/.test(u);
function link(label, url, cls){
  return okPage(url) ? h('a', {class: cls || 'btn', href: url}, label)
       : okUrl(url) ? h('a', {class: cls || 'btn', href: url, target: '_blank', rel: 'noopener'}, label)
                    : h('span', {class: (cls || 'btn') + ' off', 'aria-disabled': 'true'}, label + ' (coming soon)');
}
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function parts(iso){ const [y, m, d] = iso.split('-').map(Number); return {y, m, d, date: new Date(y, m - 1, d)}; }
function longDate(iso){ return parts(iso).date.toLocaleDateString('en-US', {weekday: 'short', month: 'long', day: 'numeric', year: 'numeric'}); }
function todayIso(){ const n = new Date(); return n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0') + '-' + String(n.getDate()).padStart(2, '0'); }
function gcal(ev){
  const p = parts(ev.date), s = ev.date.replace(/-/g, '');
  const q = ev.dateEnd ? parts(ev.dateEnd) : p, nx = new Date(q.y, q.m - 1, q.d + 1), e = nx.getFullYear() + String(nx.getMonth() + 1).padStart(2, '0') + String(nx.getDate()).padStart(2, '0');
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(ev.title) + '&dates=' + s + '/' + e +
    '&location=' + encodeURIComponent(ev.where || '') + '&details=' + encodeURIComponent(ev.note || '');
}
function contactLine(c){ return h('p', {}, h('strong', {}, c.name), c.role ? ' (' + c.role + ')' : '', ' ', h('a', {href: tel(c.phone)}, c.phone)); }

function evCard(e){
  const p = parts(e.date);
  return h('div', {class: 'ev ' + e.category},
    h('div', {class: 'd'}, MONTHS[p.m - 1], h('b', {}, p.d)),
    h('div', {}, h('strong', {}, e.title), ' ', e.placeholder ? h('span', {class: 'tag'}, 'Date TBD') : e.tentative ? h('span', {class: 'tag'}, 'Tentative') : null,
      h('p', {class: 'mute'}, [e.time, e.where].filter(Boolean).join(' · ')), e.note ? h('p', {}, e.note) : null,
      h('a', {href: gcal(e), target: '_blank', rel: 'noopener'}, 'Add to Google Calendar')));
}
