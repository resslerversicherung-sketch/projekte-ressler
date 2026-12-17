(async () => {
const N = wpApiSettings.nonce, LOG = [], H = { 'X-WP-Nonce': N, 'Content-Type': 'application/json' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DE = { nev: 'Name', szul: 'Geburtsdatum', utca: 'Straße', hsz: 'Hausnr.', irsz: 'PLZ', varos: 'Ort', csalad: 'Versicherte Personen', tarsak: 'Mitversicherte', lakelt: 'Risikoort abweichend', lak_cim: 'Risikoadresse', lak_m2: 'Wohnfläche m²', emelet: 'Lage', ceg: 'Firma', forma: 'Rechtsform', tevekenyseg: 'Tätigkeit', alapitas: 'Gründungsjahr', alkalmazott: 'Mitarbeiter', forgalom: 'Jahresumsatz €', adoszam: 'Steuer-Nr./USt-IdNr.', magan: 'PHV dazu', kezdes: 'Gewünschter Beginn', elozo: 'Vorversicherung', elozo_bizt: 'Vorversicherer', elozo_szam: 'Vorvertrags-Nr.', karok: 'Vorschäden (5 J.)', karok_r: 'Schadenbeschreibung', szla_nev: 'Kontoinhaber', iban: 'IBAN', levonas: 'Abbuchung', email: 'E-Mail', tel: 'Telefon', reklam: 'Werbeeinwilligung' };
const SEC = { nev: '👤 Person', ceg: '🏢 Firma', utca: '📍 Adresse', csalad: '🛡️ Versicherung', lakelt: '🏠 Wohnung', tevekenyseg: '🧰 Betrieb', kezdes: '📅 Beginn & Vorversicherung', szla_nev: '🏦 Bankverbindung', email: '📞 Kontakt' };
const PR = { 107807: 'Privathaftpflicht', 107809: 'Hausrat + Privathaftpflicht', 107811: 'Betriebshaftpflicht' };
for (const id of Object.keys(PR)) {
  await sleep(900);
  const p = await (await fetch('/wp-json/wp/v2/pages/' + id + '?context=edit&_fields=meta', { headers: H })).json();
  const d = JSON.parse(p.meta._elementor_data);
  const w = a => a.forEach(e => { if (e.id === 'e918abc') { const S = e.settings; const ff = S.form_fields;
    let rows = '', z = 0;
    ff.forEach((f, i) => {
      if (f.field_type === 'step') { const nx = ff[i + 1] && ff[i + 1].custom_id; if (SEC[nx]) rows += '<tr><td colspan="2" style="padding:16px 14px 6px;font-size:12px;font-weight:bold;letter-spacing:.5px;text-transform:uppercase;color:#831939;border-bottom:2px solid #F1E4E9">' + SEC[nx] + '</td></tr>'; z = 0; return; }
      if (f.custom_id === 'adatved') return;
      rows += '<tr style="background:' + (z++ % 2 ? '#FAFAFB' : '#ffffff') + '"><td style="padding:8px 14px;width:42%;color:#777;font-size:13px;vertical-align:top">' + (DE[f.custom_id] || f.custom_id) + '</td><td style="padding:8px 14px;font-size:14px;font-weight:bold;color:#1d1d24">[field id="' + f.custom_id + '"]</td></tr>';
    });
    S.email_subject = '✅ Abschluss ' + PR[id] + ' – [field id="nev"]';
    S.email_content = '<div style="background:#F4F4F6;padding:20px 10px;font-family:Arial,Helvetica,sans-serif">'
      + '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #E4E4E8">'
      + '<tr><td style="background:#831939;padding:18px 20px;color:#fff"><div style="font-size:12px;opacity:.85;letter-spacing:.5px;text-transform:uppercase">Neuer Online-Abschluss</div><div style="font-size:21px;font-weight:bold;margin-top:4px">' + PR[id] + '</div><div style="font-size:15px;margin-top:2px">[field id="nev"]</div></td></tr>'
      + '<tr><td style="padding:14px 20px 4px"><a href="tel:[field id=&quot;tel&quot;]" style="display:inline-block;background:#831939;color:#fff;text-decoration:none;font-weight:bold;font-size:14px;padding:9px 16px;border-radius:50px;margin:0 6px 8px 0">📞 [field id="tel"]</a><a href="mailto:[field id=&quot;email&quot;]" style="display:inline-block;border:1.5px solid #831939;color:#831939;text-decoration:none;font-weight:bold;font-size:14px;padding:8px 16px;border-radius:50px;margin:0 0 8px">✉️ [field id="email"]</a></td></tr>'
      + '<tr><td style="padding:0 6px 14px"><table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse">' + rows + '</table></td></tr>'
      + '<tr><td style="background:#FAFAFB;padding:12px 20px;font-size:11px;color:#999;border-top:1px solid #EEE">Quelle: nemetorszagibiztositas.hu – Online-Abschlussseite ' + PR[id] + ' · Datenschutz akzeptiert</td></tr></table></div>';
    S.email_content_type = 'html'; }
    if (e.elements) w(e.elements); });
  w(d);
  await sleep(900);
  const r = await fetch('/wp-json/wp/v2/pages/' + id + '?_fields=id', { method: 'POST', headers: H, body: JSON.stringify({ meta: { _elementor_data: JSON.stringify(d) } }) });
  LOG.push(id + ' ' + r.status);
}
window.__OUT8 = LOG.join('\n');
})().catch(e => { window.__OUT8 = 'ERR ' + e.message; });
