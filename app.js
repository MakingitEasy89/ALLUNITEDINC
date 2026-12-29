const S = SITE;
const view = document.getElementById('view');
const ICONS = {
  home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
  sports: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'
};
const NAV = [['home','Home','home'],['sports','Sports','sports'],['calendar','Calendar','cal'],['recruit','Recruit','star'],['more','More','more']];
const DESK = [['home','Home'],['about','About'],['sports','Sports'],['calendar','Calendar'],['forms','Forms and rules'],['recruit','Recruiting'],['more','More']];
const MORE_GROUP = {about:1, support:1, updates:1, spotlight:1, gallery:1, forms:1, more:1};

/* ---------- pages ---------- */
const ROUTES = '<path class="route" stroke="#ffc93c" d="M45 300V150L150 50"/><path class="route" stroke="#fff" d="M130 300V230H330"/><path class="route" stroke="#ff6a13" d="M300 300V170L215 70"/><path class="route" stroke="#ffc93c" d="M370 300V130L395 40"/>';
function nextEvent(){
  return S.events.filter(e => e.date >= todayIso() && !e.placeholder).sort((a, b) => a.date.localeCompare(b.date))[0];
}
function evTime(e){
  const p = parts(e.date), m = /(\d+):(\d+)\s*(AM|PM)/i.exec(e.time || '');
  let hr = 0, mn = 0; if (m){ hr = +m[1] % 12 + (/PM/i.test(m[3]) ? 12 : 0); mn = +m[2]; }
  return new Date(p.y, p.m - 1, p.d, hr, mn);
}
let timer;
function scoreboard(){
  const e = nextEvent(); if (!e) return h('div', {class: 'board'}, h('h3', {}, 'Season schedule coming soon'), h('a', {class: 'btn', href: '#calendar'}, 'See the calendar'));
  const cells = ['Days', 'Hours', 'Min', 'Sec'].map(l => { const b = h('b', {}, '0'); return [h('div', {}, b, l), b]; });
  const wrap = h('div', {class: 'digits', role: 'timer', 'aria-label': 'Countdown to ' + e.title}, cells.map(c => c[0]));
  function tick(){
    const s = Math.max(0, Math.floor((evTime(e) - new Date()) / 1000));
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((v, k) => cells[k][1].textContent = v);
  }
  tick(); clearInterval(timer); timer = setInterval(() => { if (!document.body.contains(wrap)) return clearInterval(timer); tick(); }, 1000);
  return h('div', {class: 'board'}, h('div', {class: 'k'}, 'NEXT UP'), h('h3', {}, e.title), h('div', {class: 'when'}, longDate(e.date) + (e.time ? ' · ' + e.time : '')), wrap,
    h('a', {class: 'btn', href: '#sports-7v7'}, 'Details'), h('a', {href: gcal(e), class: 'btn line', target: '_blank', rel: 'noopener'}, 'Add to calendar'));
}
function finder(){
  const age = h('input', {id: 'fa', type: 'number', min: 4, max: 19, inputmode: 'numeric', placeholder: 'Age'});
  const out = h('div', {class: 'result', role: 'status', 'aria-live': 'polite'});
  function go(){
    const a = +age.value; out.replaceChildren();
    if (!a || a < 4 || a > 19){ out.append(h('p', {class: 'mute'}, 'Enter a player age from 4 to 19.')); return; }
    const m = S.sports.filter(s => a >= s.minAge && a <= s.maxAge);
    if (!m.length){ out.append(h('p', {}, 'No program matches that age yet. Call a coach and we will help.')); return; }
    m.forEach(s => out.append(h('div', {class: 'card'}, h('h3', {}, s.name),
      s.id === '7v7' ? h('p', {}, h('span', {class: 'tag blue'}, a <= 12 ? '11U/12U' : a <= 14 ? '13U/14U' : 'High school')) : null,
      h('p', {}, s.blurb), h('a', {class: 'btn alt', href: '#sports-' + s.id}, 'See ' + s.name))));
  }
  age.addEventListener('input', go);
  return h('div', {class: 'finder'}, h('h3', {}, 'Find your team'), h('p', {class: 'mute'}, 'Type your player\'s age to see which programs fit.'), h('div', {class: 'row'}, h('label', {for: 'fa'}, 'Player age', age)), out);
}
function pgHome(){
  const o = S.org, up = S.events.filter(e => e.date >= todayIso()).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
  const soc = Object.entries(o.social).filter(([, u]) => okUrl(u));
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('viewBox', '0 0 420 320'); svg.setAttribute('class', 'routes'); svg.setAttribute('aria-hidden', 'true'); svg.innerHTML = ROUTES;
  return [
    h('div', {class: 'hero'}, svg, h('div', {class: 'wrap'}, h('div', {class: 'hero-grid'},
      h('div', {}, h('img', {class: 'logo', src: 'logo.png', alt: 'All United Inc. logo'}), h('h1', {}, 'All', h('b', {}, 'United')),
        h('p', {class: 'tag-line'}, o.tagline + ' Youth football and basketball in Evangeline Parish.'),
        h('div', {class: 'cta'}, h('a', {class: 'btn', href: '#sports-7v7'}, '7v7 tryouts'))),
      scoreboard())), h('div', {class: 'stripe'})),
    h('section', {class: 'page'}, h('div', {class: 'wrap'}, h('h2', {}, 'Our programs'), h('p', {class: 'lede'}, 'Pick a sport to see ages, practice times and coaches.'),
      h('div', {class: 'cards'}, S.sports.map((s, i) => h('a', {class: 'tile', href: '#sports-' + s.id}, h('span', {class: 'num'}, String(i + 1).padStart(2, '0')), h('h3', {}, s.name), h('p', {class: 'mute'}, s.blurb)))),
      finder())),
    h('section', {class: 'band dark slant'}, h('div', {class: 'wrap'}, h('h2', {}, 'About us'),
      h('div', {class: 'split', style: 'margin-top:18px'},
        h('div', {}, h('p', {class: 'pull'}, o.motto), h('div', {class: 'facts'}, h('span', {}, 'Flag football'), h('span', {}, '7-on-7'), h('span', {}, 'AAU basketball'))),
        h('div', {}, h('p', {}, o.about), h('h3', {style: 'margin:18px 0 8px'}, 'Our mission'), h('p', {}, o.mission), h('p', {style: 'margin-top:16px'}, h('a', {class: 'btn', href: '#about'}, 'More about us')))))),
    h('section', {class: 'page'}, h('div', {class: 'wrap'}, h('h2', {}, 'Get in touch'),
      h('div', {class: 'cards'},
        h('div', {class: 'card'}, h('h3', {}, 'Call or text'), o.contacts.map(contactLine), o.orgEmail ? h('p', {}, h('a', {href: 'mailto:' + o.orgEmail}, o.orgEmail)) : null, h('p', {class: 'mute'}, o.city)),
        h('div', {class: 'card'}, h('h3', {}, 'Follow us'), soc.length ? h('p', {}, soc.map(([n, u]) => h('a', {class: 'btn alt', href: u, target: '_blank', rel: 'noopener'}, n[0].toUpperCase() + n.slice(1)))) : h('p', {class: 'mute'}, 'Social links coming soon.')),
        h('div', {class: 'card'}, h('h3', {}, 'Back the team'), h('p', {}, 'Gifts and sponsorships pay for uniforms, entry fees and travel.'), S.support.enabled ? h('a', {class: 'btn', href: '#support'}, 'Give or sponsor') : link('Donate', S.links.donate), h('a', {class: 'btn alt', href: '#contact'}, 'Ask a question'))),
      h('div', {class: 'map'}, h('h3', {}, 'Explore Ville Platte'), h('p', {}, 'Fly over our hometown in 3D.'), link('Open 3D map', S.links.map3d, 'btn'), link('Google Earth', S.links.earth, 'btn line')))),
    h('section', {class: 'page', style: 'padding-top:0'}, h('div', {class: 'wrap'}, h('h2', {}, 'From the field'),
      h('div', {class: 'gal', style: 'margin-top:16px'}, S.gallery.filter(g => g.type === 'photo' && g.src.startsWith('images/')).slice(0, 4).map(g => h('a', {href: '#gallery'}, h('img', {src: g.src, alt: g.caption, loading: 'lazy'})))),
      h('p', {style: 'margin-top:14px'}, h('a', {href: '#gallery'}, 'See all photos')))),
    h('section', {class: 'page', style: 'padding-top:0'}, h('div', {class: 'wrap'}, h('h2', {}, 'Coming up'), h('div', {style: 'margin-top:16px'}, up.map(evCard)), h('a', {href: '#calendar'}, 'See the full calendar'))),
    h('section', {class: 'page', style: 'padding-top:0'}, h('div', {class: 'wrap'}, h('h2', {}, 'Latest news'), h('div', {style: 'margin-top:16px'}, S.updates.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2).map(updCard)), h('a', {href: '#updates'}, 'All updates'))),
    h('section', {class: 'page', id: 'contact', style: 'padding-top:0'}, h('div', {class: 'wrap'}, h('h2', {}, 'Send a message'), h('p', {class: 'lede'}, 'Questions about registration, sponsoring or volunteering? Write to us.'), contactForm()))
  ];
}
function updCard(u){ return h('div', {class: 'upd'}, h('h3', {}, u.title), h('p', {class: 'mute'}, longDate(u.date)), h('p', {}, u.body)); }
function contactForm(){
  const note = h('p', {role: 'status', style: 'white-space:pre-wrap;margin-top:10px'});
  const f = h('form', {onsubmit: ev => {
    ev.preventDefault();
    const d = new FormData(f), body = d.get('topic') + '\nFrom: ' + d.get('name') + ' (' + d.get('how') + ')\n\n' + d.get('msg');
    note.textContent = '';
    if (!S.org.orgEmail){ note.textContent = 'Not sent. Online messages are not set up yet. Please call or text a number above.'; return; }
    note.append('Not sent yet. Tap to email it: ', h('a', {href: 'mailto:' + S.org.orgEmail + '?subject=' + encodeURIComponent('All United: ' + d.get('topic')) + '&body=' + encodeURIComponent(body)}, 'Open in email'));
  }},
    h('label', {}, 'Your name', h('input', {name: 'name', required: true, autocomplete: 'name'})),
    h('label', {}, 'Phone or email', h('input', {name: 'how', required: true})),
    h('label', {}, 'Topic', h('select', {name: 'topic'}, ['Registration','Schedule','Payment','Sponsorship','Volunteering','Recruiting','Photos and video'].map(t => h('option', {}, t)))),
    h('label', {}, 'Message', h('textarea', {name: 'msg', rows: 4, required: true})),
    h('button', {class: 'btn', type: 'submit', style: 'margin-top:12px'}, 'Prepare message'), note);
  f.style.maxWidth = '520px'; return f;
}

function pgSports(id){
  const sp = S.sports.find(s => s.id === id) || S.sports[0];
  const tabs = h('nav', {class: 'tabs', 'aria-label': 'Sports'}, S.sports.map(s => h('a', {href: '#sports-' + s.id, 'aria-current': s.id === sp.id ? 'page' : null}, s.name)));
  const row = (k, v) => h('p', {}, h('strong', {}, k + ': '), v);
  return h('section', {class: 'page'}, h('div', {class: 'wrap'}, h('h2', {}, 'Sports'), h('p', {class: 'lede'}, 'Choose a sport.'), tabs,
    h('h3', {}, sp.name), h('p', {}, sp.blurb),
    h('div', {class: 'cards'},
      h('div', {class: 'card'}, h('h3', {}, 'Details'), row('Ages', sp.ages), row('Season', sp.season), row('Practice', sp.practice), row('Where', sp.location), row('Cost', sp.fee)),
      h('div', {class: 'card'}, h('h3', {}, 'Coach'), h('p', {}, sp.coach.name), sp.coach.phone ? h('p', {}, h('a', {href: tel(sp.coach.phone)}, sp.coach.phone)) : h('p', {class: 'mute'}, 'Phone coming soon.'),
        sp.registerOpen ? h('p', {}, h('a', {class: 'btn', href: '#forms'}, 'Registration and forms')) : h('p', {class: 'mute'}, 'Registration is not open yet.'))),
    h('h3', {style: 'margin:18px 0 8px'}, 'Schedule'),
    sp.schedule.slice().sort((a, b) => a.date.localeCompare(b.date)).map(g => h('div', {class: 'ev games'}, h('div', {class: 'd'}, MONTHS[parts(g.date).m - 1], h('b', {}, parts(g.date).d)), h('div', {}, h('strong', {}, g.what), h('p', {class: 'mute'}, g.where)))),
    sp.id === '7v7' ? h('img', {src: 'flyer.jpg', alt: 'All United 7v7 tryouts flyer', style: 'width:100%;max-width:420px;margin-top:14px;border-radius:8px'}) : null));
}

function pgCalendar(){
  const cats = [['all','All'],['tryouts','Tryouts'],['games','Games'],['practice','Practice'],['community','Community service'],['meeting','Meetings']];
  const body = h('div'); let cur = 'all', mode = 'list', ym = (() => { const n = new Date(); return [n.getFullYear(), n.getMonth()]; })(), pick = null;
  const bar = h('div', {class: 'chips', role: 'group', 'aria-label': 'Filter events'});
  const ok = e => cur === 'all' || e.category === cur;
  function draw(){
    bar.replaceChildren(...cats.map(([k, l]) => h('button', {class: 'chip', type: 'button', 'aria-pressed': String(cur === k), onclick: () => { cur = k; draw(); }}, l)),
      h('button', {class: 'chip', type: 'button', 'aria-pressed': String(mode === 'list'), onclick: () => { mode = 'list'; draw(); }}, 'List'),
      h('button', {class: 'chip', type: 'button', 'aria-pressed': String(mode === 'month'), onclick: () => { mode = 'month'; draw(); }}, 'Month'));
    const ev = S.events.filter(ok).sort((a, b) => a.date.localeCompare(b.date));
    if (mode === 'list'){
      let last = ''; const out = [];
      ev.forEach(e => { const p = parts(e.date), key = p.y + '-' + p.m; if (key !== last){ out.push(h('h3', {style: 'margin:18px 0 10px'}, p.date.toLocaleDateString('en-US', {month: 'long', year: 'numeric'}))); last = key; } out.push(evCard(e)); });
      body.replaceChildren(...(out.length ? out : [h('p', {}, 'Nothing listed yet.')])); return;
    }
    const [y, m] = ym, first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate(), cells = [];
    ['S','M','T','W','T','F','S'].forEach(d => cells.push(h('div', {class: 'h'}, d)));
    for (let i = 0; i < first; i++) cells.push(h('div', {class: 'day out'}));
    for (let d = 1; d <= days; d++){
      const iso = y + '-' + String(m + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0'), here = ev.filter(e => e.date === iso);
      cells.push(h('button', {type: 'button', class: 'day' + (iso === todayIso() ? ' today' : '') + (iso === pick ? ' sel' : ''), 'aria-label': iso + (here.length ? ', ' + here.length + ' event' : ''), onclick: () => { pick = iso; draw(); }},
        String(d), h('span', {class: 'dots'}, here.slice(0, 3).map(e => h('i', {class: e.category})))));
    }
    const shown = pick ? ev.filter(e => e.date === pick) : [];
    body.replaceChildren(
      h('div', {class: 'mhead'}, h('button', {class: 'chip', type: 'button', 'aria-label': 'Previous month', onclick: () => { ym = m ? [y, m - 1] : [y - 1, 11]; pick = null; draw(); }}, 'Prev'),
        h('h3', {}, new Date(y, m, 1).toLocaleDateString('en-US', {month: 'long', year: 'numeric'})),
        h('button', {class: 'chip', type: 'button', 'aria-label': 'Next month', onclick: () => { ym = m < 11 ? [y, m + 1] : [y + 1, 0]; pick = null; draw(); }}, 'Next')),
      h('div', {class: 'mgrid'}, cells),
      h('div', {style: 'margin-top:14px', role: 'status'}, pick ? (shown.length ? shown.map(evCard) : h('p', {class: 'mute'}, 'No events that day.')) : h('p', {class: 'mute'}, 'Tap a day to see events.')));
  }
  draw();
  return h('section', {class: 'page'}, h('div', {class: 'wrap'}, h('h2', {}, 'Calendar'), h('p', {class: 'lede'}, 'Events marked Date TBD are placeholders. Tentative tournaments may change.'), bar, body));
}

function pgAbout(){
  const o = S.org, soc = Object.entries(o.social || {}).filter(([, u]) => okUrl(u));
  return h('section', {class: 'page'}, h('div', {class: 'wrap'}, h('h2', {}, 'About ' + o.name), h('p', {class: 'pull'}, o.motto), h('p', {}, o.about),
    h('h3', {style: 'margin:22px 0 8px'}, 'Our mission'), h('p', {style: 'max-width:70ch'}, o.mission),
    h('div', {class: 'facts', style: 'margin:14px 0 22px'}, S.sports.map(s => h('span', {}, s.name))),
    h('h3', {style: 'margin:22px 0 10px'}, 'What we do'),
    h('div', {class: 'cards'}, S.sports.map(s => h('a', {class: 'card', href: '#sports-' + s.id, style: 'text-decoration:none;color:inherit'}, h('h3', {}, s.name), h('p', {class: 'mute'}, s.blurb)))),
    h('h3', {style: 'margin:22px 0 10px'}, 'Who to talk to'),
    h('div', {class: 'cards'},
      h('div', {class: 'card'}, h('h3', {}, 'Our co-founders'), o.contacts.map(contactLine), o.orgEmail ? h('p', {}, h('a', {href: 'mailto:' + o.orgEmail}, o.orgEmail)) : null, h('p', {class: 'mute'}, o.city)),
      h('div', {class: 'card'}, h('h3', {}, 'Follow us'), soc.length ? h('p', {}, soc.map(([n, u]) => h('a', {class: 'btn alt', href: u, target: '_blank', rel: 'noopener'}, n[0].toUpperCase() + n.slice(1)))) : h('p', {class: 'mute'}, 'Social links coming soon.'))),
    h('div', {class: 'map'}, h('h3', {}, 'Explore Ville Platte'), h('p', {}, 'Fly over our hometown in 3D.'), link('Open 3D map', S.links.map3d, 'btn'), link('Google Earth', S.links.earth, 'btn line')),
    h('p', {style: 'margin-top:20px'}, h('a', {class: 'btn', href: '#home'}, 'Back to home'), h('a', {class: 'btn alt', href: '#contact'}, 'Send us a message'))));
}

function pgSupport(){
  const su = S.support;
  if (!su.enabled) return h('section', {class: 'page'}, h('div', {class: 'wrap'}, h('h2', {}, 'Support'), h('p', {class: 'lede'}, 'Giving online is not open right now. Call us to help.'), S.org.contacts.map(contactLine)));
  const opts = su.options.filter(o => o.enabled);
  const ca = su.cashapp || {};
  const tagOk = /^\$[A-Za-z0-9_]{1,20}$/.test(ca.tag || '');
  const pct = su.goal ? Math.min(100, Math.round(su.raised / su.goal * 100)) : 0;
  const nm = h('input', {id: 'pn', placeholder: 'Player name'}), note = h('p', {class: 'mute', role: 'status'}), cp = h('p', {class: 'note', style: 'white-space:pre-wrap'}, 'Type the player\'s name to build the payment note.');
  nm.addEventListener('input', () => { cp.textContent = nm.value ? 'Payment note: Player fees for ' + nm.value : 'Type the player\'s name to build the payment note.'; });
  const card = o => h('div', {class: 'card'}, h('span', {class: 'tag blue'}, o.amount), h('h3', {style: 'margin-top:8px'}, o.title), h('p', {}, o.desc),
    o.kind === 'sponsor' ? h('p', {}, h('a', {class: 'btn alt', href: '#contact'}, 'Reach out to an org member'), okUrl(o.link) ? link('Sponsor online', o.link) : null) : (okUrl(o.link) || !ca.enabled) ? link(o.kind === 'fees' ? 'Pay fees' : 'Give ' + (o.amount === 'Any' ? '' : o.amount), o.link) : h('a', {class: 'btn', href: '#cashapp-pay', onclick: e => { e.preventDefault(); document.getElementById('cashapp-pay').scrollIntoView({behavior: 'smooth'}); }}, 'Pay with Cash App'));
  return h('section', {class: 'page'}, h('div', {class: 'wrap'}, h('h2', {}, 'Support'), h('p', {class: 'lede'}, su.intro),
    su.showProgress && su.goal ? h('div', {class: 'card', style: 'border-top-color:var(--blue)'}, h('h3', {}, su.headline),
      h('div', {style: 'background:#e3e9ff;border-radius:99px;height:18px;overflow:hidden;margin:10px 0 6px', role: 'img', 'aria-label': pct + ' percent of goal'}, h('div', {style: 'width:' + pct + '%;height:100%;background:var(--orange)'})),
      h('p', {class: 'mute'}, '$' + su.raised.toLocaleString() + ' raised of $' + su.goal.toLocaleString() + ' goal')) : null,
    h('div', {class: 'cards'}, opts.map(card)),
    ca.enabled ? h('div', {class: 'card', id: 'cashapp-pay', style: 'border-top-color:var(--blue);margin-top:18px'}, h('h3', {}, 'Pay with Cash App'),
      h('p', {}, tagOk ? 'Scan the code or tap the button, then type the payment note below.' : 'Scan the code with your phone camera or the Cash App scanner, then type the payment note below.'),
      ca.qr ? h('img', {src: ca.qr, alt: 'Cash App QR code for All United Inc.', style: 'width:220px;max-width:100%;display:block;margin:10px 0;border-radius:10px'}) : null,
      tagOk ? h('p', {}, h('strong', {}, ca.tag)) : null,
      tagOk ? h('a', {class: 'btn', href: 'https://cash.app/' + ca.tag}, 'Open Cash App') : null,
      h('p', {class: 'mute'}, 'In the note, write what it is for, such as "Season sponsor" or "Player fees for (name)". We send receipts by hand for now.')) : null,
    opts.some(o => o.kind === 'fees') ? h('div', {class: 'finder'}, h('h3', {}, 'Paying for a specific player?'), h('p', {class: 'mute'}, 'Add the player\'s name to your payment so we can credit the right season.'),
      h('label', {for: 'pn'}, 'Player name', nm), cp,
      h('button', {class: 'btn alt', type: 'button', style: 'margin-top:10px', onclick: async () => { try { await navigator.clipboard.writeText('Player fees for ' + nm.value); note.textContent = 'Copied. Paste it in the payment note.'; } catch { note.textContent = 'Copy not available. Type the note by hand.'; } }}, 'Copy payment note'), note) : null,
    su.sponsors.length ? [h('h3', {style: 'margin:26px 0 10px'}, 'Our sponsors'), h('div', {class: 'facts'}, su.sponsors.map(s => h('span', {}, s)))] : null,
    h('p', {class: 'note'}, su.receiptNote), h('p', {class: 'mute'}, 'Gifts to the general fund or season sponsorships are decided by All United, which assigns help to players who need it. Money paid for a named player\'s own fees is a fee, not a gift, and may not be tax-deductible. Ask a tax professional.')));
}

function pgUpdates(){
  return h('section', {class: 'page'}, h('div', {class: 'wrap'}, h('h2', {}, 'Updates'), S.updates.slice().sort((a, b) => b.date.localeCompare(a.date)).map(updCard)));
}

function pgSpotlight(){
  return h('section', {class: 'page'}, h('div', {class: 'wrap'}, h('h2', {}, 'Player spotlight'),
    h('p', {class: 'mute'}, 'Featured with a parent or guardian\'s permission.'),
    h('div', {class: 'cards'}, S.spotlight.map(p => h('div', {class: 'card'},
      p.photo ? h('img', {src: p.photo, alt: p.name, style: 'width:100%;border-radius:6px;margin-bottom:8px'}) : h('div', {class: 'ph', style: 'border-radius:6px;margin-bottom:8px'}, 'Photo coming soon'),
      h('h3', {}, p.name), h('p', {class: 'mute'}, p.detail), h('p', {}, p.story))))));
}

function lightbox(items, start){
  let i = start; const dlg = h('dialog', {class: 'lb', 'aria-label': 'Photo viewer'}); const stage = h('div', {class: 'stage'});
  function show(){
    const g = items[i]; stage.replaceChildren(g.type === 'video' && !okUrl(g.src) ? h('video', {src: g.src, controls: true, autoplay: true, style: 'max-width:100%;max-height:78vh'}) : h('img', {src: g.src, alt: g.caption || ''}),
      h('div', {class: 'bar'}, h('button', {class: 'chip', onclick: () => { i = (i + items.length - 1) % items.length; show(); }}, 'Prev'), h('span', {}, g.caption || ''), h('button', {class: 'chip', onclick: () => { i = (i + 1) % items.length; show(); }}, 'Next'), h('button', {class: 'chip', onclick: () => dlg.close()}, 'Close')));
  }
  dlg.append(stage); dlg.addEventListener('close', () => dlg.remove());
  dlg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { i = (i + 1) % items.length; show(); } if (e.key === 'ArrowLeft') { i = (i + items.length - 1) % items.length; show(); } });
  document.body.append(dlg); show(); dlg.showModal();
}
function pgGallery(){
  const media = S.gallery.filter(g => !(g.type === 'video' && okUrl(g.src)));
  return h('section', {class: 'page'}, h('div', {class: 'wrap'}, h('h2', {}, 'Gallery'), h('p', {class: 'lede'}, 'Tap a photo to open it. Use the arrow keys or the buttons to move through.'),
    h('div', {class: 'gal'}, S.gallery.map(g => g.type === 'video' && okUrl(g.src)
      ? h('a', {href: g.src, target: '_blank', rel: 'noopener', style: 'text-decoration:none'}, h('div', {class: 'ph', style: 'border-radius:10px'}, 'Watch video: ' + (g.caption || '')))
      : h('button', {type: 'button', 'aria-label': 'Open ' + (g.caption || 'photo'), onclick: () => lightbox(media, media.indexOf(g))}, g.type === 'video' ? h('div', {class: 'ph'}, 'Video') : h('img', {src: g.src, alt: g.caption || 'Action photo', loading: 'lazy'}), h('span', {}, g.caption || '')))),
    h('div', {class: 'card', style: 'margin-top:22px'}, h('h3', {}, 'Photographers and videographers'), h('p', {}, 'Send your best action shots and clips. An organizer picks what goes in the gallery.'), link('Upload photos and videos', S.links.photoUpload))));
}

function pgForms(){
  const L = S.links;
  return h('section', {class: 'page'}, h('div', {class: 'wrap'}, h('h2', {}, 'Forms and rules'),
    h('div', {class: 'cards'},
      h('div', {class: 'card'}, h('h3', {}, '7v7 registration'), h('p', {}, 'For players who made the team. $250 per player, non-refundable. Zorts fee is separate.'),
        link('Registration form', L.registerForm), link('Pay registration fee', L.payment), link('Zorts', L.zorts, 'btn alt'),
        h('p', {class: 'mute'}, 'Register only after your player makes the team.'))),
    h('h3', {style: 'margin:18px 0 8px'}, 'Agreements and policies'),
    S.policies.map(p => h('details', {id: 'p-' + p.id}, h('summary', {}, p.title), p.body.map(t => h('p', {}, t)), p.link ? h('p', {}, link('Open the letter', L[p.link], 'btn alt')) : null)),
    h('p', {class: 'note'}, 'Policy text is a draft for the organization to approve. Please have a qualified person review the waiver and conduct policy before parents sign.')));
}

function pgRecruit(){
  const list = S.profiles.filter(p => p.consent && p.classYear);
  const head = [h('h2', {}, 'Recruiting'),
    h('p', {}, 'Profiles for All United high school players. For contact, call the coach below. We do not publish players\' phone numbers or addresses.'),
    h('div', {class: 'cards'}, h('div', {class: 'card'}, h('h3', {}, 'Coach contact'), S.org.contacts.map(contactLine), h('p', {}, h('a', {href: 'scouts.html'}, 'Open the scout quick list (bookmark it)'))))];
  const real = list.filter(p => !/PLACEHOLDER/.test(p.name));
  const cards = (real.length ? real : list).map(p => h('div', {class: 'card prof'},
    h('h3', {}, p.name), h('p', {}, h('span', {class: 'tag blue'}, 'Class of ' + p.classYear), h('span', {class: 'tag'}, p.sport)),
    h('p', {}, [p.positions, p.school].filter(Boolean).join(' · ')), h('p', {class: 'mute'}, [p.height, p.weight, p.gpa && 'GPA ' + p.gpa].filter(Boolean).join(' · ')),
    p.note ? h('p', {}, p.note) : null,
    h('p', {class: 'links'}, [['Hudl', p.hudl], ['MaxPreps', p.maxpreps], ['Film', p.film]].filter(([, u]) => okUrl(u)).map(([n, u]) => h('a', {class: 'btn alt', href: u, target: '_blank', rel: 'noopener'}, n)),
      p.socialApproved ? Object.entries(p.social || {}).filter(([, u]) => okUrl(u)).map(([n, u]) => h('a', {href: u, target: '_blank', rel: 'noopener'}, n)) : null)));
  return h('section', {class: 'page'}, h('div', {class: 'wrap'}, head, h('div', {class: 'cards'}, cards.length ? cards : h('p', {}, 'Profiles coming soon.'))));
}

function pgMore(){
  const items = [['about','About us','Who we are, our mission and our co-founders'], ...(S.support.enabled ? [['support','Support','Donate, sponsor a season or pay a player\'s fees']] : []), ['updates','Updates','News and announcements'],['spotlight','Player spotlight','Players we are proud of'],['gallery','Gallery','Photos and video'],['forms','Forms and rules','Registration, commitment and conduct'],['players.html','Player portal','For registered players and families'],['scouts.html','Scout quick list','Bookmark for recruiters']];
  return h('section', {class: 'page'}, h('div', {class: 'wrap'}, h('h2', {}, 'More'), h('div', {class: 'cards'}, items.map(([k, t, d]) => h('a', {class: 'card', href: k.includes('.') ? k : '#' + k, style: 'text-decoration:none;color:inherit'}, h('h3', {}, t), h('p', {class: 'mute'}, d))))));
}

/* ---------- routing ---------- */
function route(){
  document.querySelectorAll('dialog.lb').forEach(d => d.close());
  const raw = location.hash.slice(1) || 'home', [name, sub] = raw.split(/-(.+)/);
  const pages = {about: pgAbout, support: pgSupport, home: pgHome, sports: () => pgSports(sub), calendar: pgCalendar, updates: pgUpdates, spotlight: pgSpotlight, gallery: pgGallery, forms: pgForms, recruit: pgRecruit, more: pgMore};
  const key = pages[name] ? name : 'home';
  view.replaceChildren(...[].concat(pages[key]()));
  const bnav = MORE_GROUP[key] ? 'more' : key;
  document.querySelectorAll('.bnav a').forEach(a => a.dataset.k === bnav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.querySelectorAll('.dnav a').forEach(a => a.dataset.k === key ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  document.title = (key === 'home' ? '' : key[0].toUpperCase() + key.slice(1) + ' | ') + S.org.name;
  if (raw === 'contact') document.getElementById('contact')?.scrollIntoView(); else scrollTo({top: 0, behavior: 'instant'});
}
if (S.support.enabled) DESK.splice(DESK.length - 1, 0, ['support', 'Support']);
document.getElementById('dnav').append(...DESK.map(([k, l]) => h('a', {href: k.includes('.') ? k : '#' + k, 'data-k': k}, l)));
document.getElementById('bnav').append(...NAV.map(([k, l, i]) => { const a = h('a', {href: '#' + k, 'data-k': k}, l); const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.innerHTML = ICONS[i]; a.prepend(s); return a; }));
const foot = document.getElementById('foot');
foot.append(h('p', {class: 'big', style: 'font-size:2rem'}, S.org.tagline), h('p', {}, S.org.name + ' - ' + S.org.city + '.'));
if (S.org.ein) foot.append(h('p', {}, 'EIN ' + S.org.ein));
addEventListener('hashchange', route); route();
