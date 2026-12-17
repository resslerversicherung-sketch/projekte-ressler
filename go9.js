(async () => {
const H = { 'X-WP-Nonce': wpApiSettings.nonce, 'Content-Type': 'application/json' }, LOG = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const DE = { nev: 'Name', szul: 'Geburtsdatum', utca: 'Straße', hsz: 'Hausnr.', irsz: 'PLZ', varos: 'Ort', csalad: 'Versicherte Personen', tarsak: 'Mitversicherte', lakelt: 'Risikoort abweichend', lak_cim: 'Risikoadresse', lak_m2: 'Wohnfläche m²', emelet: 'Lage', ceg: 'Firma', forma: 'Rechtsform', tevekenyseg: 'Tätigkeit', alapitas: 'Gründungsjahr', alkalmazott: 'Mitarbeiter', forgalom: 'Jahresumsatz €', adoszam: 'Steuer-Nr./USt-IdNr.', magan: 'PHV dazu', kezdes: 'Gewünschter Beginn', elozo: 'Vorversicherung', elozo_bizt: 'Vorversicherer', elozo_szam: 'Vorvertrags-Nr.', karok: 'Vorschäden (5 J.)', karok_r: 'Schadenbeschreibung', szla_nev: 'Kontoinhaber', iban: 'IBAN', levonas: 'Abbuchung', email: 'E-Mail', tel: 'Telefon', reklam: 'Werbeeinwilligung' };
const SEC = { nev: '👤 Person', ceg: '🏢 Firma', utca: '📍 Adresse', csalad: '🛡️ Versicherung', lakelt: '🏠 Wohnung', tevekenyseg: '🧰 Betrieb', kezdes: '📅 Beginn & Vorversicherung', szla_nev: '🏦 Bankverbindung', email: '📞 Kontakt' };
const PR = { 107807: ['Privathaftpflicht', 'felelősségbiztosítás'], 107809: ['Hausrat + Privathaftpflicht', 'lakás- és felelősségbiztosítás'], 107811: ['Betriebshaftpflicht', 'vállalkozói felelősségbiztosítás'], 107580: ['Berufsunfähigkeit', 'munkaképtelenségi biztosítás'], 107419: ['Hausrat', 'lakásbiztosítás'], 107420: ['Wohngebäude', 'házbiztosítás'] };
const T = '#24957D';
for (const id of Object.keys(PR)) {
  await sleep(800);
  const p = await (await fetch('/wp-json/wp/v2/pages/' + id + '?context=edit&_fields=meta', { headers: H })).json();
  const d = JSON.parse(p.meta._elementor_data);
  let info = '';
  const w = a => a.forEach(e => { if (e.id === 'e918abc') { const S = e.settings; const ff = S.form_fields;
    const fid = t => (ff.find(f => f.field_type === t) || {}).custom_id;
    const nmId = ff.find(f => /^(nev|name|nev1|teljes_nev)$/i.test(f.custom_id)) ? ff.find(f => /^(nev|name|nev1|teljes_nev)$/i.test(f.custom_id)).custom_id : (ff.find(f => f.field_type === 'text') || {}).custom_id;
    const em = fid('email'), te = fid('tel') || (ff.find(f => /tel/.test(f.custom_id)) || {}).custom_id;
    let rows = '', z = 0;
    ff.forEach((f, i) => {
      if (['step', 'html', 'acceptance', 'hidden', 'honeypot', 'recaptcha', 'recaptcha_v3'].includes(f.field_type)) {
        if (f.field_type === 'step') { const nx = ff[i + 1] && ff[i + 1].custom_id; rows += '<tr><td colspan="2" style="padding:16px 14px 6px;font-size:12px;font-weight:bold;letter-spacing:.5px;text-transform:uppercase;color:' + T + ';border-bottom:2px solid #DDF1EB">' + (SEC[nx] || ('▸ ' + (f.field_label || 'Schritt'))) + '</td></tr>'; z = 0; }
        return; }
      const lab = DE[f.custom_id] || (f.field_label || f.custom_id).replace(/<[^>]+>/g, '').slice(0, 60);
      rows += '<tr style="background:' + (z++ % 2 ? '#F7FAF9' : '#ffffff') + '"><td style="padding:8px 14px;width:42%;color:#6b7280;font-size:13px;vertical-align:top">' + lab + '</td><td style="padding:8px 14px;font-size:14px;font-weight:bold;color:#1d1d24">[field id="' + f.custom_id + '"]</td></tr>';
    });
    const N = '[field id="' + nmId + '"]';
    S.email_subject = '✅ Abschluss ' + PR[id][0] + ' – ' + N;
    S.email_content = '<div style="background:#F4F6FA;padding:20px 10px;font-family:Arial,Helvetica,sans-serif">'
      + '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #E4E7EC">'
      + '<tr><td style="background:' + T + ';background:linear-gradient(135deg,#24957D,#2D7FF9);padding:18px 20px;color:#fff"><div style="font-size:12px;opacity:.9;letter-spacing:.5px;text-transform:uppercase">Neuer Online-Abschluss</div><div style="font-size:21px;font-weight:bold;margin-top:4px">' + PR[id][0] + '</div><div style="font-size:15px;margin-top:2px">' + N + '</div></td></tr>'
      + '<tr><td style="padding:14px 20px 4px">' + (te ? '<a href="tel:[field id=&quot;' + te + '&quot;]" style="display:inline-block;background:' + T + ';color:#fff;text-decoration:none;font-weight:bold;font-size:14px;padding:9px 16px;border-radius:50px;margin:0 6px 8px 0">📞 [field id="' + te + '"]</a>' : '') + (em ? '<a href="mailto:[field id=&quot;' + em + '&quot;]" style="display:inline-block;border:1.5px solid ' + T + ';color:' + T + ';text-decoration:none;font-weight:bold;font-size:14px;padding:8px 16px;border-radius:50px;margin:0 0 8px">✉️ [field id="' + em + '"]</a>' : '') + '</td></tr>'
      + '<tr><td style="padding:0 6px 14px"><table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse">' + rows + '</table></td></tr>'
      + '<tr><td style="background:#F7FAF9;padding:12px 20px;font-size:11px;color:#999;border-top:1px solid #EEE">Quelle: nemetorszagibiztositas.hu – Online-Abschlussseite ' + PR[id][0] + ' · Datenschutz akzeptiert</td></tr></table></div>';
    S.email_content_type = 'html';
    if (em) {
      S.email_to_2 = '[field id="' + em + '"]';
      S.email_subject_2 = 'Megkaptuk az adataidat – ' + PR[id][1] + ' ✅';
      S.email_from_name_2 = 'Német Biztosítás';
      if (!S.email_from_2) S.email_from_2 = 'kevin.ressler@nemetorszagibiztositas.hu';
      S.email_reply_to_2 = 'kevin.ressler@nemetorszagibiztositas.hu';
      S.email_content_type_2 = 'html';
      S.email_content_2 = '<div style="background:#F4F6FA;padding:24px 10px;font-family:Arial,Helvetica,sans-serif;color:#1d1d24">'
      + '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:22px;overflow:hidden;border:1px solid #E6E6EA">'
      + '<tr><td style="padding:20px 24px 16px;text-align:center"><img src="https://nemetorszagibiztositas.hu/wp-content/uploads/2025/12/Logo_Nemetorszagi-Biztositasok.png" alt="Németországi Biztosítások" width="150" style="border:0;display:inline-block"></td></tr>'
      + '<tr><td style="background:#EFFAF2;background:linear-gradient(135deg,#EFFAF2,#F2F7FF);padding:30px 24px;text-align:center">'
      + '<span style="display:inline-block;background:#E3F6E8;border-radius:50px;padding:6px 14px;font-size:13px;font-weight:bold;color:#1f7a3b">✅ Adataid megérkeztek</span>'
      + '<h1 style="font-size:24px;line-height:1.3;margin:14px 0 8px;color:#1d1d24">Kedves ' + N + '! 👋</h1>'
      + '<p style="font-size:15px;line-height:1.6;margin:0;color:#555555">Köszönjük, hogy minket választottál! Megkaptuk a(z) <b>' + PR[id][1] + '</b> megkötéséhez szükséges adataidat. A többit mi intézzük az ERGO-nál.</p></td></tr>'
      + '<tr><td style="padding:22px 24px 6px"><div style="font-size:14px;font-weight:bold;color:#1d1d24;margin-bottom:10px">Így folytatjuk:</div>'
      + '<table role="presentation" cellpadding="0" cellspacing="0" width="100%">'
      + '<tr><td width="34" valign="top" style="padding:0 0 12px"><div style="width:26px;height:26px;border-radius:50%;background:#2FA04F;color:#fff;font-size:13px;font-weight:bold;text-align:center;line-height:26px">✓</div></td><td style="padding:3px 0 12px;font-size:14px;color:#444">Megkaptuk az adataidat</td></tr>'
      + '<tr><td width="34" valign="top" style="padding:0 0 12px"><div style="width:26px;height:26px;border-radius:50%;background:#2D7FF9;color:#fff;font-size:13px;font-weight:bold;text-align:center;line-height:26px">2</div></td><td style="padding:3px 0 12px;font-size:14px;color:#444">Kollégáink elkészítik a szerződést az ERGO-nál – ha kérdésünk van, keresünk</td></tr>'
      + '<tr><td width="34" valign="top" style="padding:0 0 4px"><div style="width:26px;height:26px;border-radius:50%;background:#E8F1FF;color:#1E5FC8;font-size:13px;font-weight:bold;text-align:center;line-height:26px">3</div></td><td style="padding:3px 0 4px;font-size:14px;color:#444">A kész szerződést e-mailben megkapod</td></tr>'
      + '</table></td></tr>'
      + '<tr><td style="padding:18px 24px 26px;text-align:center"><div style="border-top:1px solid #EEE;padding-top:18px;font-size:14px;color:#444">Kérdésed van? Szívesen segítünk! 😊</div>'
      + '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:12px auto 8px"><tr><td style="background:#2D7FF9;border-radius:50px"><a href="https://nemetorszagibiztositas.hu/" style="display:inline-block;padding:12px 26px;font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none">💬 Chat a weboldalon</a></td></tr></table>'
      + '<div style="font-size:14px;color:#444">Telefon / WhatsApp: <a href="tel:+4981222285225" style="color:#1E5FC8;font-weight:bold;text-decoration:none">+49 8122 2285225</a></div>'
      + '<div style="font-size:14px;color:#444;margin-top:14px">Üdvözlettel<br><b>Kevin Ressler és csapata</b></div></td></tr>'
      + '</table>'
      + '<div style="max-width:600px;margin:16px auto 0;font-size:11px;line-height:1.5;color:#777">Német Biztosítás – Ügyfélszolgálat · ERGO Beratung und Vertrieb AG, Geschäftsstelle Erding, Gießereistraße 14, 85435 Erding · Telefon / WhatsApp: +49 8122 2285225</div></div>';
      if (!S.submit_actions.includes('email2')) S.submit_actions.splice(S.submit_actions.indexOf('email') + 1, 0, 'email2');
    }
    info = 'name:' + nmId + ' em:' + em + ' tel:' + te + ' acts:' + S.submit_actions.join('/');
  }
  if (e.elements) w(e.elements); });
  w(d);
  await sleep(800);
  const r = await fetch('/wp-json/wp/v2/pages/' + id + '?_fields=id', { method: 'POST', headers: H, body: JSON.stringify({ meta: { _elementor_data: JSON.stringify(d) } }) });
  LOG.push(id + ' ' + r.status + ' ' + info);
}
window.__OUT9 = LOG.join('\n');
})().catch(e => { window.__OUT9 = 'ERR ' + e.message; });
