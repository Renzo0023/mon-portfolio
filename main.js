/* ==========================================================================
   Portfolio « console SOC » — script principal (vanilla JS, sans dépendance)
   1. Outils          2. Langue        3. Rendu des sections   4. Dossiers (dialog)
   5. Résumé 30 s     6. Palette ⌘K    7. Thème / menu / défilement
   8. Effets (file d'alertes, compteurs, réseau)   9. Contact   10. Démarrage
   ========================================================================== */
(function () {
  'use strict';

  const S = window.SITE;
  if (!S) return;

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = root.getAttribute('lang') === 'en' ? 'en' : 'fr';

  /* 1. OUTILS ============================================================== */
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  /** Texte bilingue → chaîne dans la langue courante. */
  function t(v) {
    if (v == null) return '';
    if (typeof v === 'string' || typeof v === 'number') return String(v);
    return v[lang] != null ? v[lang] : (v.fr != null ? v.fr : '');
  }
  const ui = (k) => (S.ui[lang] && S.ui[lang][k] != null) ? S.ui[lang][k] : (S.ui.fr[k] != null ? S.ui.fr[k] : k);

  /** Création d'éléments sans innerHTML (compatible CSP, pas d'injection). */
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) {
      for (const k of Object.keys(attrs)) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else el.setAttribute(k, v === true ? '' : v);
      }
    }
    add(el, children);
    return el;
  }
  function add(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) c.forEach((x) => add(el, x));
    else if (typeof c === 'string' || typeof c === 'number') el.appendChild(document.createTextNode(String(c)));
    else el.appendChild(c);
  }
  function clear(el) { while (el && el.firstChild) el.removeChild(el.firstChild); return el; }

  const caseById = {};
  S.cases.forEach((c) => { caseById[c.id] = c; });
  const readableCases = S.cases.filter((c) => !c.light);
  const shortCode = (id) => (caseById[id] ? caseById[id].code.replace('CASE-', '') : '');

  /* 2. LANGUE ============================================================== */
  function applyStatic() {
    const d = S.ui[lang];
    $$('[data-i18n]').forEach((el) => {
      const v = d[el.getAttribute('data-i18n')];
      if (v != null) el.textContent = v;
    });
    $$('[data-i18n-attr]').forEach((el) => {
      el.getAttribute('data-i18n-attr').split(';').forEach((pair) => {
        const i = pair.indexOf(':');
        const attr = pair.slice(0, i).trim();
        const v = d[pair.slice(i + 1).trim()];
        if (v == null) return;
        if (attr === 'value') { if (!el.dataset.touched) el.value = v; }
        else el.setAttribute(attr, v);
      });
    });
    root.setAttribute('lang', lang);
    document.title = ui('meta.title');
    $$('[data-cv]').forEach((a) => a.setAttribute('href', S.contact.cv[lang]));
    const og = $('meta[property="og:locale"]');
    if (og) og.setAttribute('content', lang === 'en' ? 'en_US' : 'fr_FR');
    syncThemeButton();
    syncNavLabel();
  }

  function setLang(next) {
    if (next === lang || (next !== 'fr' && next !== 'en')) return;
    lang = next;
    try { localStorage.setItem('lang', lang); } catch (e) { /* stockage indisponible */ }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(history.state, '', url.toString());
    } catch (e) { /* file:// */ }
    applyStatic();
    renderAll(false);
    if (caseDlg.open && currentCase) renderCase(caseById[currentCase]);
    if (summaryDlg.open) renderSummary();
    if (cmdkDlg.open) renderCmdk();
    if (shotDlg.open) showShot();
  }

  /* 3. RENDU DES SECTIONS =================================================== */
  function sevLabel(sev) { return t(S.sevLabels[sev] || sev); }

  function renderAlerts(animate) {
    const feed = $('#alert-feed');
    clear(feed);
    feedTimers.forEach(clearTimeout);
    feedTimers = [];
    S.alerts.forEach((a) => {
      const c = caseById[a.case];
      const label = [sevLabel(a.sev), a.src, t(a.event), t(a.verdict), c ? c.code : ''].join(' — ');
      const verdictText = h('span', { class: 'a-verdict-text' }, animate ? ui('console.analysing') : t(a.verdict));
      const li = h('li', { class: 'alert' + (animate ? ' is-pending' : ' is-done') },
        h('a', { class: 'alert-row', href: '#case-' + a.case, 'aria-label': label },
          h('span', { class: 'a-time', 'aria-hidden': 'true' }, a.time),
          h('span', { class: 'a-sev sev-' + a.sev, 'aria-hidden': 'true' }, sevLabel(a.sev)),
          h('span', { class: 'a-src', 'aria-hidden': 'true' }, a.src),
          h('span', { class: 'a-main', 'aria-hidden': 'true' },
            h('span', { class: 'a-event' }, t(a.event)),
            h('span', { class: 'a-verdict state-' + a.state }, verdictText)
          )
        )
      );
      li._verdict = t(a.verdict);
      feed.appendChild(li);
    });
    $('#alert-count').textContent = String(S.alerts.length);
    if (animate) animateFeed();
  }

  function renderKpis() {
    const ul = clear($('#kpis'));
    S.kpis.forEach((k) => {
      const num = /^\d+$/.test(k.value);
      ul.appendChild(h('li', { class: 'kpi', 'data-reveal': '' },
        h('strong', { class: 'kpi-value' },
          h('span', { class: 'kpi-anim', 'aria-hidden': 'true', 'data-target': num ? k.value : null }, k.value),
          h('span', { class: 'visually-hidden' }, k.value)
        ),
        h('span', { class: 'kpi-label' }, t(k.label))
      ));
    });
  }

  function renderTicker() {
    const track = clear($('#ticker'));
    const items = S.ticker.concat(S.ticker); // deux copies : boucle sans couture
    items.forEach((txt) => track.appendChild(h('span', { class: 'tick' }, txt)));
  }

  function renderProfile() {
    const ol = clear($('#principles'));
    S.principles.forEach((p, i) => {
      ol.appendChild(h('li', { class: 'principle', 'data-reveal': '' },
        h('span', { class: 'principle-idx', 'aria-hidden': 'true' }, 'R' + (i + 1)),
        h('div', null,
          h('p', { class: 'principle-text' }, t(p.text)),
          h('a', { class: 'principle-src', href: '#case-' + p.case }, '↳ ' + t(p.src))
        )
      ));
    });
    const dl = clear($('#facts'));
    S.facts.forEach((f) => dl.appendChild(h('div', null, h('dt', null, t(f.k)), h('dd', null, t(f.v)))));
  }

  const PHASE_ORDER = ['recon', 'attack', 'analyze', 'verify', 'detect', 'diagnose', 'qualify', 'investigate', 'harden', 'build', 'validate', 'report'];

  function phaseStrip(c) {
    const seen = [];
    (c.steps || []).forEach((s) => { if (seen.indexOf(s.phase) === -1) seen.push(s.phase); });
    return h('ul', { class: 'phase-strip', 'aria-label': ui('case.steps') },
      seen.map((p) => h('li', { class: 'phase phase-' + p }, ui('phase.' + p))));
  }

  function renderCases() {
    const list = clear($('#case-list'));
    S.cases.filter((c) => c.featured).forEach((c) => {
      list.appendChild(h('li', { class: 'case-item', 'data-reveal': '' },
        h('article', { class: 'case-card' },
          h('div', { class: 'case-side' },
            h('span', { class: 'case-code' }, c.code),
            h('span', { class: 'case-period' }, t(c.period))
          ),
          h('div', { class: 'case-main' },
            h('p', { class: 'case-kind' }, t(c.kind)),
            h('h3', { class: 'case-title' }, h('a', { href: '#case-' + c.id, class: 'stretched' }, t(c.title))),
            h('p', { class: 'case-summary' }, t(c.summary)),
            phaseStrip(c)
          ),
          h('div', { class: 'case-metric' },
            h('strong', null, c.metric.value),
            h('span', null, t(c.metric.label)),
            h('span', { class: 'case-cta', 'aria-hidden': 'true' }, ui('cases.open') + ' →')
          )
        )
      ));
    });

    const grid = clear($('#case-grid'));
    S.cases.filter((c) => !c.featured).forEach((c) => {
      const links = [];
      if (!c.light) links.push(h('a', { class: 'tile-link', href: '#case-' + c.id }, ui('cases.read') + ' →'));
      (c.links || []).forEach((l) => links.push(
        h('a', { class: 'tile-link', href: l.href, target: '_blank', rel: 'noopener noreferrer' },
          (c.light ? ui('cases.github') + ' · ' : '') + t(l.label) + ' ↗')
      ));
      grid.appendChild(h('li', { class: 'case-tile', 'data-domain': c.domain, 'data-reveal': '' },
        h('article', null,
          h('p', { class: 'tile-meta' }, c.code + ' · ' + t(c.period)),
          h('h4', { class: 'tile-title' }, t(c.title)),
          h('p', { class: 'tile-kind' }, t(c.kind)),
          h('p', { class: 'tile-summary' }, t(c.summary)),
          h('ul', { class: 'tags' }, (c.tools || []).slice(0, 5).map((x) => h('li', null, t(x)))),
          h('div', { class: 'tile-links' }, links)
        )
      ));
    });
    renderFilters();
  }

  let currentFilter = 'all';
  function renderFilters() {
    const wrap = clear($('#filters'));
    ['all', 'offense', 'data', 'dev'].forEach((f) => {
      wrap.appendChild(h('button', {
        type: 'button', class: 'filter', 'aria-pressed': String(f === currentFilter),
        onclick: () => { currentFilter = f; renderFilters(); applyFilter(); }
      }, ui('filter.' + f)));
    });
    applyFilter();
  }
  function applyFilter() {
    $$('#case-grid .case-tile').forEach((li) => {
      li.hidden = !(currentFilter === 'all' || li.getAttribute('data-domain') === currentFilter);
    });
  }

  function renderJournal() {
    const ol = clear($('#journal'));
    S.experience.forEach((e, i) => {
      const body = h('div', { class: 'log-body' },
        h('p', { class: 'log-place' }, t(e.org) + ' · ' + t(e.place)),
        h('ul', null, e.points.map((p) => h('li', null, t(p)))),
        e.case ? h('a', { class: 'log-case', href: '#case-' + e.case }, '↳ ' + ui('journey.case') + ' ' + caseById[e.case].code) : null
      );
      const details = h('details', { class: 'log', open: i === 0 },
        h('summary', null,
          h('span', { class: 'log-time' }, e.from + ' → ' + e.to),
          h('span', { class: 'log-tag' }, t(e.tag)),
          h('span', { class: 'log-text' },
            h('strong', null, t(e.org)),
            h('span', null, t(e.role))
          ),
          h('span', { class: 'log-chevron', 'aria-hidden': 'true' }, '▸')
        ),
        body
      );
      ol.appendChild(h('li', { class: 'log-entry', 'data-reveal': '' }, details));
    });
  }

  function srcLinks(ids) {
    return (ids || []).filter((id) => caseById[id] && !caseById[id].light).map((id) =>
      h('a', { class: 'src-link', href: '#case-' + id, 'aria-label': caseById[id].code + ' — ' + t(caseById[id].title) }, shortCode(id)));
  }

  function renderSkills() {
    const wrap = clear($('#skills'));
    S.skills.forEach((g) => {
      wrap.appendChild(h('div', { class: 'skill-col', 'data-reveal': '' },
        h('h3', null, t(g.domain)),
        h('ul', null, g.items.map((it) => h('li', { class: 'skill' },
          h('span', { class: 'lvl lvl-' + it.level, 'aria-hidden': 'true' }),
          h('span', { class: 'skill-name' }, t(it.name)),
          h('span', { class: 'visually-hidden' }, ' — ' + ui('skills.' + it.level)),
          h('span', { class: 'skill-src' }, srcLinks(it.src))
        )))
      ));
    });

    const matrix = clear($('#attack-matrix'));
    S.attack.forEach((col) => {
      matrix.appendChild(h('div', { class: 'tactic', 'data-reveal': '' },
        h('h4', null, t(col.tactic)),
        h('ul', null, col.techniques.map((tq) => h('li', { class: 'technique' },
          h('a', { class: 'tq-head', href: 'https://attack.mitre.org/techniques/' + tq.id.replace('.', '/') + '/', target: '_blank', rel: 'noopener noreferrer' },
            h('span', { class: 'tq-id' }, tq.id),
            h('span', { class: 'tq-name' }, tq.name)
          ),
          h('p', { class: 'tq-seen' }, h('span', { class: 'tq-seen-k' }, ui('attack.seen') + ' : '), t(tq.seen)),
          h('span', { class: 'skill-src' }, srcLinks([tq.case]))
        )))
      ));
    });
  }

  function renderCerts() {
    const wrap = clear($('#certs'));
    S.certGroups.forEach((g) => {
      wrap.appendChild(h('h3', { class: 'subhead', 'data-reveal': '' }, t(g.title)));
      wrap.appendChild(h('ul', { class: 'cert-grid' }, g.items.map((c) => h('li', { class: 'cert', 'data-reveal': '' },
        h('img', { src: c.img, alt: '', width: '72', height: '72', loading: 'lazy' }),
        h('div', null,
          h('strong', null, t(c.name)),
          h('span', { class: 'cert-meta' }, c.issuer + ' · ' + t(c.date)),
          c.url
            ? h('a', { class: 'cert-verify', href: c.url, target: '_blank', rel: 'noopener noreferrer' },
                h('span', { class: 'check', 'aria-hidden': 'true' }, '✓'), ' ' + ui('certs.verify') + ' ↗')
            : h('span', { class: 'cert-verify is-static' }, ui('certs.attestation'))
        )
      ))));
    });
    wrap.appendChild(h('p', { class: 'learning-line', 'data-reveal': '' },
      h('span', { class: 'lvl lvl-learning', 'aria-hidden': 'true' }),
      h('strong', null, ui('certs.learning') + ' : '), S.learning.map(t).join(' · ')));

    const edu = clear($('#education'));
    S.education.forEach((e) => edu.appendChild(h('li', { class: 'edu', 'data-reveal': '' },
      h('span', { class: 'edu-years' }, t(e.years)),
      h('strong', null, t(e.school)),
      h('span', null, t(e.degree)),
      h('span', { class: 'edu-place' }, t(e.place))
    )));

    const langs = clear($('#languages'));
    S.languages.forEach((l) => langs.appendChild(h('li', { class: 'lang', 'data-reveal': '' },
      h('span', { class: 'lang-name' }, t(l.name)),
      h('span', { class: 'meter', 'aria-hidden': 'true' }, [1, 2, 3, 4, 5].map((n) => h('i', { class: n <= l.value ? 'on' : '' }))),
      h('span', { class: 'lang-level' }, t(l.level))
    )));
  }

  function renderAll(animate) {
    renderAlerts(animate);
    renderKpis();
    renderTicker();
    renderProfile();
    renderCases();
    renderJournal();
    renderSkills();
    renderCerts();
    armReveals(!animate);
    if (animate) armCounters(); else $$('.kpi-anim').forEach((el) => { el.textContent = el.getAttribute('data-target') || el.textContent; });
  }

  /* 4. DOSSIERS (dialog) ==================================================== */
  const caseDlg = $('#case-dialog');
  let currentCase = null;
  let pushedCase = false;     // vrai si l'ouverture a ajouté une entrée d'historique
  let closingFromPop = false; // fermeture déclenchée par le bouton « précédent »
  let caseOpener = null;

  function cellNode(v) {
    if (v && typeof v === 'object' && 'v' in v) return h('span', { class: 'status-badge st-' + v.s }, t(v.v));
    return t(v);
  }

  function evidenceNode(ev) {
    const fig = h('figure', { class: 'evidence evidence-' + ev.type });
    fig.appendChild(h('figcaption', null, t(ev.caption)));
    if (ev.type === 'code') {
      fig.appendChild(h('pre', { class: 'code', tabindex: '0' }, h('code', null, ev.text)));
    } else if (ev.type === 'table') {
      fig.appendChild(h('div', { class: 'table-wrap', tabindex: '0' },
        h('table', null,
          h('thead', null, h('tr', null, ev.head.map((x) => h('th', { scope: 'col' }, t(x))))),
          h('tbody', null, ev.rows.map((r) => h('tr', null, r.map((cell, i) =>
            i === 0 ? h('th', { scope: 'row' }, cellNode(cell)) : h('td', null, cellNode(cell))))))
        )));
    } else if (ev.type === 'bars') {
      const max = Math.max.apply(null, ev.rows.map((r) => Math.max.apply(null, r.values)));
      const table = h('table', { class: 'bars' },
        h('thead', null, h('tr', null, h('th', { scope: 'col' }, ''), ev.series.map((s, i) => h('th', { scope: 'col' }, h('span', { class: 'swatch swatch-' + i, 'aria-hidden': 'true' }), t(s))))),
        h('tbody', null, ev.rows.map((r) => h('tr', null,
          h('th', { scope: 'row' }, h('span', { class: 'sev-dot sev-' + r.sev, 'aria-hidden': 'true' }), t(r.label)),
          r.values.map((v, i) => {
            const bar = h('span', { class: 'bar bar-' + i });
            bar.style.setProperty('--w', (max ? (v / max) * 100 : 0) + '%');
            return h('td', null, h('span', { class: 'bar-cell' }, bar, h('span', { class: 'bar-num' }, String(v))));
          })
        )))
      );
      fig.appendChild(h('div', { class: 'table-wrap' }, table));
    } else if (ev.type === 'shots') {
      fig.appendChild(h('ul', { class: 'shots' + (ev.pair ? ' shots-pair' : '') }, ev.items.map((s, i) =>
        h('li', null, h('button', { type: 'button', class: 'shot', onclick: () => openShot(ev.items, i) },
          h('img', { src: 'assets/shots/' + s.src + '-thumb.webp', alt: t(s.alt || s.cap), loading: 'lazy', decoding: 'async' }),
          h('span', { class: 'shot-label' }, t(s.cap)))))));
    }
    return fig;
  }

  /* Visionneuse de captures (au-dessus de la fenêtre du dossier). */
  const shotDlg = $('#shot-dialog');
  let shotList = null;
  let shotIdx = 0;

  function showShot() {
    const s = shotList[shotIdx];
    const img = $('#shot-img');
    img.src = 'assets/shots/' + s.src + '.webp';
    img.alt = t(s.alt || s.cap);
    $('#shot-cap').textContent = t(s.cap);
    $('#shot-count').textContent = (shotIdx + 1) + ' / ' + shotList.length;
    $('#shot-prev').disabled = shotIdx <= 0;
    $('#shot-next').disabled = shotIdx >= shotList.length - 1;
  }
  function openShot(list, i) {
    shotList = list;
    shotIdx = i;
    showShot();
    if (!shotDlg.open) shotDlg.showModal();
    $('#shot-close').focus();
  }
  function stepShot(delta) {
    const n = shotIdx + delta;
    if (!shotList || n < 0 || n >= shotList.length) return;
    shotIdx = n;
    showShot();
  }
  shotDlg.addEventListener('click', (e) => { if (e.target === shotDlg || e.target.closest('.shot-figure')) shotDlg.close(); });
  shotDlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); stepShot(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); stepShot(1); }
  });
  $('#shot-close').addEventListener('click', () => shotDlg.close());
  $('#shot-prev').addEventListener('click', () => stepShot(-1));
  $('#shot-next').addEventListener('click', () => stepShot(1));

  function section(titleKey, ...content) {
    return h('section', { class: 'cd-section' }, h('h3', { class: 'cd-h' }, ui(titleKey)), content);
  }

  function renderCase(c) {
    const body = clear($('#case-body'));
    $('#case-dialog-code').textContent = c.code + ' · ' + t(c.period);

    body.appendChild(h('header', { class: 'cd-head' },
      h('p', { class: 'cd-kind' }, t(c.kind)),
      h('h2', { id: 'case-title', class: 'cd-title' }, t(c.title)),
      c.status ? h('p', { class: 'cd-status' }, h('span', { class: 'cd-status-k' }, ui('case.status')), h('span', { class: 'cd-status-v' }, t(c.status))) : null,
      h('p', { class: 'cd-summary' }, t(c.summary))
    ));

    if (c.role) body.appendChild(h('section', { class: 'cd-section cd-role' }, h('h3', { class: 'cd-h' }, ui('case.role')), h('p', null, t(c.role))));
    if (c.context) body.appendChild(section('case.context', h('p', null, t(c.context))));

    if (c.steps && c.steps.length) {
      body.appendChild(section('case.steps', h('ol', { class: 'steps' }, c.steps.map((s, i) =>
        h('li', { class: 'step phase-' + s.phase },
          h('span', { class: 'step-idx', 'aria-hidden': 'true' }, String(i + 1).padStart(2, '0')),
          h('div', null,
            h('p', { class: 'step-top' }, h('span', { class: 'phase phase-' + s.phase }, ui('phase.' + s.phase)), h('strong', null, t(s.title))),
            h('p', null, t(s.text))
          )
        )))));
    }

    if (c.evidence && c.evidence.length) body.appendChild(section('case.evidence', c.evidence.map(evidenceNode)));
    if (c.results && c.results.length) body.appendChild(section('case.results', h('ul', { class: 'checks' }, c.results.map((r) => h('li', null, t(r))))));
    if (c.limits && c.limits.length) body.appendChild(section('case.limits', h('ul', { class: 'limits' }, c.limits.map((r) => h('li', null, t(r))))));
    if (c.lessons) body.appendChild(section('case.lessons', h('blockquote', { class: 'lesson' }, t(c.lessons))));

    if (c.attack && c.attack.length) {
      const names = {};
      S.attack.forEach((col) => col.techniques.forEach((tq) => { names[tq.id] = tq.name; }));
      body.appendChild(section('case.attack', h('ul', { class: 'tags tags-attack' }, c.attack.map((id) =>
        h('li', null, h('a', { href: 'https://attack.mitre.org/techniques/' + id.replace('.', '/') + '/', target: '_blank', rel: 'noopener noreferrer' },
          h('span', { class: 'tq-id' }, id), names[id] ? ' ' + names[id] : ''))))));
    }
    if (c.tools && c.tools.length) body.appendChild(section('case.tools', h('ul', { class: 'tags' }, c.tools.map((x) => h('li', null, t(x))))));

    body.appendChild(section('case.links', (c.links && c.links.length)
      ? h('ul', { class: 'cd-links' }, c.links.map((l) => h('li', null, h('a', { class: 'btn btn-ghost btn-sm', href: l.href, target: '_blank', rel: 'noopener noreferrer' }, 'GitHub · ' + t(l.label) + ' ↗'))))
      : h('p', { class: 'muted' }, c.noRepo ? t(c.noRepo) : ui('case.private'))));

    const idx = readableCases.indexOf(c);
    $('#case-prev').disabled = idx <= 0;
    $('#case-next').disabled = idx >= readableCases.length - 1;
  }

  function openCase(id, push) {
    const c = caseById[id];
    if (!c || c.light) return;
    if (!caseDlg.open) caseOpener = document.activeElement;
    if (summaryDlg.open) { summaryDlg.close(); }
    if (cmdkDlg.open) { cmdkDlg.close(); }
    currentCase = id;
    renderCase(c);
    if (push) {
      const hash = '#case-' + id;
      if (caseDlg.open && pushedCase) history.replaceState({ case: id }, '', hash);
      else { history.pushState({ case: id }, '', hash); pushedCase = true; }
    }
    if (!caseDlg.open) {
      caseDlg.showModal();
      root.classList.add('modal-open');
    }
    caseDlg.scrollTop = 0;
    $('#case-body').scrollTop = 0;
    $('#case-close').focus();
  }

  function stepCase(delta) {
    const idx = readableCases.findIndex((c) => c.id === currentCase);
    const next = readableCases[idx + delta];
    if (!next) return;
    currentCase = next.id;
    renderCase(next);
    try { history.replaceState({ case: next.id }, '', '#case-' + next.id); } catch (e) { /* file:// */ }
    caseDlg.scrollTop = 0;
  }

  caseDlg.addEventListener('close', () => {
    if (shotDlg.open) shotDlg.close();
    root.classList.remove('modal-open');
    currentCase = null;
    if (closingFromPop) { closingFromPop = false; }
    else if (location.hash.indexOf('#case-') === 0) {
      if (pushedCase) history.back();
      else history.replaceState(null, '', location.pathname + location.search);
    }
    pushedCase = false;
    if (caseOpener && document.contains(caseOpener)) caseOpener.focus();
    caseOpener = null;
  });
  caseDlg.addEventListener('click', (e) => { if (e.target === caseDlg) caseDlg.close(); });
  $('#case-close').addEventListener('click', () => caseDlg.close());
  $('#case-prev').addEventListener('click', () => stepCase(-1));
  $('#case-next').addEventListener('click', () => stepCase(1));
  caseDlg.addEventListener('keydown', (e) => {
    if (e.target.closest('input, textarea')) return;
    if (e.key === 'ArrowLeft') stepCase(-1);
    if (e.key === 'ArrowRight') stepCase(1);
  });

  function hashCase() {
    const m = /^#case-([\w-]+)$/.exec(location.hash);
    return m && caseById[m[1]] && !caseById[m[1]].light ? m[1] : null;
  }
  window.addEventListener('popstate', () => {
    const id = hashCase();
    if (id) { pushedCase = false; openCase(id, false); }
    else if (caseDlg.open) { closingFromPop = true; caseDlg.close(); }
  });

  // Tout lien interne #case-… ouvre le dossier correspondant.
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#case-"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const id = a.getAttribute('href').slice(6);
    if (!caseById[id] || caseById[id].light) return;
    e.preventDefault();
    openCase(id, true);
  });

  /* 5. RÉSUMÉ 30 S ========================================================== */
  const summaryDlg = $('#summary-dialog');

  function renderSummary() {
    const body = clear($('#summary-body'));
    const cert = [];
    S.certGroups.forEach((g) => g.items.forEach((c) => cert.push(t(c.name))));
    body.append(
      h('header', { class: 'sm-head' },
        h('img', { src: 'assets/photo.jpg', alt: '', width: '72', height: '72' }),
        h('div', null,
          h('p', { class: 'sm-kicker' }, ui('summary.title')),
          h('h2', { id: 'summary-title' }, 'Nabonswendé Regis Epiphane ZONGO'),
          h('p', { class: 'sm-role' }, ui('hero.role'))
        ),
        h('button', { type: 'button', class: 'ctrl sm-close', 'aria-label': ui('summary.close'), onclick: () => summaryDlg.close() }, '✕')
      ),
      h('section', null, h('h3', null, ui('summary.seek')), h('p', null, ui('summary.seekValue'))),
      h('section', null, h('h3', null, ui('summary.proofs')),
        h('ol', { class: 'sm-proofs' }, S.summaryProofs.map((p) => h('li', null,
          h('a', { href: '#case-' + p.case }, h('span', { class: 'sm-code' }, caseById[p.case].code), ' ', t(p.text)))))),
      h('section', null, h('h3', null, ui('summary.stages')),
        h('ul', { class: 'sm-stages' }, S.experience.map((e) => h('li', null,
          h('span', { class: 'sm-date' }, e.from.slice(0, 7)), h('strong', null, t(e.org)), h('span', null, t(e.role)))))),
      h('section', null, h('h3', null, ui('summary.skills')),
        h('ul', { class: 'tags' }, (lang === 'en' ? S.summarySkillsEn : S.summarySkills).map((s) => h('li', null, s)))),
      h('section', null, h('h3', null, ui('summary.certs')), h('p', { class: 'sm-certs' }, cert.join(' · '))),
      h('div', { class: 'sm-actions' },
        h('a', { class: 'btn btn-primary btn-sm', href: S.contact.cv[lang], download: true }, ui('cv.download') + ' ↓'),
        h('a', { class: 'btn btn-ghost btn-sm', href: 'mailto:' + S.contact.email }, ui('summary.email')),
        h('a', { class: 'btn btn-ghost btn-sm', href: S.contact.linkedin, target: '_blank', rel: 'noopener noreferrer' }, 'LinkedIn ↗'),
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', onclick: () => window.print() }, ui('summary.print'))
      )
    );
  }

  function openSummary() {
    renderSummary();
    if (cmdkDlg.open) cmdkDlg.close();
    if (!summaryDlg.open) { summaryDlg.showModal(); root.classList.add('modal-open', 'print-summary'); }
    const btn = $('.sm-close', summaryDlg);
    if (btn) btn.focus();
  }
  summaryDlg.addEventListener('close', () => root.classList.remove('modal-open', 'print-summary'));
  summaryDlg.addEventListener('click', (e) => { if (e.target === summaryDlg) summaryDlg.close(); });
  $('#summary-open').addEventListener('click', openSummary);
  $('#summary-open-hero').addEventListener('click', openSummary);

  /* 6. PALETTE DE COMMANDES ================================================= */
  const cmdkDlg = $('#cmdk');
  const cmdkInput = $('#cmdk-input');
  const cmdkList = $('#cmdk-list');
  let cmdkItems = [];
  let cmdkActive = 0;
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  $('#cmdk-kbd').textContent = isMac ? '⌘ K' : 'Ctrl K';

  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  function goTo(sel) {
    cmdkDlg.close();
    const el = $(sel);
    if (el) {
      el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      history.replaceState(history.state, '', sel);
    }
  }

  function buildCmdkItems() {
    const nav = [['#profil', 'nav.profile'], ['#dossiers', 'nav.cases'], ['#parcours', 'nav.journey'], ['#competences', 'nav.skills'], ['#certifications', 'nav.certs'], ['#contact', 'nav.contact']]
      .map(([sel, k]) => ({ group: 'cmdk.groupNav', label: ui(k), hint: sel, run: () => goTo(sel) }));
    const cases = readableCases.map((c) => ({ group: 'cmdk.groupCases', label: c.code + ' — ' + t(c.title), hint: (c.tools || []).slice(0, 4).map(t).join(' '), run: () => openCase(c.id, true) }));
    const isDark = root.getAttribute('data-theme') === 'dark';
    const actions = [
      { label: ui('summary.aria'), run: openSummary },
      { label: isDark ? ui('theme.toLight') : ui('theme.toDark'), run: () => { cmdkDlg.close(); toggleTheme(); } },
      { label: ui('lang.aria'), run: () => { cmdkDlg.close(); setLang(lang === 'fr' ? 'en' : 'fr'); } },
      { label: ui('cv.download'), run: () => { cmdkDlg.close(); const a = h('a', { href: S.contact.cv[lang], download: true }); document.body.appendChild(a); a.click(); a.remove(); } },
      { label: ui('contact.copy'), run: () => { cmdkDlg.close(); copyEmail(); } },
      { label: 'GitHub ↗', run: () => { cmdkDlg.close(); window.open(S.contact.github, '_blank', 'noopener'); } },
      { label: 'LinkedIn ↗', run: () => { cmdkDlg.close(); window.open(S.contact.linkedin, '_blank', 'noopener'); } },
      { label: 'Credly ↗', run: () => { cmdkDlg.close(); window.open(S.contact.credly, '_blank', 'noopener'); } }
    ].map((a) => Object.assign({ group: 'cmdk.groupActions', hint: '' }, a));
    return nav.concat(cases, actions);
  }

  function renderCmdk() {
    const q = norm(cmdkInput.value.trim());
    const tokens = q.split(/\s+/).filter(Boolean);
    cmdkItems = buildCmdkItems().filter((it) => {
      const hay = norm(it.label + ' ' + it.hint);
      return tokens.every((tk) => hay.indexOf(tk) !== -1);
    });
    cmdkActive = Math.min(cmdkActive, Math.max(0, cmdkItems.length - 1));
    clear(cmdkList);
    if (!cmdkItems.length) {
      cmdkList.appendChild(h('li', { class: 'cmdk-empty', role: 'presentation' }, ui('cmdk.empty')));
      cmdkInput.removeAttribute('aria-activedescendant');
      return;
    }
    let lastGroup = null;
    cmdkItems.forEach((it, i) => {
      if (it.group !== lastGroup) {
        cmdkList.appendChild(h('li', { class: 'cmdk-group', role: 'presentation' }, ui(it.group)));
        lastGroup = it.group;
      }
      cmdkList.appendChild(h('li', {
        id: 'cmdk-opt-' + i, role: 'option', class: 'cmdk-item', 'aria-selected': String(i === cmdkActive),
        onclick: () => it.run(),
        onmousemove: () => { if (cmdkActive !== i) { cmdkActive = i; syncCmdkActive(); } }
      }, h('span', null, it.label), it.hint && it.group === 'cmdk.groupNav' ? h('span', { class: 'cmdk-hint-inline' }, it.hint) : null));
    });
    syncCmdkActive();
  }
  function syncCmdkActive() {
    $$('.cmdk-item', cmdkList).forEach((li) => li.setAttribute('aria-selected', String(li.id === 'cmdk-opt-' + cmdkActive)));
    const act = $('#cmdk-opt-' + cmdkActive);
    if (act) { cmdkInput.setAttribute('aria-activedescendant', act.id); act.scrollIntoView({ block: 'nearest' }); }
  }
  function openCmdk() {
    if (caseDlg.open || summaryDlg.open) return;
    cmdkInput.value = '';
    cmdkActive = 0;
    renderCmdk();
    cmdkDlg.showModal();
    root.classList.add('modal-open');
    cmdkInput.focus();
  }
  cmdkDlg.addEventListener('close', () => root.classList.remove('modal-open'));
  cmdkDlg.addEventListener('click', (e) => { if (e.target === cmdkDlg) cmdkDlg.close(); });
  cmdkInput.addEventListener('input', () => { cmdkActive = 0; renderCmdk(); });
  cmdkInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); cmdkActive = (cmdkActive + 1) % Math.max(1, cmdkItems.length); syncCmdkActive(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); cmdkActive = (cmdkActive - 1 + cmdkItems.length) % Math.max(1, cmdkItems.length); syncCmdkActive(); }
    else if (e.key === 'Enter') { e.preventDefault(); const it = cmdkItems[cmdkActive]; if (it) it.run(); }
  });
  $('#cmdk-open').addEventListener('click', openCmdk);
  document.addEventListener('keydown', (e) => {
    const typing = e.target.closest && e.target.closest('input, textarea, select, [contenteditable]');
    if ((e.ctrlKey || e.metaKey) && (e.key || '').toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdkDlg.open) cmdkDlg.close(); else openCmdk();
    } else if (e.key === '/' && !typing && !caseDlg.open && !summaryDlg.open && !cmdkDlg.open) {
      e.preventDefault();
      openCmdk();
    }
  });

  /* 7. THÈME, MENU, DÉFILEMENT ============================================== */
  const themeBtn = $('#theme-toggle');
  function syncThemeButton() {
    const dark = root.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', dark ? ui('theme.toLight') : ui('theme.toDark'));
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#070b14' : '#f4f6fa');
  }
  function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) { /* stockage indisponible */ }
    syncThemeButton();
    net.refreshColors();
  }
  themeBtn.addEventListener('click', toggleTheme);
  $('#lang-toggle').addEventListener('click', () => setLang(lang === 'fr' ? 'en' : 'fr'));

  const nav = $('#main-nav');
  const navToggle = $('#nav-toggle');
  function syncNavLabel() { navToggle.setAttribute('aria-label', nav.classList.contains('is-open') ? ui('nav.close') : ui('nav.open')); }
  function closeNav() { nav.classList.remove('is-open'); navToggle.setAttribute('aria-expanded', 'false'); syncNavLabel(); }
  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(open));
    syncNavLabel();
  });
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeNav(); navToggle.focus(); } });
  document.addEventListener('click', (e) => { if (nav.classList.contains('is-open') && !nav.contains(e.target) && !navToggle.contains(e.target)) closeNav(); });
  window.matchMedia('(min-width: 1081px)').addEventListener('change', (e) => { if (e.matches) closeNav(); });

  const header = $('#site-header');
  const progress = $('#scroll-progress');
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = $$('#main-nav a');
  if ('IntersectionObserver' in window) {
    const byId = {};
    navLinks.forEach((a) => { byId[a.getAttribute('href').slice(1)] = a; });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => a.removeAttribute('aria-current'));
        const link = byId[en.target.id];
        if (link) link.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach((s) => io.observe(s));
  }

  /* Apparition au défilement, avec léger décalage entre voisins. */
  let revealIO = null;
  function armReveals(immediate) {
    const items = $$('[data-reveal]:not(.is-visible)');
    if (immediate || reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    if (!revealIO) {
      revealIO = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target;
          const sib = el.parentElement ? Array.from(el.parentElement.children).filter((x) => x.hasAttribute('data-reveal')) : [];
          const i = Math.max(0, sib.indexOf(el));
          el.style.transitionDelay = Math.min(i, 6) * 60 + 'ms';
          el.classList.add('is-visible');
          revealIO.unobserve(el);
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    }
    items.forEach((el) => revealIO.observe(el));
  }

  /* 8. EFFETS =============================================================== */
  let feedTimers = [];
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*<>/=+';

  function scramble(el, finalText, duration) {
    if (reduceMotion) { el.textContent = finalText; return; }
    const start = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - start) / duration);
      const n = Math.floor(finalText.length * p);
      let out = finalText.slice(0, n);
      for (let i = n; i < finalText.length; i++) {
        out += finalText[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = finalText;
    }
    requestAnimationFrame(frame);
  }

  function animateFeed() {
    const rows = $$('#alert-feed .alert');
    if (reduceMotion) {
      rows.forEach((li) => { li.classList.remove('is-pending'); li.classList.add('is-done'); $('.a-verdict-text', li).textContent = li._verdict; });
      return;
    }
    rows.forEach((li, i) => {
      const base = 500 + i * 850;
      feedTimers.push(setTimeout(() => { li.classList.remove('is-pending'); li.classList.add('is-analysing'); }, base));
      feedTimers.push(setTimeout(() => {
        li.classList.remove('is-analysing');
        li.classList.add('is-done');
        scramble($('.a-verdict-text', li), li._verdict, 520);
      }, base + 750));
    });
  }

  function armCounters() {
    const els = $$('.kpi-anim[data-target]');
    if (reduceMotion || !('IntersectionObserver' in window)) return;
    els.forEach((el) => { el.textContent = '0'; });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        io.unobserve(el);
        const target = parseInt(el.getAttribute('data-target'), 10);
        const start = performance.now();
        const dur = 1100;
        (function step(now) {
          const p = Math.min(1, (now - start) / dur);
          el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(step);
        })(start);
      });
    }, { threshold: 0.6 });
    els.forEach((el) => io.observe(el));
  }

  /* Réseau du hero : paquets qui circulent ; les paquets hostiles (rouges)
     sont stoppés en route et signalés par une onde verte « bloqué ». */
  const net = (function () {
    const canvas = $('#hero-net');
    const hero = $('.hero');
    const ctx = canvas.getContext('2d');
    let w = 0, hgt = 0, dpr = 1, nodes = [], edges = [], packets = [], bursts = [];
    let running = false, visible = true, raf = 0, last = 0, spawnAcc = 0;
    let col = {};

    function refreshColors() {
      const cs = getComputedStyle(root);
      col = {
        node: cs.getPropertyValue('--net-node').trim(),
        edge: cs.getPropertyValue('--net-edge').trim(),
        pkt: cs.getPropertyValue('--accent').trim(),
        bad: cs.getPropertyValue('--crit').trim(),
        ok: cs.getPropertyValue('--ok').trim()
      };
      if (!running) draw();
    }

    function layout() {
      const r = hero.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; hgt = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(hgt * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(18, Math.min(56, Math.round((w * hgt) / 26000)));
      nodes = [];
      // grille perturbée : répartition régulière, aspect organique
      const cols = Math.ceil(Math.sqrt(count * (w / hgt)));
      const rows = Math.ceil(count / cols);
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          nodes.push({
            x: ((i + 0.5) / cols) * w + (Math.random() - 0.5) * (w / cols) * 0.7,
            y: ((j + 0.5) / rows) * hgt + (Math.random() - 0.5) * (hgt / rows) * 0.7,
            r: 1.2 + Math.random() * 1.6
          });
        }
      }
      edges = [];
      const key = {};
      nodes.forEach((n, i) => {
        nodes.map((m, j) => ({ j, d: (m.x - n.x) ** 2 + (m.y - n.y) ** 2 }))
          .filter((o) => o.j !== i).sort((a, b) => a.d - b.d).slice(0, 2)
          .forEach((o) => {
            const k = Math.min(i, o.j) + ':' + Math.max(i, o.j);
            if (!key[k]) { key[k] = 1; edges.push([i, o.j]); }
          });
      });
      packets = []; bursts = [];
      draw();
    }

    function spawn() {
      if (!edges.length) return;
      const e = edges[(Math.random() * edges.length) | 0];
      const flip = Math.random() < 0.5;
      const hostile = Math.random() < 0.16;
      packets.push({ a: flip ? e[1] : e[0], b: flip ? e[0] : e[1], p: 0, v: 0.25 + Math.random() * 0.35, hostile, stop: hostile ? 0.45 + Math.random() * 0.3 : 1 });
    }

    function draw() {
      ctx.clearRect(0, 0, w, hgt);
      ctx.lineWidth = 1;
      ctx.strokeStyle = col.edge;
      ctx.beginPath();
      edges.forEach(([i, j]) => { ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); });
      ctx.stroke();
      ctx.fillStyle = col.node;
      nodes.forEach((n) => { ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill(); });
      packets.forEach((k) => {
        const A = nodes[k.a], B = nodes[k.b];
        const x = A.x + (B.x - A.x) * k.p, y = A.y + (B.y - A.y) * k.p;
        ctx.fillStyle = k.hostile ? col.bad : col.pkt;
        ctx.beginPath(); ctx.arc(x, y, k.hostile ? 2.6 : 2, 0, Math.PI * 2); ctx.fill();
      });
      bursts.forEach((b) => {
        ctx.strokeStyle = col.ok;
        ctx.globalAlpha = Math.max(0, 1 - b.t);
        ctx.beginPath(); ctx.arc(b.x, b.y, 3 + b.t * 22, 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = 1;
      });
    }

    function tick(now) {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      spawnAcc += dt;
      if (spawnAcc > 0.22 && packets.length < 26) { spawnAcc = 0; spawn(); }
      packets = packets.filter((k) => {
        k.p += k.v * dt;
        if (k.p >= k.stop) {
          if (k.hostile) {
            const A = nodes[k.a], B = nodes[k.b];
            bursts.push({ x: A.x + (B.x - A.x) * k.stop, y: A.y + (B.y - A.y) * k.stop, t: 0 });
          }
          return false;
        }
        return true;
      });
      bursts = bursts.filter((b) => (b.t += dt * 1.4) < 1);
      draw();
      if (running) raf = requestAnimationFrame(tick);
    }

    function start() { if (running || reduceMotion || !visible || document.hidden) return; running = true; last = 0; raf = requestAnimationFrame(tick); }
    function stop() { running = false; cancelAnimationFrame(raf); }

    function init() {
      refreshColors();
      layout();
      let rt = 0;
      window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(layout, 150); });
      if ('IntersectionObserver' in window) {
        new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) start(); else stop(); }).observe(hero);
      }
      document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
      start();
    }
    return { init, refreshColors };
  })();

  /* 9. CONTACT ============================================================== */
  const copyStatus = $('#copy-status');
  function copyEmail() {
    const email = S.contact.email;
    const done = (ok) => {
      copyStatus.textContent = ok ? ui('contact.copied') : ui('contact.copyFail') + email;
      clearTimeout(copyEmail._t);
      copyEmail._t = setTimeout(() => { copyStatus.textContent = ''; }, 3500);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(email).then(() => done(true), () => done(false));
    } else {
      done(false);
    }
  }
  $('#copy-email').addEventListener('click', copyEmail);

  const form = $('#ticket-form');
  $('#tk-subject').addEventListener('input', (e) => { e.target.dataset.touched = '1'; });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const name = form.elements.name.value.trim();
    const org = form.elements.org.value.trim();
    const subject = form.elements.subject.value.trim();
    const message = form.elements.message.value.trim();
    const body = message + '\n\n— ' + name + (org ? ' (' + org + ')' : '');
    window.location.href = 'mailto:' + S.contact.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });

  /* 10. DÉMARRAGE =========================================================== */
  $('#year').textContent = String(new Date().getFullYear());
  applyStatic();
  renderAll(true);
  onScroll();
  net.init();

  const landing = hashCase();
  if (landing) { pushedCase = false; openCase(landing, false); }
})();
