(async () => {
const N = wpApiSettings.nonce, LOG = [];
const H = { 'X-WP-Nonce': N, 'Content-Type': 'application/json' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const get = async id => { await sleep(900); return (await fetch('/wp-json/wp/v2/pages/' + id + '?context=edit&_fields=id,slug,title,template,meta,status', { headers: H })).json(); };
const save = async (id, body) => { await sleep(900); const r = await fetch('/wp-json/wp/v2/pages' + (id ? '/' + id : '') + '?_fields=id,link,slug', { method: 'POST', headers: H, body: JSON.stringify(body) }); const j = await r.json(); LOG.push((id || 'NEW') + ' ' + r.status + ' ' + (j.link || JSON.stringify(j).slice(0, 120))); return j; };
const idx = d => { const f = {}; const w = a => a.forEach(e => { f[e.id] = { e, arr: a }; if (e.elements) w(e.elements); }); w(d); return f; };
const nid = () => Math.random().toString(16).slice(2, 9);
const U = 'https://nemetorszagibiztositas.hu/', UP = U + 'wp-content/uploads/2026/12/';
const fa = s => s.replace(/"/g, '&quot;');

/* ---------- 1. Abschlussseiten bauen (aus BU-Vertrag 107580) ---------- */
const bu = await get(107580);
const T = (id, label, req, ph) => ({ _id: 'f' + id, custom_id: id, field_label: label, field_type: 'text', width: '100', required: req ? 'true' : '', placeholder: ph || '' });
const SEL = (id, label, opts, req) => ({ _id: 'f' + id, custom_id: id, field_label: label, field_type: 'select', width: '100', required: req === false ? '' : 'true', field_options: opts.join('\n') });
const TA = (id, label) => ({ _id: 'f' + id, custom_id: id, field_label: label, field_type: 'textarea', width: '100' });
const W = (f, w) => Object.assign(f, { width: String(w) });
let stepN = 0; const STEP = () => ({ _id: 's' + (++stepN), custom_id: 'field_s' + stepN, field_label: '', field_type: 'step', width: '100' });
const buF = JSON.parse(bu.meta._elementor_data); const bf = idx(buF); const BFORM = bf['e918abc'].e.settings;
const pick = id => JSON.parse(JSON.stringify(BFORM.form_fields.find(x => x.custom_id === id)));
const YN = ['Nem', 'Igen'];
const COMMON_END = () => [
  STEP(), T('kezdes', 'Kívánt biztosítási kezdet 📅', true, 'pl. 01.02.2027'),
  SEL('elozo', 'Volt már Önnek ilyen biztosítása? 🔁', YN), T('elozo_bizt', 'Korábbi biztosító neve'), T('elozo_szam', 'Korábbi kötvényszám (ha tudja)'),
  SEL('karok', 'Volt az elmúlt 5 évben ilyen kára? ⚠️', YN), TA('karok_r', 'Mikor, mi történt, mekkora volt a kár?'),
  STEP(), pick('szla_nev'), pick('iban'), pick('levonas'),
  STEP(), pick('email'), pick('tel'), pick('adatved'), pick('reklam')];
const ADDR = lbl => { const a = pick('utca'); if (lbl) a.field_label = lbl; return [a, pick('hsz'), pick('irsz'), pick('varos')]; };
const PROD = [
  { key: 'phv', name: 'Felelősségbiztosítás', de: 'Privathaftpflicht', pre: 'felelossegbiztositas', og: 107757, ogu: UP + 'og-felelosseg.jpg', offer: 107739,
    hero: '⚖️ ERGO magánszemélyi felelősségbiztosítás', bul: '✅ Akár 50 millió € biztosítási összeg · ✅ Világszerte érvényes · ✅ Magyar nyelvű ügyintézés',
    fields: () => { stepN = 0; return [STEP(), pick('nev'), pick('szul'), STEP(), ...ADDR(), STEP(), SEL('csalad', 'Ki legyen biztosítva? 👥', ['Csak én (Single)', 'Én + házastárs / élettárs (Duo)', 'Család (gyermekekkel)']), TA('tarsak', 'Biztosított társ(ak) neve és születési dátuma (ha van)'), ...COMMON_END()]; } },
  { key: 'lfh', name: 'Lakás- és felelősségbiztosítás', de: 'Hausrat + Privathaftpflicht', pre: 'lakas-felelossegbiztositas', og: 107758, ogu: UP + 'og-lakas-felelosseg.jpg', offer: 107740,
    hero: '🏠⚖️ ERGO lakás- + felelősségbiztosítás', bul: '✅ Újraértéken térítés · ✅ Akár 50 millió € felelősségi összeg · ✅ Magyar nyelvű ügyintézés',
    fields: () => { stepN = 0; return [STEP(), pick('nev'), pick('szul'), STEP(), ...ADDR(), STEP(), SEL('lakelt', 'A biztosított lakás címe eltér a lakcímétől? 🏠', YN), T('lak_cim', 'A biztosított lakás címe'), W(T('lak_m2', 'Lakóterület (m²)', true, 'pl. 65'), 50), W(SEL('emelet', 'Lakás helye', ['Földszint', 'Emelet', 'Családi ház']), 50),
      STEP(), SEL('csalad', 'Ki legyen biztosítva a felelősségbiztosításban? 👥', ['Csak én (Single)', 'Én + házastárs / élettárs (Duo)', 'Család (gyermekekkel)']), TA('tarsak', 'Biztosított társ(ak) neve és születési dátuma (ha van)'), ...COMMON_END()]; } },
  { key: 'bhv', name: 'Vállalkozói felelősségbiztosítás', de: 'Betriebshaftpflicht', pre: 'vallalkozoi-felelossegbiztositas', og: 107759, ogu: UP + 'og-vallalkozoi.jpg', offer: 107753,
    hero: '🏢 ERGO vállalkozói felelősségbiztosítás', bul: '✅ 3 / 5 / 10 millió € · ✅ Ágazatra szabott védelem · ✅ Magyar nyelvű ügyintézés',
    fields: () => { stepN = 0; return [STEP(), T('ceg', 'Cég / vállalkozás neve 🏢', true), SEL('forma', 'Jogi forma', ['Egyéni vállalkozó (Einzelunternehmen)', 'GmbH', 'UG', 'GbR', 'Egyéb']), STEP(), pick('nev'), pick('szul'), STEP(), ...ADDR('Cég címe – utca'),
      STEP(), T('tevekenyseg', 'Pontos tevékenység 🧰', true, 'pl. festés-mázolás, fodrászat'), W(T('alapitas', 'Alapítás éve', false, 'pl. 2021'), 50), W(SEL('alkalmazott', 'Alkalmazottak száma', ['0', '1–2', '3–5', '6–10', '10 felett']), 50), T('forgalom', 'Éves forgalom kb. (€)', true, 'pl. 80.000'), T('adoszam', 'Adószám / USt-IdNr. (ha van)'),
      SEL('magan', 'Kéri a magánszemélyi felelősségbiztosítást is? ⚖️', YN, false), ...COMMON_END()]; } },
];
const DE = { nev: 'Name', szul: 'Geburtsdatum', utca: 'Straße', hsz: 'Hausnr.', irsz: 'PLZ', varos: 'Ort', csalad: 'Versicherte Personen', tarsak: 'Mitversicherte', lakelt: 'Risikoort abweichend', lak_cim: 'Risikoadresse', lak_m2: 'Wohnfläche m²', emelet: 'Lage', ceg: 'Firma', forma: 'Rechtsform', tevekenyseg: 'Tätigkeit', alapitas: 'Gründungsjahr', alkalmazott: 'Mitarbeiter', forgalom: 'Jahresumsatz €', adoszam: 'Steuer-Nr./USt-IdNr.', magan: 'PHV dazu', kezdes: 'Gewünschter Beginn', elozo: 'Vorversicherung', elozo_bizt: 'Vorversicherer', elozo_szam: 'Vorvertrags-Nr.', karok: 'Vorschäden 5 J.', karok_r: 'Schadenbeschreibung', szla_nev: 'Kontoinhaber', iban: 'IBAN', levonas: 'Abbuchung', email: 'E-Mail', tel: 'Telefon', reklam: 'Werbeeinwilligung' };
const NEWC = {};
for (const P of PROD) {
  const d = JSON.parse(bu.meta._elementor_data.split('page-id-107580').join('page-id-PIDX').split('elementor-107580').join('elementor-PIDX'));
  const f = idx(d); const S = f['e918abc'].e.settings;
  S.form_fields = P.fields(); S.pafe_conditional_logic_form_list = [];
  S.form_name = P.name + ' szerződéskötés';
  const rows = S.form_fields.filter(x => x.field_type !== 'step' && x.custom_id !== 'adatved').map(x => '<tr><td style="padding:4px 10px;color:#666">' + (DE[x.custom_id] || x.custom_id) + '</td><td style="padding:4px 10px"><b>[field id="' + x.custom_id + '"]</b></td></tr>').join('');
  S.email_subject = 'Neuer Abschluss ' + P.de + ' – [field id="nev"]';
  S.email_content = '<div style="font-family:Arial,sans-serif"><h2 style="color:#831939">Neuer Online-Abschluss: ' + P.de + '</h2><table style="border-collapse:collapse;font-size:14px">' + rows + '</table><p style="font-size:12px;color:#888">Quelle: ' + U + P.pre + '-szerzodesi-adatok/</p></div>';
  S.email_content_2 = String(S.email_content_2).replace(/[Mm]unkaképtelenségi biztosítás(i|od|odat|odra|ra|t|unk)?/g, (m, suf) => P.name.toLowerCase() + (suf || '')).replace(/ERGO BU/g, 'ERGO');
  S.email_subject_2 = P.name + ' – adatait megkaptuk ✅';
  const hero = f['c2989df'].e.settings;
  hero.html = hero.html.replace(/Munkaképtelenségi biztosítás · online szerződéskötés/, P.name + ' · online szerződéskötés').replace(' és az egészségi kérdéseket – kb. 5 perc', ' – kb. 3 perc')
    .replace(/<div class="pcard"[\s\S]*?<\/div>\n<\/div><\/section>/, '<div class="pcard" style="margin-top:16px;text-align:left"><span class="eb" style="margin:0">' + P.hero + '</span><p class="ry" style="margin-top:6px">' + P.bul + '</p></div>\n</div></section>');
  if (f['6a82ec6']) f['6a82ec6'].e.settings.editor = '<p class="p1"><b>⚠️ Figyelem</b></p><p class="p1">Kérjük, adatait pontosan adja meg – a szerződést ezek alapján készítjük el az ERGO-nál. Kérdés esetén hívjon minket: +49 8122 2285225. Az elállási határidő 30 nap a kötvény kézhezvételétől számítva ⏳</p>';
  const js = f['83264e7'].e.settings;
  js.html = js.html.replace("var DEP={orvos:['orvos_nev','orvos_cim']};\n  for(var n=1;n<=5;n++){DEP['v'+n]=['b','m','p','gy','h'].map(function(k){return k+n;});}", "var DEP={elozo:['elozo_bizt','elozo_szam'],karok:['karok_r'],lakelt:['lak_cim']};");
  const pg = await save(null, { title: P.name + ' szerződési adatok', slug: P.pre + '-szerzodesi-adatok', status: 'publish', template: bu.template, featured_media: P.og, meta: { _elementor_edit_mode: 'builder', _elementor_template_type: 'wp-page', _elementor_data: '{}' } });
  NEWC[P.key] = pg.id;
  const dd = JSON.stringify(d).split('PIDX').join(String(pg.id)).split(U + P.pre + '-szerzodesi-adatok/').join(U + pg.slug + '/');
  await save(pg.id, { meta: { _elementor_data: dd } });
}

/* ---------- 2. Live schalten: Slugs, MINTA, Links ---------- */
const findSlug = async s => { await sleep(700); const j = await (await fetch('/wp-json/wp/v2/pages?slug=' + s + '&_fields=id&status=publish,draft', { headers: H })).json(); return j[0] && j[0].id; };
const OLD = { phv: 'felelosseg-biztositas-workspace-automatikus-kalkulator', lfh: 'lakas-felelosseg-biztositas-workspace-automatikus-kalkulator', bhv: 'ceg-felelosseg-biztositas-workspace-automatikus-kalkulator', haz: 'hazbiztositas-workspace-automatikus-kalkulator', lakas: 'lakasbiztositas-workspace-automatikus-kalkulator' };
const SET = [
  { k: 'phv', offer: 107739, ws: 107741, oldOffer: 'felelossegbiztositas-ajanlat-minta-q3m8', newOffer: 'felelossegbiztositas-ajanlat', oldWs: 'felelossegbiztositas-workspace-minta-q3m8', contract: NEWC.phv },
  { k: 'lfh', offer: 107740, ws: 107742, oldOffer: 'lakas-felelossegbiztositas-ajanlat-minta-q3m8', newOffer: 'lakas-felelossegbiztositas-ajanlat', oldWs: 'lakas-felelossegbiztositas-workspace-minta-q3m8', contract: NEWC.lfh },
  { k: 'bhv', offer: 107753, ws: 107754, oldOffer: 'vallalkozoi-felelossegbiztositas-ajanlat-minta-q3m8', newOffer: 'vallalkozoi-felelossegbiztositas-ajanlat', oldWs: 'vallalkozoi-felelossegbiztositas-workspace-minta-q3m8', contract: NEWC.bhv },
  { k: 'haz', offer: 107416, ws: 107418, oldOffer: 'hazbiztositas-ajanlat-minta-q3m8', newOffer: 'hazbiztositas-ajanlat', oldWs: 'hazbiztositas-workspace-minta-q3m8', contract: 107420, oldC: 'hazbiztositas-szerzodes-minta-q3m8', newC: 'hazbiztositas-szerzodesi-adatok', de: UP + 'ERGO_Wohngebaeude_Broschuere_DE.pdf', deT: 'ERGO Wohngebäude Broschüre (német) 🇩🇪' },
  { k: 'lakas', offer: 107415, ws: 107417, oldOffer: 'lakasbiztositas-ajanlat-minta-q3m8', newOffer: 'lakasbiztositas-ajanlat', oldWs: 'lakasbiztositas-workspace-minta-q3m8', contract: 107419, oldC: 'lakasbiztositas-szerzodes-minta-q3m8', newC: 'lakasbiztositas-szerzodesi-adatok', de: UP + 'ERGO_Hausrat_Broschuere_DE.pdf', deT: 'ERGO Hausrat Broschüre (német) 🇩🇪' },
];
const REP = [];
for (const s of SET) {
  const oldId = await findSlug(OLD[s.k]);
  s.newWs = oldId ? OLD[s.k] : s.oldWs.replace('-minta-q3m8', '');
  if (oldId) await save(oldId, { slug: OLD[s.k] + '-regi', title: 'RÉGI – ' + OLD[s.k] });
  REP.push([s.oldOffer, s.newOffer], [s.oldWs, s.newWs]);
  if (s.oldC) REP.push([s.oldC, s.newC]);
}
REP.push(['lakasbiztositas-szerzodes-minta-q3m8', 'lakasbiztositas-szerzodesi-adatok']);
const fix = (raw, s, isOffer) => {
  REP.forEach(([a, b]) => { raw = raw.split(a).join(b); });
  const d = JSON.parse(raw); const f = idx(d);
  Object.values(f).forEach(({ e }) => { const st = e.settings || {}; if (typeof st.html === 'string') st.html = st.html.replace(/\s*<div class="sbw-mn">[^<]*<\/div>/, '').replace(/ ?\(MINTA\)/g, ''); if (st._title) st._title = st._title.replace(' (MINTA)', ''); });
  if (isOffer && s.contract && f['2fc8208']) { const lk = f['2fc8208'].e.settings; lk.link = Object.assign({}, lk.link, { url: U + (s.newC || ({ phv: 'felelossegbiztositas', lfh: 'lakas-felelossegbiztositas', bhv: 'vallalkozoi-felelossegbiztositas' }[s.k] + '-szerzodesi-adatok')) + '/' }); }
  if (isOffer && s.de && f['bb935af'] && !raw.includes(s.de)) { const b = f['bb935af']; const c = JSON.parse(JSON.stringify(b.e)); c.id = nid(); c.settings.text = s.deT; c.settings.link = Object.assign({}, c.settings.link, { url: s.de, is_external: 'on' }); b.arr.splice(b.arr.indexOf(b.e) + 1, 0, c); }
  return JSON.stringify(d);
};
for (const s of SET) {
  for (const [id, isOffer, slug] of [[s.offer, true, s.newOffer], [s.ws, false, s.newWs], [s.contract, false, s.newC]]) {
    if (!id) continue;
    const p = await get(id);
    const body = { meta: { _elementor_data: fix(p.meta._elementor_data, s, isOffer) }, title: p.title.raw.replace(/\s*\((minta|MINTA)\)/g, '').trim() };
    if (slug) body.slug = slug;
    await save(id, body);
  }
}
/* ---------- 3. Rank Math Vorschaubilder ---------- */
const OG = [[107739, 107757, 'og-felelosseg.jpg'], [107741, 107757, 'og-felelosseg.jpg'], [NEWC.phv, 107757, 'og-felelosseg.jpg'], [107740, 107758, 'og-lakas-felelosseg.jpg'], [107742, 107758, 'og-lakas-felelosseg.jpg'], [NEWC.lfh, 107758, 'og-lakas-felelosseg.jpg'], [107753, 107759, 'og-vallalkozoi.jpg'], [107754, 107759, 'og-vallalkozoi.jpg'], [NEWC.bhv, 107759, 'og-vallalkozoi.jpg']];
for (const [id, mid, fn] of OG) {
  await sleep(700);
  const r = await fetch('/wp-json/rankmath/v1/updateMeta', { method: 'POST', headers: H, body: JSON.stringify({ objectType: 'post', objectID: id, meta: { rank_math_facebook_image: UP + fn, rank_math_facebook_image_id: mid, rank_math_twitter_use_facebook: 'on' } }) });
  LOG.push('og ' + id + ' ' + r.status);
  await save(id, { featured_media: mid });
}
window.__OUT = LOG.join('\n') + '\nNEWC ' + JSON.stringify(NEWC);
})().catch(e => { window.__OUT = 'ERR ' + e.message + '\n' + e.stack; });
