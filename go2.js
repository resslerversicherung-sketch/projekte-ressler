(async () => {
const N = wpApiSettings.nonce, LOG = [], H = { 'X-WP-Nonce': N, 'Content-Type': 'application/json' };
const RAW = 'https://raw.githubusercontent.com/resslerversicherung-sketch/projekte-ressler/tmp-info2/';
const raw = async f => (await fetch(RAW + f + '?x=' + Date.now())).text();
const sleep = ms => new Promise(r => setTimeout(r, ms));
const get = async id => { await sleep(900); return (await fetch('/wp-json/wp/v2/pages/' + id + '?context=edit&_fields=id,template,meta', { headers: H })).json(); };
const save = async (id, body) => { await sleep(900); const r = await fetch('/wp-json/wp/v2/pages' + (id ? '/' + id : '') + '?_fields=id,link', { method: 'POST', headers: H, body: JSON.stringify(body) }); const j = await r.json(); LOG.push((id || 'NEW') + ' ' + r.status + ' ' + (j.link || JSON.stringify(j).slice(0, 100))); return j; };
const setW = (raw, wid, html) => { const d = JSON.parse(raw); const w = a => a.forEach(e => { if (e.id === wid) e.settings.html = html; if (e.elements) w(e.elements); }); w(d); return JSON.stringify(d); };
const [phv, bhv, mappa, wsb] = await Promise.all(['phv-info2.html', 'bhv-info2.html', 'mappa.html', 'ws-body.html'].map(raw));
const lak = '<style>.lk{font-family:Poppins,sans-serif;max-width:860px;margin:0 auto;padding:26px 16px 0;box-sizing:border-box}.lk h2{font-size:22px;font-weight:700;text-align:center;margin:0 0 14px}.lk-p{display:flex;flex-wrap:wrap;gap:6px}.lk-p span{background:#F3F3F5;border-radius:999px;padding:6px 10px;font-size:12.5px}.lk-pdf{display:flex;flex-direction:column;gap:8px;margin:14px 0 0}.lk-pdf a{display:block;text-align:center;background:#831939;color:#fff !important;border-radius:50px;padding:12px 18px;font-weight:600;font-size:14.5px;text-decoration:none !important}.lk-pdf a.de{background:#fff;color:#831939 !important;border:1.5px solid #831939}@media(min-width:768px){.lk h2{font-size:28px}.lk-pdf{flex-direction:row;justify-content:center}.lk-pdf a{min-width:280px}}</style><div class="lk"><h2>🏠 Röviden a lakásbiztosításról</h2><div class="lk-p"><span>🔥 Tűz</span><span>💧 Vezetékes víz</span><span>🌪️ Vihar, jégeső</span><span>🔓 Betörés, rablás</span><span>✨ Újraértéken térít</span><span>🚚 Költözéskor veled jön</span></div><div class="lk-pdf"><a href="https://nemetorszagibiztositas.hu/wp-content/uploads/2026/12/ERGO_Lakasbiztositas_HU.pdf" target="_blank" rel="noopener">🇭🇺 Lakás tájékoztató (PDF)</a><a class="de" href="https://nemetorszagibiztositas.hu/wp-content/uploads/2026/12/ERGO_Hausrat_Broschuere_DE.pdf" target="_blank" rel="noopener">🇩🇪 ERGO Hausrat brosúra</a></div></div>';
for (const [id, html] of [[107739, phv], [107740, lak + '\n' + phv], [107753, bhv + '\n<div class="sb-ph">' + phv + '</div>']]) {
  const p = await get(id); await save(id, { meta: { _elementor_data: setW(p.meta._elementor_data, '4cb1f6a', html) } });
}
/* Vertragsmappe (Muster) + Workspace (Muster) */
const tpl = (await get(107415)).template;
const page = async (title, slug, html) => {
  const pg = await save(null, { title, slug, status: 'publish', template: tpl, meta: { _elementor_edit_mode: 'builder', _elementor_template_type: 'wp-page', _elementor_data: '[]' } });
  const data = [{ id: Math.random().toString(16).slice(2, 9), elType: 'widget', widgetType: 'html', settings: { html: html.split('PIDX').join(String(pg.id)) }, elements: [] }];
  await save(pg.id, { meta: { _elementor_data: JSON.stringify(data) } }); return pg.id;
};
const m = await page('Szerződés-mappa (minta)', 'szerzodes-mappa-minta-q3m8', mappa);
const wsSrc = JSON.parse((await get(107417)).meta._elementor_data)[0].settings.html;
const style = wsSrc.slice(0, wsSrc.indexOf('</style>') + 8).replace(/page-id-107417/g, 'page-id-PIDX').replace(/<!--[^>]*-->/, '<!-- Vertragsmappe + Bewertung workspace (MINTA) -->');
const w = await page('Értékelés + szerződés workspace (minta)', 'ertekeles-workspace-minta-q3m8', style + '\n' + wsb);
window.__OUT = LOG.join('\n') + '\nIDS ' + m + ' ' + w;
})().catch(e => { window.__OUT = 'ERR ' + e.message; });
