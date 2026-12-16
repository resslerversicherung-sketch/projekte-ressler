(async () => {
const N = wpApiSettings.nonce, RAW = 'https://raw.githubusercontent.com/resslerversicherung-sketch/projekte-ressler/tmp-phv2/';
const raw = async f => (await fetch(RAW + f + '?x=' + Date.now())).text();
const get = async id => (await (await fetch('/wp-json/wp/v2/pages/' + id + '?context=edit&_fields=meta,title', { headers: { 'X-WP-Nonce': N } })).json());
const post = async (id, body) => { const r = await fetch('/wp-json/wp/v2/pages/' + id + '?_fields=id,link,status', { method: 'POST', headers: { 'X-WP-Nonce': N, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); return r.status + ' ' + (await r.json()).link; };
const idx = d => { const f = {}; const w = (a, p) => a.forEach((e, i) => { f[e.id] = { e, arr: a, i }; if (e.elements) w(e.elements); }); w(d); return f; };
const nid = () => Math.random().toString(16).slice(2, 9);
const clone = (f, id, after, mod) => { const o = f[id]; const c = JSON.parse(JSON.stringify(o.e)); c.id = nid(); mod(c); const pos = after ? o.arr.indexOf(after) + 1 : o.arr.indexOf(o.e) + 1; o.arr.splice(pos, 0, c); return c; };
const U = 'https://nemetorszagibiztositas.hu/wp-content/uploads/';
const PDF = { lhu: U + '2026/12/ERGO_Lakasbiztositas_HU.pdf', lde: U + '2026/12/ERGO_Hausrat_Broschuere_DE.pdf', fhu: U + '2026/12/ERGO_Felelossegbiztositas_HU.pdf', fde: U + '2026/12/ERGO_PHV_Broschuere_DE.pdf' };
const [ext, hlP, hlK, info, vid] = await Promise.all(['ext.js', 'hl-phv.html', 'hl-kombi.html', 'phv-info.html', 'vid.html'].map(raw));
const src = await get(107415), out = [];
for (const K of [{ id: 107739, k: 'phv' }, { id: 107740, k: 'lfh' }]) {
  const kom = K.k === 'lfh';
  const d = JSON.parse(src.meta._elementor_data.split('page-id-107415').join('page-id-' + K.id).split('elementor-107415').join('elementor-' + K.id));
  const f = idx(d); const S = id => f[id].e.settings;
  const lakInfo = S('4cb1f6a').html;
  S('26f7740').html = S('26f7740').html.replace("k=l-'", kom ? "k=lf-'" : "k=f-'").replace("    var id=par('a');", ext + "\n    var id=par('a');").replace('<!-- Lakásbiztosítás:', kom ? '<!-- Lakás + felelősségbiztosítás:' : '<!-- Felelősségbiztosítás:');
  S('57da3fe').html = kom ? hlK : hlP;
  const W = kom ? 'lakás- és felelősségbiztosítás' : 'felelősségbiztosítás';
  S('6c2c944').title = kom ? 'Német Lakás- és felelősségbiztosítás 🇩🇪 🇭🇺' : 'Német Felelősségbiztosítás 🇩🇪 🇭🇺';
  for (const id of ['6ac7c6d', '9169f4b']) S(id).editor = S(id).editor.replace(/lakásbiztosítás/g, W).replace(/Lakásbiztosítás/g, W.charAt(0).toUpperCase() + W.slice(1)).replace(/🏠/g, kom ? '🏠⚖️' : '⚖️');
  S('6281c1e').title = kom ? '🏠⚖️ Lakás- és felelősségbiztosítás' : '⚖️ Magánszemélyi felelősségbiztosítás';
  S('62b6683').title = kom ? '🏠 + ⚖️ Együtt' : '⚖️ Felelősségbiztosítás';
  if (kom) S('982494d').title = S('982494d').title.split('sbq-p"').join('sbq-pt"').split("sbq-p'").join("sbq-pt'");
  else S('d9e82b7').html = S('d9e82b7').html.replace(/lakásbiztosítás/g, 'felelősségbiztosítás').replace(/href="[^"]*"/, 'href="https://nemetorszagibiztositas.hu/felelossegbiztositas/"');
  const bb = f['bb935af'].e;
  const btn = (after, txt, url) => clone(f, 'bb935af', after, c => { c.settings.text = txt; c.settings.link = Object.assign({}, c.settings.link, { url, is_external: 'on' }); });
  if (kom) {
    bb.settings.text = 'Lakásbiztosítás tájékoztató 🇭🇺';
    const b1 = btn(bb, 'ERGO Hausrat Broschüre (német) 🇩🇪', PDF.lde);
    const b2 = btn(b1, 'Felelősségbiztosítás tájékoztató 🇭🇺', PDF.fhu);
    btn(b2, 'ERGO Haftpflicht Broschüre (német) 🇩🇪', PDF.fde);
  } else {
    bb.settings.text = 'Felelősségbiztosítás tájékoztató 🇭🇺'; bb.settings.link = Object.assign({}, bb.settings.link, { url: PDF.fhu, is_external: 'on' });
    btn(bb, 'ERGO Haftpflicht Broschüre (német) 🇩🇪', PDF.fde);
  }
  S('4cb1f6a').html = kom ? lakInfo + '\n' + info : info;
  clone(f, '4cb1f6a', null, c => { c.settings.html = vid; c.settings._title = 'Videók felelősségbiztosítás'; });
  S('2fc8208').link = Object.assign({}, S('2fc8208').link, { url: kom ? 'https://nemetorszagibiztositas.hu/lakasbiztositas-szerzodes-minta-q3m8/' : 'https://nemetorszagibiztositas.hu/felelossegbiztositas-online-kotes/' });
  out.push(await post(K.id, { title: (kom ? 'Lakás- és felelősségbiztosítás' : 'Felelősségbiztosítás') + ' ajánlat (minta)', slug: kom ? 'lakas-felelossegbiztositas-ajanlat-minta-q3m8' : 'felelossegbiztositas-ajanlat-minta-q3m8', status: 'publish', meta: { _elementor_data: JSON.stringify(d) } }));
}
const ws = await get(107417);
const PHVF = `<div class="sbw-sec">⚖️ Felelősségbiztosítás</div>
      <div><label for="sbw-tt">Tarifa *</label><select id="sbw-tt" data-k="tarif"><option value="s">ERGO Smart – 10 millió €</option><option value="b">ERGO Best – 50 millió €</option></select></div>
      <div><label for="sbw-cs">Ki van biztosítva? *</label><select id="sbw-cs" data-k="cs"><option value="1">Egyedülálló (Single)</option><option value="2">Pár (Duo)</option><option value="3">Család</option></select></div>
      <div class="sbw-full"><label>Modulok (Smart-nál választható – a Best-ben mind benne van)</label><div class="sbw-cks">
        <label class="sbw-ck"><input type="checkbox" class="sbw-bs" value="k">🔑 Kulcselvesztés (50.000 €-ig)</label>
        <label class="sbw-ck"><input type="checkbox" class="sbw-bs" value="f">⚖️ Követeléskiesés + jogvédelem</label>
        <label class="sbw-ck"><input type="checkbox" class="sbw-bs" value="u">✨ Új érték szerinti térítés (5.000 €-ig)</label>
      </div></div>
      `;
for (const K of [{ id: 107741, k: 'phv' }, { id: 107742, k: 'lfh' }]) {
  const kom = K.k === 'lfh';
  const d = JSON.parse(ws.meta._elementor_data.split('page-id-107417').join('page-id-' + K.id));
  const e = d[0]; let h = e.settings.html;
  const a = h.indexOf('<div class="sbw-sec">🏠 Biztosítás</div>'), z = h.indexOf('<div class="sbw-sec">💶 Díj</div>');
  h = kom ? h.slice(0, z) + PHVF + h.slice(z) : h.slice(0, a) + PHVF + h.slice(z);
  if (kom) h = h.replace('Biztosítási díj (euró) *', 'Lakásbiztosítás díja (euró) *').replace('<div class="sbw-full"><label for="sbw-mj">', '<div><label for="sbw-p2">Felelősségbiztosítás díja (euró) *</label><input type="text" id="sbw-p2" data-k="p2" placeholder="pl. 5,50" autocomplete="off"><small>Ugyanarra a fizetési gyakoriságra.</small></div>\n      <div class="sbw-full"><label for="sbw-mj">');
  h = h.replace('<h2>Lakásbiztosítás: ajánlat 🏠</h2>', kom ? '<h2>Lakás- + felelősségbiztosítás: ajánlat 🏠⚖️</h2>' : '<h2>Felelősségbiztosítás: ajánlat ⚖️</h2>')
    .replace("var PROD='lakas',PNAME='lakásbiztosítási';", kom ? "var PROD='lfh',PNAME='lakás- és felelősségbiztosítási';" : "var PROD='phv',PNAME='felelősségbiztosítási';")
    .replace('lakasbiztositas-ajanlat-minta-q3m8/', kom ? 'lakas-felelossegbiztositas-ajanlat-minta-q3m8/' : 'felelossegbiztositas-ajanlat-minta-q3m8/')
    .replace('webhook/otthon-ws-mail', 'webhook/felelosseg-ws-mail')
    .replace('if(!c){', "if(!c&&document.querySelector('.sbw-c')){")
    .replace("a:''};", "a:''};\n    [].forEach.call(document.querySelectorAll('[data-k]'),function(x){d[x.getAttribute('data-k')]=(x.value||'').replace(/\\s+/g,' ').trim();});d.bs=[].map.call(document.querySelectorAll('.sbw-bs:checked'),function(x){return x.value;}).join(',');\n    if(document.getElementById('sbw-p2')&&!d.p2){fail('A felelősségbiztosítás díja kötelező.');return;}")
    .replace('<!-- Lakásbiztosítás workspace', kom ? '<!-- Lakás+felelősség workspace' : '<!-- Felelősségbiztosítás workspace')
    .replace('(n8n otthon-ws-mail)', '(n8n felelosseg-ws-mail)');
  if (!kom) h = h.replace(/var REQ=\[[^\]]*\]\];|var REQ=\[\['cim'[^;]*;/, 'var REQ=[];');
  e.settings.html = h; e.settings._title = kom ? 'Lakás+PHV-Workspace (MINTA)' : 'PHV-Workspace (MINTA)';
  out.push(await post(K.id, { title: (kom ? 'Lakás- és felelősségbiztosítás' : 'Felelősségbiztosítás') + ' workspace (minta)', slug: kom ? 'lakas-felelossegbiztositas-workspace-minta-q3m8' : 'felelossegbiztositas-workspace-minta-q3m8', status: 'publish', meta: { _elementor_data: JSON.stringify(d) } }));
}
window.__OUT = out.join('\n');
})().catch(e => { window.__OUT = 'ERR ' + e.message; });
