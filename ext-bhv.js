    var VS={'3':'3 millió €','5':'5 millió €','10':'10 millió €'};var vs=par('vs',2);if(VS[vs])put('sbq-vs',VS[vs]);
    var bt=par('bt',80);if(bt)put('sbq-bt',bt);show('sbw-bt',!!bt);
    var CS={'1':'Egyedülálló (Single)','2':'Pár (Duo)','3':'Család'};var cs=par('cs',1);if(CS[cs])put('sbq-cs',CS[cs]);
    function num(v){v=String(v||'').replace(/\s/g,'');if(/,\d{1,2}$/.test(v))v=v.replace(/\./g,'').replace(',','.');else v=v.replace(/,/g,'');var x=parseFloat(v);return isNaN(x)?null:x;}
    var p1=par('p',14).replace(/\s*(€|euró|euro)\s*$/i,''),p2=par('p2',14).replace(/\s*(€|euró|euro)\s*$/i,'');
    var ph=par('ph',1)==='1';document.querySelectorAll('.sb-ph').forEach(function(e){e.style.display=ph?(e.classList.contains('sb-tile')?'flex':'block'):'none';});
    if(ph&&p2){put('sbq-p2',p2);if(num(p1)!==null&&num(p2)!==null)put('sbq-pt',(num(p1)+num(p2)).toFixed(2).replace('.',','));}
