/*BOYS_START*/
/* ---------- לשונית בחורים: למי שמנהל את הבחורים אבל לא את האתר ---------- */
VIEWS.boys=1;VLBL.boys='בחורים';NAVSUB.boys=['boys'];
(function(){var L=NAVG[0][1],i=L.length;for(var k=0;k<L.length;k++)if(L[k][0]==='storage')i=k;L.splice(i,0,['boys','בחורים','users'])})();
var boysOn=function(){return !isAdmin()&&GS.has('students',true)};
var vfhB=viewFromHash;viewFromHash=function(){var v=vfhB();return v==='boys'&&!boysOn()?(isAdmin()?'manage':'dash'):v};
var rtB=renderTabs;renderTabs=function(){rtB.apply(this,arguments);if(!boysOn())$$('#tabs a[data-v="boys"]').forEach(function(a){a.remove()})};
function renderBoys(){
  gridBuilt=false;var gs=groups(),cl=gs.map(function(g){return g.cls});
  $('#main').innerHTML='<div class="card"><h2>בחורים</h2><p>שינוי שם, שיעור או תאריך לידה נשמר מיד. מחיקת בחור מוחקת גם את הציונים שלו, ואי אפשר לבטל אותה.</p>'+
   (gs.map(function(g){return '<h3>'+esc(clsLabel(g.cls))+' ('+g.list.length+')</h3>'+g.list.map(function(s){return '<div class="mrow"><input type="text" aria-label="שם" value="'+esc(s.name)+'" data-st="'+s.id+'" data-f="name"><select aria-label="שיעור" data-st="'+s.id+'" data-f="cls">'+cl.map(function(c){return '<option value="'+esc(c)+'"'+(c===s.cls?' selected':'')+'>'+esc(clsLabel(c))+'</option>'}).join('')+'</select><button class="ghost danger" data-del="'+s.id+'">מחק</button><label class="bdl">🎂 תאריך לידה <input type="date" value="'+esc(s.bd||'')+'" data-st="'+s.id+'" data-f="bd"></label></div>'}).join('')+'<div class="addrow"><input type="text" placeholder="שם בחור חדש ב'+esc(clsLabel(g.cls))+'" id="add_'+esc(g.cls)+'"><button class="ghost" data-add="'+esc(g.cls)+'">הוסף</button></div>'}).join('')||'<p>אין בחורים עדיין.</p>')+
   '<h3>שיעור חדש</h3><div class="addrow"><input type="text" id="newCls" placeholder="שם השיעור (למשל ד)"><input type="text" id="newClsSt" placeholder="שם הבחור הראשון"></div><div class="btns"><button class="ghost" id="btnNewCls">הוסף שיעור</button></div></div>';
}
renderBoys=keepPos(renderBoys);
$('#main').addEventListener('click',function(e){if(S.ui.view==='boys'&&boysOn()&&e.target.closest('[data-del],[data-add],#btnNewCls'))manageClick(e)});
$('#main').addEventListener('change',function(e){var t=e.target;if(S.ui.view!=='boys'||!boysOn()||!t.dataset.st)return;if(t.dataset.f==='name'&&!t.value.trim()){renderBoys();return}manageChange(e)});
/* מילוי מהיר בטופס הוספת אדם */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('#gsAll');if(!b||!isAdmin())return;$$('#gsNP select').forEach(function(s){s.value=s.dataset.gsp==='staff'?'view':'edit'});toast('סומן: עריכה בכול, צוות בלי שכר, בלי ניהול האתר')});
/*BOYS_END*/
