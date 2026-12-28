/*STG_START*/
/* ---------- לשונית אחסון: כמה מקום כל דבר תופס, ומחיקה של מה שלא צריך (מנהל בלבד) ---------- */
ICO.box='<path d="M4 7l8-4 8 4v10l-8 4-8-4z"/><path d="M4 7l8 4 8-4M12 11v10"/>';
VIEWS.storage=1;VLBL.storage='אחסון';NAVSUB.storage=['storage'];
(function(){var L=NAVG[0][1],i=L.length;for(var k=0;k<L.length;k++)if(L[k][0]==='manage')i=k;L.splice(i,0,['storage','אחסון','box'])})();
var vfhS=viewFromHash;viewFromHash=function(){var v=vfhS();return v==='storage'&&!isAdmin()?'dash':v};
var rtS=renderTabs;renderTabs=function(){rtS.apply(this,arguments);if(!isAdmin())$$('#tabs a[data-v="storage"]').forEach(function(a){a.remove()})};
var STG={d:null,open:'media',sel:{},busy:false,err:''},STG_MAX=1073741824;
/* [מפתח, שם, אוספים, אפשר למחוק כאן, הסבר] */
var STG_G=[
 ['media','🖼️ תמונות',['media'],1,'התמונות שמופיעות במסך הראשי ובמצגת.'],
 ['yn','🏠 ניהול הישיבה וקבצים',['yn'],1,'לוח, הזמנות, פרויקטים, תיקיות וקבצים.'],
 ['cases','📌 מקרים ושיחות',['cases','talks'],1,''],
 ['msgs','✉️ הודעות',['msgs'],1,''],
 ['att','⏰ נוכחות',['att'],1,'איחורים וחיסורים שנרשמו.'],
 ['beh','💚 התנהגות',['behd','behw'],1,''],
 ['pv','📅 פרטי ולוח שנה',['pv_p','pv_l','pv_e'],1,''],
 ['arch','🗄️ ארכיון שנים קודמות',['arch'],1,''],
 ['activity','👣 יומן פעילות',['activity'],1,'מי נכנס ומה פתח. אפשר למחוק בלי חשש.'],
 ['grades','📝 ציונים וואהבת',['grades','vh'],0,'כדי לא למחוק ציונים בטעות, משנים אותם רק במסך הציונים.'],
 ['studs','👦 בחורים ותיקים אישיים',['students','sfile'],0,'מחיקת בחור נעשית במסך ניהול.'],
 ['staff','👥 צוות',['staff'],0,'מחיקת איש צוות נעשית במסך צוות.'],
 ['config','⚙️ הגדרות האתר',['config'],0,'האתר צריך אותן כדי לעבוד.']];
(function(){var s=document.createElement('style');s.textContent='.stgbar{height:12px;border-radius:6px;background:var(--line);overflow:hidden;margin:10px 0}.stgbar i{display:block;height:100%;min-width:4px;background:#6d3fb0}.stgn{font-size:26px;font-weight:700}.stgg{border:1px solid var(--line);border-radius:12px;background:var(--surface);margin-bottom:10px}.stgh{display:flex;align-items:center;gap:12px;width:100%;padding:12px 16px;border:0;background:none;font:inherit;color:var(--ink);cursor:pointer;text-align:start}.stgh b{flex:1;font-size:16px}.stgh span{white-space:nowrap;color:var(--muted);font-size:14px}.stgh .z{color:var(--ink);font-weight:700;min-width:74px;text-align:end}.stgb{padding:0 16px 14px}.stgt{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:4px 0 10px}.stgl{max-height:420px;overflow:auto;border-top:1px solid var(--line)}.stgr{display:flex;align-items:center;gap:10px;padding:8px 2px;border-bottom:1px solid var(--line);cursor:pointer}.stgr input{width:18px;height:18px;flex:none}.stgr div{flex:1;min-width:0}.stgr b,.stgr small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.stgr small{color:var(--muted)}.stgr>span{white-space:nowrap;font-size:13px;color:var(--muted)}.stgp{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}.stgp label{border:2px solid var(--line);border-radius:10px;overflow:hidden;cursor:pointer;background:var(--surface);display:block}.stgp label.on{border-color:#b3261e}.stgp img{display:block;width:100%;height:110px;object-fit:cover}.stgp div{display:flex;align-items:center;gap:6px;padding:6px 8px;font-size:12px}.stgp input{width:17px;height:17px;flex:none}.stgp em{flex:1;font-style:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}';document.head.appendChild(s)})();
function stgSize(c,id,v){return new Blob([JSON.stringify(v)]).size+(c+id).length+32}
function stgFmt(n){return n<1024?n+' בייט':n<1048576?(n/1024).toFixed(n<10240?1:0)+' ק״ב':(n/1048576).toFixed(1)+' מ״ב'}
function stgDate(x){var n=typeof x==='number'?x:/^\d{4}-\d\d-\d\d/.test(String(x||''))?Date.parse(x):NaN;return n>1e11?new Date(n).toLocaleDateString('he-IL'):''}
function stgItem(c,id,v){
  var st=v.sid?studentById(v.sid):null,t=String(v.title||v.name||v.c||v.topic||v.label||v.text||v.desc||v.note||'').replace(/\s+/g,' ').slice(0,110),k='';
  if(c==='activity')t=(v.u||'')+' · '+({view:'פתח',edit:'ערך',login:'נכנס'}[v.type]||'')+(v.type==='login'?'':' '+(v.what||''));
  if(c==='att')t=(st?st.name:'')+(v.min?' · '+v.min+' דקות':'')+(v.note?' · '+v.note:'');
  if(c==='yn')k=v.t==='fol'?'תיקייה':v.t==='fil'?'קובץ':'';
  if(c==='talks')k='שיחה';if(c==='cases')k='מקרה';
  var T=c==='activity'?v.t:v.date||v.ts||v.at||v.doneAt,w=stgDate(T);
  return {p:c+'/'+id,c:c,id:id,v:v,z:stgSize(c,id,v),t:t||(st?st.name:'')||'ללא שם',s:[k,c!=='att'&&st?st.name:'',w].filter(Boolean).join(' · '),n:typeof T==='number'?T:Date.parse(T||0)||0}
}
function stgLoad(){
  if(STG.busy)return;STG.busy=true;STG.err='';
  GS.exportAll().then(function(o){STG.d=o.collections;STG.sel={}},function(e){STG.err=errMsg(e)}).then(function(){STG.busy=false;if(S.ui.view==='storage')renderStorage()});
}
function stgRows(g){var l=[];g[2].forEach(function(c){var o=STG.d[c]||{};Object.keys(o).forEach(function(id){l.push(stgItem(c,id,o[id]))})});return g[0]==='media'?l.sort(function(a,b){return (a.v.ord||0)-(b.v.ord||0)}):l.sort(function(a,b){return b.n-a.n||b.z-a.z})}
function stgBody(g,l){
  var h=(g[4]?'<p class="hint">'+g[4]+'</p>':'');if(!l.length)return h+'<p class="hint">אין כאן כלום.</p>';if(!g[3])return h;
  var n=l.filter(function(x){return STG.sel[x.p]}),z=n.reduce(function(a,x){return a+x.z},0);
  h+='<div class="stgt"><button class="ghost" data-stg="all" data-i="'+g[0]+'">'+(n.length===l.length?'בטל סימון':'סמן הכול')+'</button>'+(g[0]==='activity'?'<button class="ghost" data-stg="old" data-i="activity">סמן ישנים מ-30 יום</button>':'')+'<button class="primary" data-stg="del" data-i="'+g[0]+'"'+(n.length?'':' disabled')+'>'+(n.length?'מחק '+n.length+' מסומנים ('+stgFmt(z)+')':'סמן מה למחוק')+'</button></div>';
  if(g[0]==='media')return h+'<div class="stgp">'+l.map(function(x){var on=!!STG.sel[x.p];return '<label class="'+(on?'on':'')+'"><img src="'+(/^data:image\//.test(x.v.u||'')?esc(x.v.u):'')+'" alt=""><div><input type="checkbox" data-stgc="'+esc(x.p)+'"'+(on?' checked':'')+'><em>'+esc(x.t==='ללא שם'?'ללא כיתוב':x.t)+'</em><span>'+stgFmt(x.z)+'</span></div></label>'}).join('')+'</div>';
  return h+'<div class="stgl">'+l.map(function(x){return '<label class="stgr"><input type="checkbox" data-stgc="'+esc(x.p)+'"'+(STG.sel[x.p]?' checked':'')+'><div><b>'+esc(x.t)+'</b><small>'+esc(x.s)+'</small></div><span>'+stgFmt(x.z)+'</span></label>'}).join('')+'</div>';
}
function renderStorage(){
  var m=$('#main');if(!m||!isAdmin())return;gridBuilt=false;
  if(!STG.d){m.innerHTML='<div class="card"><p>'+(STG.err?esc(STG.err):'מחשב כמה מקום כל דבר תופס…')+'</p>'+(STG.err?'<button class="ghost" data-stg="re">נסה שוב</button>':'')+'</div>';if(!STG.err)stgLoad();return}
  var R=STG_G.map(function(g){var l=stgRows(g);return {g:g,l:l,z:l.reduce(function(a,x){return a+x.z},0)}}),T=R.reduce(function(a,r){return a+r.z},0),N=R.reduce(function(a,r){return a+r.l.length},0),pc=T/STG_MAX*100,sc=($('.stgl')||{}).scrollTop||0;
  m.innerHTML='<div class="card" style="margin-bottom:14px"><h2>כמה מקום האתר תופס</h2><div class="stgn">'+stgFmt(T)+' <small style="font-size:15px;font-weight:400;color:var(--muted)">מתוך 1,024 מ״ב בחינם</small></div><div class="stgbar"><i style="width:'+Math.min(100,pc).toFixed(2)+'%"></i></div><p style="margin:0">בשימוש '+(pc<.1?'פחות מ-0.1':pc.toFixed(1))+'%. נשארו '+stgFmt(Math.max(0,STG_MAX-T))+'. סך הכול '+N+' רשומות. '+(pc<50?'יש הרבה מקום, לא חייבים למחוק.':pc<85?'כדאי להתחיל לפנות מקום.':'המקום עומד להיגמר. כדאי לפנות מקום עכשיו.')+'</p><p class="hint" style="margin:6px 0 0">זו הערכה. Google סופר גם קצת מקום נוסף לסידור הנתונים.</p><div class="btns"><button class="ghost" data-stg="re"'+(STG.busy?' disabled':'')+'>'+(STG.busy?'בודק…':'רענן')+'</button></div></div>'+
   R.sort(function(a,b){return b.z-a.z}).map(function(r){var o=STG.open===r.g[0];return '<div class="stgg"><button class="stgh" data-stg="open" data-i="'+r.g[0]+'" aria-expanded="'+o+'"><b>'+r.g[1]+'</b><span>'+r.l.length+' פריטים</span><span class="z">'+stgFmt(r.z)+'</span><span>'+(o?'▴':'▾')+'</span></button>'+(o?'<div class="stgb"><div class="stgbar" style="height:6px;margin:0 0 8px"><i style="width:'+(T?r.z/T*100:0).toFixed(1)+'%"></i></div>'+stgBody(r.g,r.l)+'</div>':'')+'</div>'}).join('');
  var L=$('.stgl');if(L)L.scrollTop=sc;
}
function stgPick(k){
  var g=STG_G.filter(function(x){return x[0]===k})[0];if(!g||!g[3])return [];
  var l=stgRows(g).filter(function(x){return STG.sel[x.p]});
  /* תיקייה שנמחקת לוקחת איתה את הקבצים שבתוכה */
  if(k==='yn'){var f={};l.forEach(function(x){if(x.v.t==='fol')f[x.id]=1});stgRows(g).forEach(function(x){if(x.v.t==='fil'&&f[x.v.fol]&&!STG.sel[x.p])l.push(x)})}
  return l;
}
function stgDelete(k,copy){
  var l=stgPick(k),go=Promise.resolve();if(!l.length||!isAdmin())return;
  if(copy){var c={};l.forEach(function(x){(c[x.c]=c[x.c]||{})[x.id]=x.v});go=saveFile('נמחק מהאתר '+new Date().toISOString().slice(0,10)+'.json',new Blob([JSON.stringify({kind:'sedarim-data',version:1,collections:c})],{type:'application/json'}))}
  STG.busy=true;
  go.then(function(){
    var i=0,ok=0,bad=0,last=null;
    function next(){if(i>=l.length)return;var x=l[i++];return db.doc(x.p).delete().then(function(){ok++;delete STG.sel[x.p];delete STG.d[x.c][x.id];if(x.c==='media'){for(var j=PHOTOS.length-1;j>=0;j--)if(PHOTOS[j].u===x.v.u)PHOTOS.splice(j,1)}},function(e){bad++;last=e}).then(next)}
    return Promise.all([next(),next(),next(),next()]).then(function(){toast(bad?'נמחקו '+ok+', ו-'+bad+' לא נמחקו: '+errMsg(last):'נמחקו '+ok+' פריטים')});
  }).catch(function(e){toast('לא נמחק כלום: '+errMsg(e))}).then(function(){STG.busy=false;if(S.ui.view==='storage')renderStorage()});
}
document.addEventListener('change',function(e){var p=e.target&&e.target.dataset&&e.target.dataset.stgc;if(!p||S.ui.view!=='storage')return;if(e.target.checked)STG.sel[p]=1;else delete STG.sel[p];renderStorage()});
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-stg]');if(!b||!isAdmin())return;var a=b.dataset.stg,k=b.dataset.i;
  if(a==='open'){STG.open=STG.open===k?'':k;STG.sel={};renderStorage()}
  else if(a==='re'){STG.err='';if(!STG.d)renderStorage();else{stgLoad();renderStorage()}}
  else if(a==='all'||a==='old'){var l=stgRows(STG_G.filter(function(x){return x[0]===k})[0]);if(a==='old'){STG.sel={};l=l.filter(function(x){return x.n&&x.n<Date.now()-30*864e5});if(!l.length)toast('אין רישומים ישנים מ-30 יום')}
    var full=a==='all'&&l.every(function(x){return STG.sel[x.p]});STG.sel={};if(!full)l.forEach(function(x){STG.sel[x.p]=1});renderStorage()}
  else if(a==='del'){var n=stgPick(k);if(!n.length||STG.busy)return;
    talkModal('<h2>למחוק '+n.length+' פריטים?</h2><p>'+n.slice(0,5).map(function(x){return esc(x.t)}).join('<br>')+(n.length>5?'<br>ועוד '+(n.length-5):'')+'</p><p>המחיקה היא לכולם, ואי אפשר לבטל אותה מתוך האתר.</p><label style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="stgCopy" checked style="width:18px;height:18px;flex:none"> להוריד אליי עותק לפני המחיקה (אפשר להחזיר ממנו דרך ניהול)</label><div class="btns"><button class="primary" data-stg="yes" data-i="'+k+'">כן, מחק</button><button class="ghost" data-tkclose="1">ביטול</button></div>')}
  else if(a==='yes'){var c=$('#stgCopy');talkClose();stgDelete(k,!!(c&&c.checked))}
});
document.addEventListener('input',function(e){if(!e.target||e.target.id!=='pgs')return;var q=e.target.value.trim();$$('#main .stgr,#main .stgp label').forEach(function(r){r.style.display=!q||r.textContent.indexOf(q)>=0?'':'none'})});
/*STG_END*/
