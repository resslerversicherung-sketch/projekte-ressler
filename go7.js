(async () => {
const N = wpApiSettings.nonce, LOG = [], H = { 'X-WP-Nonce': N, 'Content-Type': 'application/json' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const P = { 107807: 'felelősségbiztosításodat', 107809: 'lakás- és felelősségbiztosításodat', 107811: 'vállalkozói felelősségbiztosításodat', 107580: 'munkaképtelenségi biztosításodat' };
const CSS = `
/* kompakt v6 */
.page-id-PID .elementor-element-e918abc .elementor-field-group{margin-bottom:12px !important}
.page-id-PID .elementor-element-e918abc .elementor-field-label{font-size:14.5px !important;margin-bottom:5px !important}
.page-id-PID .elementor-element-e918abc input.elementor-field:not([type=checkbox]):not([type=radio]),.page-id-PID .elementor-element-e918abc select.elementor-field:not(.fsel-h){min-height:46px !important;padding:9px 14px !important;font-size:16px !important}
.page-id-PID .elementor-element-e918abc textarea.elementor-field{min-height:70px !important;padding:9px 14px !important}
.page-id-PID .elementor-element-e918abc .elementor-field::placeholder{font-size:14px !important}
.fch{gap:8px !important}.fch button{min-height:44px !important;padding:9px 10px !important;font-size:14.5px !important}
.page-id-PID .elementor-widget-wrap:has(> .elementor-element-e918abc){padding:18px 16px 16px !important}
.page-id-PID .elementor-element-e918abc .e-form__indicators{margin-bottom:14px !important}
.page-id-PID .elementor-element-e918abc .e-form__buttons button{min-height:48px !important}
.page-id-PID .elementor-element-e918abc .elementor-field-type-acceptance .elementor-field-option{padding:10px 12px !important}
.page-id-PID .hero{padding-top:18px !important;padding-bottom:10px !important}
.page-id-PID .hero .ht{margin:4px 0 6px !important;font-size:clamp(24px,6.4vw,38px) !important;line-height:1.15 !important}
.page-id-PID .hero .lead{margin:0 !important;font-size:15px !important;line-height:1.5 !important}
.page-id-PID .hero .pcard{margin-top:12px !important;padding:12px 14px !important}
.bu-steps{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 0;padding:0;list-style:none}
.bu-steps li{background:#fff;border:1px solid #E6D3DA;border-radius:999px;padding:5px 11px;font-size:12.5px;font-weight:600;color:#831939}
@media(max-width:767px){.page-id-PID .elementor-element-e918abc .e-form__buttons button{font-size:15px !important}}
</style>`;
for (const id of Object.keys(P)) {
  await sleep(900);
  const p = await (await fetch('/wp-json/wp/v2/pages/' + id + '?context=edit&_fields=meta', { headers: H })).json();
  const d = JSON.parse(p.meta._elementor_data); let c = 0;
  const w = a => a.forEach(e => { const st = e.settings || {};
    if (e.id === '83264e7' && !st.html.includes('kompakt v6')) { st.html = st.html.replace('</style>', CSS.split('PID').join(id)); c++; }
    if (e.id === 'c2989df') { st.html = st.html.replace(/<h1 class="ht"([^>]*)>[^<]*<\/h1>/, '<h1 class="ht"$1>Kösd meg online a ' + P[id] + ' ✍️</h1>')
      .replace(/<p class="lead">[\s\S]*?<\/p>/, '<p class="lead">Néhány rövid lépés, kb. 3 perc – a végén elküldöd, mi pedig intézzük a szerződést az ERGO-nál.</p><ul class="bu-steps"><li>1 Adataid</li><li>2 Biztosítás</li><li>3 Kezdés &amp; bank</li><li>4 Elküldés ✅</li></ul>'); c++; }
    if (e.elements) w(e.elements); });
  w(d);
  await sleep(900);
  const r = await fetch('/wp-json/wp/v2/pages/' + id + '?_fields=id', { method: 'POST', headers: H, body: JSON.stringify({ meta: { _elementor_data: JSON.stringify(d) } }) });
  LOG.push(id + ' ' + r.status + ' changes:' + c);
}
window.__OUT7 = LOG.join('\n');
})().catch(e => { window.__OUT7 = 'ERR ' + e.message; });
