(async () => {
const N = wpApiSettings.nonce, LOG = [], H = { 'X-WP-Nonce': N, 'Content-Type': 'application/json' };
const RAW = 'https://raw.githubusercontent.com/resslerversicherung-sketch/projekte-ressler/tmp-info2/';
const raw = async f => (await fetch(RAW + f + '?x=' + Date.now())).text();
const sleep = ms => new Promise(r => setTimeout(r, ms));
for (const [id, f] of [[107739, 'hl-phv2.html'], [107740, 'hl-kombi2.html'], [107753, 'hl-bhv2.html']]) {
  const html = await raw(f); await sleep(900);
  const p = await (await fetch('/wp-json/wp/v2/pages/' + id + '?context=edit&_fields=meta', { headers: H })).json();
  const d = JSON.parse(p.meta._elementor_data); const w = a => a.forEach(e => { if (e.id === '57da3fe') e.settings.html = html; if (e.elements) w(e.elements); }); w(d);
  await sleep(900); const r = await fetch('/wp-json/wp/v2/pages/' + id + '?_fields=id', { method: 'POST', headers: H, body: JSON.stringify({ meta: { _elementor_data: JSON.stringify(d) } }) }); LOG.push(id + ' ' + r.status);
}
window.__OUT5 = LOG.join('\n');
})().catch(e => { window.__OUT5 = 'ERR ' + e.message; });
