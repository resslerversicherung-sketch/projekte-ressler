(async () => {
const N = wpApiSettings.nonce, LOG = [], H = { 'X-WP-Nonce': N, 'Content-Type': 'application/json' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const save = async (id, body) => { await sleep(900); const r = await fetch('/wp-json/wp/v2/pages' + (id ? '/' + id : '') + '?_fields=id,link', { method: 'POST', headers: H, body: JSON.stringify(body) }); const j = await r.json(); LOG.push((id || 'NEW') + ' ' + r.status + ' ' + (j.link || JSON.stringify(j).slice(0, 90)).replace('https://nemetorszagibiztositas.hu/', '')); return j; };
const get = async id => { await sleep(900); return (await fetch('/wp-json/wp/v2/pages/' + id + '?context=edit&_fields=meta,title', { headers: H })).json(); };
const findSlug = async s => { await sleep(700); const j = await (await fetch('/wp-json/wp/v2/pages?slug=' + s + '&_fields=id&status=publish,draft', { headers: H })).json(); return j[0] && j[0].id; };
const redirect = async (from, to) => { if (await findSlug(from)) return; await save(null, { title: 'Átirányítás', slug: from, status: 'publish', content: '<!-- wp:html --><script>location.replace("/' + to + '/"+location.search+location.hash);</script><p style="text-align:center;padding:40px"><a href="/' + to + '/">Tovább &rarr;</a></p><!-- /wp:html -->' }); };
/* 1. Értékelés live: alte Seiten -> -regi, neues Workspace übernimmt alte Adresse */
for (const s of ['ertekelesi-oldal-automatikus-kalkulator', 'ertekelesi-oldal-automatikus-kalkulator-minden-mas']) { const id = await findSlug(s); if (id && id !== 107832) await save(id, { slug: s + '-regi', title: 'RÉGI – ' + s }); }
await save(107830, { slug: 'szerzodes-mappa', title: 'Szerződés-mappa' });
/* 2. Workspaces: MINTA weg, Mappa-Basis live, Laufzeit 1–5 */
const WS = [107417, 107418, 107579, 107741, 107742, 107754, 107832];
for (const id of WS) {
  const p = await get(id); const d = JSON.parse(p.meta._elementor_data);
  const w = a => a.forEach(e => { const st = e.settings || {}; if (typeof st.html === 'string') { st.html = st.html.replace(/\s*<div class="sbw-mn">[^<]*<\/div>/, '').replace('szerzodes-mappa-minta-q3m8/', 'szerzodes-mappa/').replace(/ ?\(MINTA\)/g, '')
    .replace('<option value="1">1 éves</option><option value="3">3 éves</option><option value="5">5 éves</option>', '<option value="1">1 éves</option><option value="2">2 éves</option><option value="3">3 éves</option><option value="4">4 éves</option><option value="5">5 éves</option>'); if (st._title) st._title = st._title.replace(' (MINTA)', ''); } if (e.elements) w(e.elements); });
  w(d);
  const body = { meta: { _elementor_data: JSON.stringify(d) }, title: p.title.raw.replace(/\s*\((minta|MINTA)\)/g, '').trim() };
  if (id === 107832) { body.slug = 'ertekelesi-oldal-automatikus-kalkulator'; body.title = 'Értékelés + aláírt szerződés workspace'; }
  await save(id, body);
}
/* 3. Weiterleitungen alter Muster-Adressen */
const R = [['felelossegbiztositas-ajanlat-minta-q3m8', 'felelossegbiztositas-ajanlat'], ['lakas-felelossegbiztositas-ajanlat-minta-q3m8', 'lakas-felelossegbiztositas-ajanlat'], ['vallalkozoi-felelossegbiztositas-ajanlat-minta-q3m8', 'vallalkozoi-felelossegbiztositas-ajanlat'], ['hazbiztositas-ajanlat-minta-q3m8', 'hazbiztositas-ajanlat'], ['lakasbiztositas-ajanlat-minta-q3m8', 'lakasbiztositas-ajanlat'],
  ['felelossegbiztositas-workspace-minta-q3m8', 'felelosseg-biztositas-workspace-automatikus-kalkulator'], ['lakas-felelossegbiztositas-workspace-minta-q3m8', 'lakas-felelosseg-biztositas-workspace-automatikus-kalkulator'], ['vallalkozoi-felelossegbiztositas-workspace-minta-q3m8', 'ceg-felelosseg-biztositas-workspace-automatikus-kalkulator'], ['hazbiztositas-workspace-minta-q3m8', 'hazbiztositas-workspace-automatikus-kalkulator'], ['lakasbiztositas-workspace-minta-q3m8', 'lakasbiztositas-workspace-automatikus-kalkulator'],
  ['hazbiztositas-szerzodes-minta-q3m8', 'hazbiztositas-szerzodesi-adatok'], ['lakasbiztositas-szerzodes-minta-q3m8', 'lakasbiztositas-szerzodesi-adatok'], ['szerzodes-mappa-minta-q3m8', 'szerzodes-mappa'], ['ertekeles-workspace-minta-q3m8', 'ertekelesi-oldal-automatikus-kalkulator'], ['ertekelesi-oldal-automatikus-kalkulator-minden-mas', 'ertekelesi-oldal-automatikus-kalkulator']];
for (const [a, b] of R) await redirect(a, b);
window.__OUT = LOG.join('\n');
})().catch(e => { window.__OUT = 'ERR ' + e.message; });
