    var T={s:'Smart',b:'Best'};var tt=par('t',1);if(!T[tt])tt='s';put('sbq-t','ERGO '+T[tt]);put('sbq-vs',tt==='b'?'50 millió €':'10 millió €');
    var CS={'1':'Egyedülálló (Single)','2':'Pár (Duo)','3':'Család'};var cs=par('cs',1);if(CS[cs])put('sbq-cs',CS[cs]);
    var BS={k:'🔑 Kulcselvesztés (50.000 €-ig)',f:'⚖️ Követeléskiesés + jogvédelem',u:'✨ Új érték szerinti térítés (5.000 €-ig)'};
    var bs=tt==='b'?['k','f','u']:par('bs',10).split(',').filter(function(x){return BS[x];});
    document.querySelectorAll('.sb-bs').forEach(function(ul){if(ul.getAttribute('data-x'))return;ul.setAttribute('data-x','1');if(!bs.length){var l0=document.createElement('li');l0.textContent='Alapfedezet (modulok nélkül)';ul.appendChild(l0);}bs.forEach(function(x){var li=document.createElement('li');li.textContent=BS[x]+(tt==='b'?' – a Best-ben benne van':'');ul.appendChild(li);});});
    function num(v){v=String(v||'').replace(/\s/g,'');if(/,\d{1,2}$/.test(v))v=v.replace(/\./g,'').replace(',','.');else v=v.replace(/,/g,'');var x=parseFloat(v);return isNaN(x)?null:x;}
    var p1=par('p',14).replace(/\s*(€|euró|euro)\s*$/i,''),p2=par('p2',14).replace(/\s*(€|euró|euro)\s*$/i,'');if(p2)put('sbq-p2',p2);
    if(p2&&num(p1)!==null&&num(p2)!==null){put('sbq-pt',(num(p1)+num(p2)).toFixed(2).replace('.',','));}
