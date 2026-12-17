(async () => {
const N = wpApiSettings.nonce, LOG = [], H = { 'X-WP-Nonce': N, 'Content-Type': 'application/json' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SEL = '\n      <div class="sbw-full"><label for="sbw-cc">📋 Másolat (visszahívás) – kinek menjen info?</label><select id="sbw-cc"><option value="">Nincs (alapértelmezett)</option><option value="ressler_in@mtm.callcenter.hu">🇭🇺 Magyar Call center</option><option value="anruf.angebote.ergo@gmail.com">📞 Anruf Angebote</option><option value="prioritat.angebot.ergo@gmail.com">⚡ Priorität Angebot</option><option value="Anruf.notizen.ergo@gmail.com">📝 Anruf-Notizen</option><option value="aufgaben.stefan.60@gmail.com">Stefan</option><option value="Adrienn.ergo@gmail.com">Adrienn</option><option value="Csilla.aufgaben.ergo@gmail.com">Csilla</option><option value="dorina.kadas.ergo@gmail.com">Dorina</option><option value="alexandra.aufgaben.ergo@gmail.com">Alexandra</option></select><small>Csak ha kéred: a címzett megkapja az ügyféladatokat és a linket, hogy visszahívja az ügyfelet.</small></div>';
for (const id of [107417, 107418, 107579, 107741, 107742, 107754, 107832]) {
  await sleep(900);
  const p = await (await fetch('/wp-json/wp/v2/pages/' + id + '?context=edit&_fields=meta', { headers: H })).json();
  const d = JSON.parse(p.meta._elementor_data); let ok = 0;
  const w = a => a.forEach(e => { const st = e.settings || {}; if (typeof st.html === 'string' && st.html.includes('id="sbw-form"') && !st.html.includes('sbw-cc')) {
    let h = st.html.replace(/(<label for="sbw-e">[\s\S]*?<\/small><\/div>)/, '$1' + SEL);
    if (h.includes("a:''};")) h = h.replace("a:''};", "a:'',cc:val('sbw-cc')};"); else h = h.replace("v:el('sbw-v').checked?'1':''};", "v:el('sbw-v').checked?'1':'',cc:val('sbw-cc')};");
    if (h.includes('sbw-cc') && h.includes("cc:val('sbw-cc')")) { st.html = h; ok++; } } if (e.elements) w(e.elements); });
  w(d);
  await sleep(900);
  const r = await fetch('/wp-json/wp/v2/pages/' + id + '?_fields=id', { method: 'POST', headers: H, body: JSON.stringify({ meta: { _elementor_data: JSON.stringify(d) } }) });
  LOG.push(id + ' ' + r.status + ' ok:' + ok);
}
window.__OUT = LOG.join('\n');
})().catch(e => { window.__OUT = 'ERR ' + e.message; });
