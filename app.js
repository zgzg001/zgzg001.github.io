/* 个人养生周菜单 · 正式版（按开发指令 V5 最终版实现）
   纯前端 / 无构建步骤 / 无后端 / 无账号 / 无云同步。
   业务数据仅存 IndexedDB；识别接口地址与凭据由用户在配置弹层填入、仅存本机。
   照片与小票图片仅用于云端识别，临时上传、用完即删：不落盘、不缓存、不留存原图。 */
(function(){
'use strict';

/* ---------- 常量与随工程交付的静态数据 ---------- */
const DATA=window.APP_DATA||{};
const RECIPES=DATA.RECIPES||[];
const TABLE=DATA.NUTRITION_TABLE||{meta:{},foods:{}};
const FOODS=TABLE.foods||{};
const DAYS=['周一','周二','周三','周四','周五','周六','周日'];
const MEALS=[
  {id:'b',name:'早餐',hint:'谷类为主 · 每天吃早餐'},
  {id:'l',name:'午餐',hint:'餐餐有蔬菜 · 适量鱼禽蛋瘦肉'},
  {id:'d',name:'晚餐',hint:'定时定量 · 清淡少盐'}
];
const COURSES=[
  {id:'staple',name:'主食',hint:'谷类为主 · 粗细搭配'},
  {id:'protein',name:'荤菜 / 蛋白',hint:'鱼禽蛋瘦肉 120~200g'},
  {id:'veg',name:'蔬菜',hint:'餐餐有蔬菜 · 深色占 1/2'},
  {id:'soup',name:'汤 / 水果',hint:'清淡少盐 · 水果 200~350g'}
];
const CATS=['蔬果','肉蛋水产','谷薯','奶豆坚果','调味','其他'];
const CAT_PRIO={'蔬果':1,'肉蛋水产':2,'谷薯':3,'奶豆坚果':4,'调味':5,'其他':6};
const SUB_PRIO={'水产':0,'肉类':1,'蛋类':2};
const SUB={'虾仁':'水产','鲫鱼':'水产','鲈鱼':'水产','鸡蛋':'蛋类','鸡胸肉':'肉类','瘦猪肉':'肉类'};
function prio(i){
  const c=i.cat||'其他';
  return (CAT_PRIO[c]||6)*10+(c==='肉蛋水产'?(SUB_PRIO[SUB[i.name]]!==undefined?SUB_PRIO[SUB[i.name]]:3):0);
}
function foodCat(n){return (FOODS[n]||{}).cat||'其他';}
const GUIDE=[
  '<b>食物多样</b>：平均每天 12 种以上、每周 25 种以上食物',
  '<b>谷类为主</b>：谷类 200~300g（含全谷物杂豆 50~150g）、薯类 50~100g',
  '<b>餐餐有蔬菜</b>：新鲜蔬菜不少于 300g，深色蔬菜占 1/2；水果 200~350g',
  '<b>适量鱼禽蛋瘦肉</b>：每天 120~200g，每天 1 个鸡蛋，每周吃鱼 2 次',
  '<b>奶豆坚果</b>：奶类相当于每天 300ml 以上液态奶；大豆和坚果 25~35g',
  '<b>少盐少油控糖</b>：食盐不超过 5g、烹调油 25~30g、添加糖最好 25g 以下',
  '<b>规律进餐</b>：一日三餐定时定量、不漏餐、每天吃早餐；饮水 1500~1700ml'
];
const GOALS=['低盐','控糖','补蛋白','控脂'];
const AVOIDS=['辛辣','寒凉','海鲜','坚果','乳制品','高盐'];
const REGIONS=['北京市','上海市','广东省 / 广州市','四川省 / 成都市','浙江省 / 杭州市','江苏省 / 南京市'];
const TABS=[
  {id:'menu',label:'周菜单',icon:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>'},
  {id:'swap',label:'换菜',icon:'<path d="M4 7h13l-3-3M20 17H7l3 3"/>'},
  {id:'pantry',label:'食材录入',icon:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3"/>'},
  {id:'shop',label:'采购清单',icon:'<path d="M3 4h2l2 11h11l2-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>'}
];
const PRIVACY_1='照片与小票图片仅用于云端识别、临时上传、用完即删（请求返回即释放，不落盘、不缓存、不留存原图）。';
const PRIVACY_2='已购清单、周菜单、历史、喜爱、喜爱菜谱内容、营养数据一律仅存本机。';

/* ---------- 状态与 IndexedDB（关键数据不存 cookie） ---------- */
const DB_NAME='hexu-weekly-menu',STORE='state',KEY='app';
let dbPromise=null,S=null;
function dbOpen(){
  if(dbPromise)return dbPromise;
  dbPromise=new Promise((res,rej)=>{
    const q=indexedDB.open(DB_NAME,1);
    q.onupgradeneeded=()=>{if(!q.result.objectStoreNames.contains(STORE))q.result.createObjectStore(STORE);};
    q.onsuccess=()=>res(q.result);
    q.onerror=()=>rej(q.error);
  });
  return dbPromise;
}
async function dbLoad(){
  try{
    const db=await dbOpen();
    return await new Promise((res,rej)=>{
      const r=db.transaction(STORE,'readonly').objectStore(STORE).get(KEY);
      r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error);
    });
  }catch(e){return null;}
}
async function dbSave(state){
  try{
    const db=await dbOpen();
    await new Promise((res,rej)=>{
      const t=db.transaction(STORE,'readwrite');
      t.objectStore(STORE).put(state,KEY);
      t.oncomplete=res;t.onerror=()=>rej(t.error);
    });
  }catch(e){toast('本机存储失败，这次改动可能未保存');}
}
function save(){void dbSave(S);}
function defaultState(){
  return {tab:'menu',menu:{},favorites:[],pantry:[],history:[],cookbooks:{},
    config:{season:'春',goals:[],avoid:[],region:'北京市',recognize:{endpoint:'',credential:''}},
    shopView:'week',nutriView:'day',onlyFav:false,showGuide:false,openDay:'周一',initial:true};
}

/* ---------- 业务函数 ---------- */
function recipe(id){return RECIPES.find(r=>r.id===id);}
function mealName(m){return (MEALS.find(x=>x.id===m)||{name:''}).name;}
function courseName(c){return (COURSES.find(x=>x.id===c)||{name:''}).name;}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toast(msg){const t=document.getElementById('toast');if(!t)return;t.textContent=msg;t.classList.add('show');clearTimeout(t._tm);t._tm=setTimeout(()=>t.classList.remove('show'),2100);}
function slots(dayFilter,fn){
  (dayFilter?[dayFilter]:DAYS).forEach(d=>MEALS.forEach(m=>COURSES.forEach(c=>{
    const id=S.menu[d]&&S.menu[d][m.id]&&S.menu[d][m.id][c.id];
    if(id&&recipe(id))fn(d,m.id,c.id,id);
  })));
}
function filled(){
  let n=0,total=0;
  DAYS.forEach(d=>MEALS.forEach(m=>COURSES.forEach(c=>{
    total++;const id=S.menu[d]&&S.menu[d][m.id]&&S.menu[d][m.id][c.id];if(id&&recipe(id))n++;
  })));
  return {n,total};
}
function fits(r,m){return r.ms==='any'||r.ms===m||(r.ms==='ld'&&(m==='l'||m==='d'));}
function allowed(r){
  const c=S.config;
  if(r.avoid&&r.avoid.some(a=>c.avoid.includes(a)))return false;
  if(c.avoid.includes('高盐')&&r.ing.some(i=>i.n==='盐'&&parseQty(i.q).n>=1))return false;
  if(c.avoid.includes('辛辣')&&/辣|姜/.test(r.name+r.ing.map(i=>i.n).join('')))return false;
  if(c.avoid.includes('寒凉')&&/冬瓜|百合/.test(r.name+r.ing.map(i=>i.n).join('')))return false;
  return true;
}
/* 一道菜的优先级＝所用食材里最高优先级（数值越小越靠前） */
function dishScore(id){
  const r=recipe(id);if(!r||!r.ing.length)return 999;
  return Math.min(...r.ing.map(i=>prio({name:i.n,cat:foodCat(i.n)})));
}
/* 菜单顺序自动整理：只在「同一餐次 × 同一栏位」的 7 天序列内重排 */
function arrangeByPriority(){
  COURSES.forEach(c=>MEALS.forEach(m=>{
    const ids=DAYS.map(d=>S.menu[d]&&S.menu[d][m.id]&&S.menu[d][m.id][c.id]).filter(Boolean);
    ids.sort((a,b)=>dishScore(a)-dishScore(b));
    DAYS.forEach((d,i)=>{if(S.menu[d]&&S.menu[d][m.id])S.menu[d][m.id][c.id]=ids[i]||null;});
  }));
}
let OWNED=new Set();
function weight(r,m,c,used){
  if((used[r.id]||0)>=2)return 0;
  if(m==='b'&&c==='staple'&&r.ms==='any')return 0;
  let w=1+Math.random();
  const ownedIng=r.ing.filter(i=>OWNED.has(i.n));
  const hit=r.ing.length?ownedIng.length/r.ing.length:0;
  w+=hit*2.5;if(hit===1)w+=0.8;
  if(ownedIng.length){
    const best=Math.min(...ownedIng.map(i=>prio({name:i.n,cat:foodCat(i.n)})));
    w+=Math.max(0,(6-best/10))*0.7;
  }
  if(S.favorites.includes(r.id))w+=3;
  if(r.season===S.config.season)w+=1.2;
  if(S.config.goals.some(g=>r.goals.includes(g)))w+=1.5;
  if(m==='b'&&c==='staple')w+=0.8;
  if((m==='l'||m==='d')&&c==='veg')w+=0.6;
  if(r.ms==='any')w-=0.4;
  return w;
}
function generateMenu(){
  OWNED=new Set(S.pantry.map(p=>p.n));
  const used={};S.menu={};
  DAYS.forEach(d=>{
    S.menu[d]={};MEALS.forEach(m=>{
      S.menu[d][m.id]={};
      COURSES.forEach(c=>{
        const pool=RECIPES.filter(r=>r.course===c.id&&fits(r,m.id)&&allowed(r))
          .map(r=>({r,w:weight(r,m.id,c.id,used)})).filter(x=>x.w>0).sort((a,b)=>b.w-a.w);
        const pick=pool.length?pool[0].r:null;
        S.menu[d][m.id][c.id]=pick?pick.id:null;
        if(pick)used[pick.id]=(used[pick.id]||0)+1;
      });
    });
  });
  arrangeByPriority();
  save();
}
function parseQty(q){const m=String(q).match(/^([\d.]+)\s*(.*)$/);return m?{n:parseFloat(m[1]),unit:m[2]||''}:{n:1,unit:String(q)};}
function fmtQty(o){
  const u=o.unit;
  if(/^(半|适|少|若)/.test(u))return u+(o.n>1?' ×'+Math.round(o.n):'');
  return (Math.round(o.n*10)/10)+u;
}
/* 采购清单：全部菜位所需食材 − 已购清单；同名合为一项，不同单位分别累加后并列显示 */
function needed(day){
  const map={};
  slots(day,(d,m,c,id)=>{(recipe(id)||{ing:[]}).ing.forEach(i=>{
    const q=parseQty(i.q);
    if(!map[i.n])map[i.n]={units:{},cat:foodCat(i.n)};
    map[i.n].units[q.unit]=(map[i.n].units[q.unit]||0)+q.n;
  });});
  const owned=new Set(S.pantry.map(p=>p.n));
  return Object.keys(map).filter(n=>!owned.has(n)).map(n=>{
    const u=map[n].units;
    const qty=Object.keys(u).map(k=>fmtQty({n:u[k],unit:k})).join(' / ');
    return {name:n,qty,cat:map[n].cat};
  });
}
/* 营养统计：数值只能来自随工程交付的成分表；单位无法换算或表中无数值的项不计入。
   成分表数值为 null 时显示「暂无数据」，不用估值补齐。盐按菜谱用盐量估算并注明。 */
function nutrition(scope){
  const keys=['kcal','protein','fat','carb'];
  const sum={kcal:0,protein:0,fat:0,carb:0};
  const covered={kcal:false,protein:false,fat:false,carb:false};
  let missingCount=0,salt=0;
  const kinds=new Set();
  slots(scope==='day'?DAYS[0]:null,(d,m,c,id)=>{
    const r=recipe(id);if(!r)return;
    r.ing.forEach(i=>{
      kinds.add(i.n);
      if(i.n==='盐'){salt+=parseQty(i.q).n;return;}
      const q=parseQty(i.q),e=FOODS[i.n];
      const convertible=(q.unit==='g'||q.unit==='ml')&&e;
      if(!convertible){missingCount++;return;}
      const ratio=q.n/100;
      keys.forEach(k=>{
        if(typeof e[k]==='number'&&isFinite(e[k])){sum[k]+=e[k]*ratio;covered[k]=true;}
        else missingCount++;
      });
    });
  });
  const values={};keys.forEach(k=>values[k]=covered[k]?sum[k]:null);
  return {values,salt,kinds:kinds.size,days:scope==='day'?1:7,partial:missingCount>0};
}

/* ---------- 渲染 ---------- */
const view=document.getElementById('view');
function render(){renderTop();renderTabs();renderView();}
function renderTop(){
  const t=S.tab,titles={menu:'本周养生菜单',swap:'换菜',pantry:'食材录入',shop:'采购清单'};
  document.getElementById('topbar').innerHTML=
    (t==='menu'?'':'<button class="back" id="backBtn">‹ 返回</button>')+
    '<h1>'+titles[t]+'</h1>'+
    (t==='menu'?'<button class="ghost-btn" id="cfgBtn">配置</button>':'')+
    (t==='menu'?'<button class="ghost-btn" id="regenBtn">重排</button>':'');
  const b=document.getElementById('backBtn');if(b)b.onclick=()=>{S.tab='menu';save();render();view.scrollTop=0;};
  const c=document.getElementById('cfgBtn');if(c)c.onclick=openConfig;
  const g=document.getElementById('regenBtn');if(g)g.onclick=()=>{generateMenu();render();toast('已按已购清单优先级自动整理菜单');};
}
function renderTabs(){
  const n=needed(null).length;
  document.getElementById('tabbar').innerHTML=TABS.map(t=>
    '<button class="tab '+(S.tab===t.id?'on':'')+'" data-tab="'+t.id+'">'+
    '<svg viewBox="0 0 24 24">'+t.icon+'</svg><span>'+t.label+'</span>'+
    (t.id==='shop'&&n>0?'<span class="badge">'+n+'</span>':'')+'</button>').join('');
  document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>{S.tab=b.dataset.tab;save();render();view.scrollTop=0;});
}
function renderView(){
  view.innerHTML=({menu:renderMenu,swap:renderSwap,pantry:renderPantry,shop:renderShop}[S.tab]||renderMenu)();
}
function dishHTML(d,m,c,id){
  const r=recipe(id)||{name:'',ing:[],reason:''};
  const missing=r.ing.filter(x=>!S.pantry.some(p=>p.n===x.n));
  return '<div class="course-slot" data-day="'+d+'" data-meal="'+m+'" data-course="'+c+'">'+
    '<div class="dish" data-day="'+d+'" data-meal="'+m+'" data-course="'+c+'" data-id="'+id+'">'+
    '<span class="cs-label">'+courseName(c)+'</span>'+
    '<div class="dish-main"><div class="dish-name">'+esc(r.name)+'</div>'+
    '<div class="dish-meta">'+esc(r.reason||'')+
    (missing.length?' · <span class="missing">缺 '+missing.map(x=>esc(x.n)).join('、')+'</span>':' · 食材齐')+'</div></div>'+
    '<button class="fav '+(S.favorites.includes(id)?'on':'')+'" data-fav="'+id+'">★</button>'+
    '<span class="drag-handle">⋮⋮</span></div></div>';
}
function dayBlocks(){
  return DAYS.map(d=>{
    const total=MEALS.reduce((a,m)=>a+COURSES.reduce((x,c)=>x+((S.menu[d]&&S.menu[d][m.id]&&S.menu[d][m.id][c.id])?1:0),0),0);
    const open=S.openDay===d;
    return '<div class="day-block" data-day="'+d+'"><div class="day-head" data-fold="'+d+'">'+d+
      '<span>三餐四栏 · '+total+' / 12 道 · '+(open?'收起':'展开')+' ⌄</span></div>'+
      (open?MEALS.map(m=>
        '<div class="meal-block"><div class="meal-head">'+m.name+'<span class="mh">'+m.hint+'</span></div>'+
        '<div class="course-hints">'+COURSES.map(c=>c.name+'：'+c.hint).join(' ｜ ')+'</div>'+
        COURSES.map(c=>{
          const id=S.menu[d]&&S.menu[d][m.id]&&S.menu[d][m.id][c.id];
          return id?dishHTML(d,m.id,c.id,id):
            '<div class="course-slot" data-day="'+d+'" data-meal="'+m.id+'" data-course="'+c.id+'">'+
            '<div class="dish"><span class="cs-label">'+c.name+'</span>'+
            '<div class="dish-main"><div class="dish-meta">因忌口暂无可用菜</div></div></div></div>';
        }).join('')+'</div>').join(''):'')+'</div>';
  }).join('');
}
function nutriHTML(){
  const nu=nutrition(S.nutriView),labels=[['kcal','热量'],['protein','蛋白质'],['fat','脂肪'],['carb','碳水']];
  return '<div class="card tight"><div class="section-title" style="margin:0 0 .5rem">营养与指南参考 '+
    '<span class="hint">'+esc(S.config.region)+' · '+esc(S.config.season)+'季</span></div>'+
    '<div class="seg"><button data-nv="day" class="'+(S.nutriView==='day'?'on':'')+'">按天（周一）</button>'+
      '<button data-nv="week" class="'+(S.nutriView==='week'?'on':'')+'">整周合计</button></div>'+
    '<div class="nutri-grid">'+labels.map(([k,l])=>
      '<div><b'+(nu.values[k]===null?' class="nodata"':'')+'>'+(nu.values[k]===null?'暂无':Math.round(nu.values[k]))+'</b><span>'+l+'</span></div>').join('')+
      '<div><b>'+(Math.round(nu.salt*10)/10)+'</b><span>盐*</span></div></div>'+
    '<div class="guide-list"><div><b>食材种类</b>：'+nu.kinds+' 种 / '+nu.days+' 天 · 指南建议平均每天 12 种以上、每周 25 种以上</div>'+
      '<div><b>四栏对应</b>：主食≈谷薯类 · 荤菜≈鱼禽蛋瘦肉/奶豆 · 蔬菜与汤果≈蔬果类</div>'+
      '<div><b>食盐</b>：参考不超过 5g/天；<b>烹调油</b> 25~30g/天</div></div>'+
    '<button class="secondary" id="guideBtn">'+(S.showGuide?'收起':'查看')+'《中国居民膳食指南（2022）》核心推荐</button>'+
    (S.showGuide?'<div class="guide-list">'+GUIDE.map(g=>'<div>· '+g+'</div>').join('')+
      '<div class="muted" style="margin-top:.375rem">来源：中国营养学会《中国居民膳食指南（2022）》平衡膳食八准则与平衡膳食宝塔（2022）核心推荐。此处仅作参考展示，不做营养评价、体质判断或疾病诊断建议。</div></div>':'')+
    '<div class="muted" style="margin-top:.5rem">*盐为估算值（按菜谱用盐量）。成分表：'+esc(TABLE.meta.name||'食材-营养映射表')+
      ' · 版本 '+esc(TABLE.meta.version||'待标注')+'。'+(nu.partial?'部分食材无成分数值或用量单位无法换算，未计入。':'')+
      '无数据项显示「暂无数据」，不用估值补齐。</div></div>';
}
function renderMenu(){
  const items=needed(null),f=filled();
  return '<div class="card tight"><div class="summary"><div>'+
      '<div class="muted">本周采购清单摘要</div><div><span class="num">'+items.length+'</span> <span class="muted">项待买</span></div></div>'+
      '<button class="ghost-btn" id="goShop">去查看</button></div>'+
      '<div class="muted" style="margin-top:.5rem">已购清单 '+S.pantry.length+' 项 · 菜单已按蔬果 → 水产 → 肉类 → 其余自动整理，采购清单同顺序</div></div>'+
    nutriHTML()+
    '<div class="section-title">按天三餐 · 每餐四栏 <span class="hint">'+f.n+' / '+f.total+' 道 · 点日期展开</span></div>'+
    dayBlocks()+
    '<button class="secondary" id="histBtn">从历史复用</button>'+
    '<div class="footnote">数据仅存本机 · 删除主屏图标或清理网站数据即失</div>';
}
function renderSwap(){
  let list=RECIPES.filter(allowed);
  if(S.onlyFav)list=list.filter(r=>S.favorites.includes(r.id));
  return '<div class="seg"><button data-of="0" class="'+(!S.onlyFav?'on':'')+'">全部候选</button>'+
    '<button data-of="1" class="'+(S.onlyFav?'on':'')+'">只看喜爱</button></div>'+
    '<div class="muted" style="margin-bottom:.5rem">选一道菜后，再选要替换的「某天某餐」位置；菜会自动放进它所属的栏位。</div>'+
    '<div class="card">'+(list.length?list.map(r=>{
      const missing=r.ing.filter(x=>!S.pantry.some(p=>p.n===x.n));
      const mt=r.ms==='any'?'三餐通用':(r.ms==='b'?'早餐':'午 / 晚餐');
      const fav=S.favorites.includes(r.id),cb=S.cookbooks[r.id];
      return '<div class="list-item"><div class="t"><b>'+esc(r.name)+
        (cb?'<span class="cook-tag">有菜谱</span>':'')+'</b><span>'+courseName(r.course)+' · '+mt+' · '+esc(r.reason)+
        ' · '+(missing.length?'<span class="missing">缺 '+missing.map(m=>esc(m.n)).join('、')+'</span>':'食材齐')+'</span></div>'+
        (fav?'<button class="mini-btn" data-cook="'+r.id+'">'+(cb?'菜谱':'+ 菜谱')+'</button>':'')+
        '<button class="ghost-btn" data-pick="'+r.id+'">选用</button></div>';
    }).join(''):'<div class="empty">还没有标过喜爱，去周菜单点星标</div>')+'</div>'+
    '<div class="footnote">只给「喜爱」的菜加菜谱：可填外网链接或图文内容，仅存本机<br>替换后采购清单与营养参考自动重算</div>';
}
function renderPantry(){
  const order=S.pantry.map((p,i)=>i).sort((a,b)=>
    prio({name:S.pantry[a].n,cat:foodCat(S.pantry[a].n)})-prio({name:S.pantry[b].n,cat:foodCat(S.pantry[b].n)}));
  return '<div class="entry-grid">'+
    '<button class="entry" data-rec="photo"><div class="ic"><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3"/></svg></div><b>拍照识别</b><span>给物品拍照</span></button>'+
    '<button class="entry" data-rec="receipt"><div class="ic"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/></svg></div><b>扫购物小票</b><span>拍一张小票</span></button>'+
    '</div><div class="notice">仅用于拍摄食材或购物小票以识别食材（首次拍照时会向浏览器请求相机授权）。'+PRIVACY_1+'<br>'+PRIVACY_2+'<br>识别结果必须人工勾选、增删改、填数量后确认；小票品名解析同样必须人工确认。</div>'+
    '<div class="section-title">已购清单（已有食材）<span class="hint">'+S.pantry.length+' 项 · 按优先级排序</span></div>'+
    '<div class="muted" style="margin-bottom:.5rem">确认后的食材进这里；顺序与采购清单一致：蔬果 → 水产 → 肉类 → 其余。菜单会自动按这个顺序整理。</div>'+
    '<div class="card">'+(order.length?order.map(i=>{const p=S.pantry[i];return '<div class="pantry-row"><span class="name">'+esc(p.n)+'</span>'+
      '<input value="'+esc(p.q)+'" data-pq="'+i+'" aria-label="数量">'+
      '<button class="mini-btn" data-pdel="'+i+'">删除</button></div>';}).join(''):
      '<div class="empty">已购清单为空，可按需拍照或扫小票添加</div>')+'</div>'+
    '<button class="secondary" id="addManual">手动添加一项</button>'+
    '<div class="footnote">确认后自动冲抵采购清单，并按优先级自动整理菜单顺序</div>';
}
function renderShop(){
  const items=needed(S.shopView==='day'?DAYS[0]:null).sort((a,b)=>prio(a)-prio(b));
  const groups={};items.forEach(i=>(groups[i.cat]=groups[i.cat]||[]).push(i));
  return '<div class="seg"><button data-sv="week" class="'+(S.shopView==='week'?'on':'')+'">整周合计</button>'+
    '<button data-sv="day" class="'+(S.shopView==='day'?'on':'')+'">按天（周一三餐四栏）</button></div>'+
    '<div class="muted" style="margin-bottom:.5rem">按采购优先级排列：蔬果 → 水产 → 肉类 → 蛋类 → 其余类别；两种视图同顺序。'+
    '已购清单 '+S.pantry.length+' 项食材，生成菜单与整理顺序时优先使用。</div>'+
    (items.length?CATS.filter(c=>groups[c]&&groups[c].length).map(c=>
      '<div class="section-title">'+c+'</div><div class="card">'+
      groups[c].map(i=>'<div class="shop-row"><span class="check" data-buy="'+esc(i.name)+'"></span>'+
        '<span class="shop-name">'+esc(i.name)+'</span><span class="shop-qty">'+esc(i.qty)+'</span></div>').join('')+
      '</div>').join(''):
      '<div class="card"><div class="empty">清单为空，食材已齐</div></div>')+
    '<div class="footnote">勾选「已买」回写为已购清单并移出本清单<br>清单由周菜单自动生成，菜单或食材变化后自动重算</div>';
}

/* ---------- 交互（事件委托） ---------- */
view.addEventListener('click',e=>{
  if(suppressClick){suppressClick=false;return;}
  const q=s=>e.target.closest(s);
  if(q('#goShop')){S.tab='shop';save();render();return;}
  if(q('#histBtn')){openHistory();return;}
  if(q('#addManual')){openManual();return;}
  if(q('#guideBtn')){S.showGuide=!S.showGuide;save();renderView();return;}
  let b;
  if((b=q('[data-fold]'))){S.openDay=b.dataset.fold;save();renderView();return;}
  if((b=q('[data-nv]'))){S.nutriView=b.dataset.nv;save();renderView();return;}
  if((b=q('[data-sv]'))){S.shopView=b.dataset.sv;save();renderView();return;}
  if((b=q('[data-of]'))){S.onlyFav=b.dataset.of==='1';save();renderView();return;}
  if((b=q('[data-fav]'))){toggleFav(b.dataset.fav);return;}
  if((b=q('[data-rec]'))){startRecognition(b.dataset.rec);return;}
  if((b=q('[data-pq]'))){return;}
  if((b=q('[data-pdel]'))){S.pantry.splice(+b.dataset.pdel,1);arrangeByPriority();save();render();toast('已删除，清单与菜单顺序已自动重排');return;}
  if((b=q('[data-pick]'))){openPickTarget(b.dataset.pick);return;}
  if((b=q('[data-cook]'))){openCookbook(b.dataset.cook);return;}
  if((b=q('[data-buy]'))){buy(b.dataset.buy);return;}
  const dish=q('.dish');if(dish&&dish.dataset.id&&!dragging)openDish(dish.dataset.day,dish.dataset.meal,dish.dataset.course);
});
view.addEventListener('change',e=>{
  const b=e.target.closest('[data-pq]');if(!b)return;
  S.pantry[+b.dataset.pq].q=b.value;save();toast('数量已保存');
});
function toggleFav(id){
  const i=S.favorites.indexOf(id);
  if(i>=0)S.favorites.splice(i,1);else S.favorites.push(id);
  save();renderView();toast(i>=0?'已取消喜爱':'已标喜爱，重新生成时会适当提高出现频率');
}
function buy(name){
  const it=needed(null).concat(needed(DAYS[0])).find(x=>x.name===name);
  S.pantry.push({n:name,q:it?it.qty:'适量'});arrangeByPriority();save();render();toast('已回写已购清单，菜单按优先级自动整理');
}

/* ---------- 弹层 ---------- */
const overlay=document.getElementById('overlay'),sheet=document.getElementById('sheet');
function showSheet(title,html,mount){
  sheet.innerHTML='<div class="sheet-head"><b>'+title+'</b><button id="closeSheet">完成</button></div>'+html;
  overlay.classList.add('show');
  document.getElementById('closeSheet').onclick=closeSheet;
  if(mount)mount();
}
function closeSheet(){overlay.classList.remove('show');}
overlay.addEventListener('click',e=>{if(e.target===overlay)closeSheet();});
function openConfig(){
  const c=S.config,rc=c.recognize||{endpoint:'',credential:''};
  showSheet('养生依据配置',
    '<div class="field"><label>所在地区（省市，不采集精确定位）</label><select id="cfgRegion">'+
      REGIONS.map(r=>'<option '+(c.region===r?'selected':'')+'>'+r+'</option>').join('')+'</select></div>'+
    '<div class="field"><label>季节节气</label><select id="cfgSeason">'+
      ['春','夏','秋','冬'].map(s=>'<option '+(c.season===s?'selected':'')+'>'+s+'</option>').join('')+'</select></div>'+
    '<div class="field"><label>忌口（可多选，优先级最高）</label><div class="chips" id="cfgAvoid">'+
      AVOIDS.map(a=>'<button class="chip '+(c.avoid.includes(a)?'on':'')+'" data-v="'+a+'">'+a+'</button>').join('')+'</div></div>'+
    '<div class="field"><label>营养目标（可多选）</label><div class="chips" id="cfgGoals">'+
      GOALS.map(g=>'<button class="chip '+(c.goals.includes(g)?'on':'')+'" data-v="'+g+'">'+g+'</button>').join('')+'</div></div>'+
    '<div class="field"><label>云端识别接口（可选，仅存本机；不锁定厂商）</label>'+
      '<input id="cfgEndpoint" placeholder="https://..." value="'+esc(rc.endpoint)+'" aria-label="接口地址"><div class="muted" style="margin:.4rem 0 .5rem">留空＝不联网，拍照后直接进人工确认清单。</div>'+
      '<input id="cfgCredential" placeholder="凭据（可选，仅存本机）" value="'+esc(rc.credential)+'" aria-label="凭据"></div>'+
    '<div class="notice">菜单生成参考《中国居民膳食指南（2022）》八准则：谷类为主、餐餐有蔬菜、每天吃早餐、食物多样、少盐少油。每餐按主食／荤菜蛋白／蔬菜／汤或水果四栏搭配；已购清单里的食材在生成时优先使用。这些只是饮食偏好与忌口标签，不做体质判断，也不做疾病诊断或治疗建议。<br>'+PRIVACY_1+'<br>'+PRIVACY_2+'<br>数据仅存本机，删除主屏图标或清理网站数据即失。</div>'+
    '<button class="primary" id="cfgSave">保存并重新生成三餐四栏菜单</button>',
    ()=>{
      sheet.querySelectorAll('#cfgAvoid .chip,#cfgGoals .chip').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
      document.getElementById('cfgSave').onclick=()=>{
        const url=document.getElementById('cfgEndpoint').value.trim();
        if(url&&!/^https?:\/\//i.test(url)){toast('接口地址需以 http:// 或 https:// 开头');return;}
        c.region=document.getElementById('cfgRegion').value;
        c.season=document.getElementById('cfgSeason').value;
        c.avoid=[...document.querySelectorAll('#cfgAvoid .chip.on')].map(b=>b.dataset.v);
        c.goals=[...document.querySelectorAll('#cfgGoals .chip.on')].map(b=>b.dataset.v);
        c.recognize={endpoint:url,credential:document.getElementById('cfgCredential').value.trim()};
        generateMenu();closeSheet();render();toast('配置已保存，三餐四栏菜单按新依据重新生成');
      };
    });
}
function openHistory(){
  if(!S.history.length)S.history=[{label:'上一版菜单',menu:JSON.parse(JSON.stringify(S.menu))}];
  const cnt=menu=>{let n=0;DAYS.forEach(d=>MEALS.forEach(m=>COURSES.forEach(c=>{
    const id=menu[d]&&menu[d][m.id]&&menu[d][m.id][c.id];if(id&&recipe(id))n++;})));return n;};
  showSheet('从历史复用','<div class="muted" style="margin-bottom:.5rem">把过去某周的三餐四栏菜单一键套用到本周，套用后采购清单自动重算；本机保留最近 12 周。</div>'+
    S.history.map((h,i)=>'<div class="list-item"><div class="t"><b>'+esc(h.label)+'</b><span>共 '+cnt(h.menu)+' 道菜</span></div>'+
      '<button class="ghost-btn" data-hist="'+i+'">套用</button></div>').join('')+
    '<button class="secondary" id="saveHist">把当前菜单存为历史</button>',
    ()=>{
      sheet.querySelectorAll('[data-hist]').forEach(b=>b.onclick=()=>{
        S.menu=JSON.parse(JSON.stringify(S.history[+b.dataset.hist].menu));save();closeSheet();render();toast('已复用历史菜单，清单已重算');
      });
      document.getElementById('saveHist').onclick=()=>{
        S.history.unshift({label:'历史菜单 '+(S.history.length+1),menu:JSON.parse(JSON.stringify(S.menu))});
        if(S.history.length>12)S.history.length=12;
        save();closeSheet();toast('已存入本机历史（最多 12 周）');
      };
    });
}
function openDish(d,m,c){
  const id=S.menu[d]&&S.menu[d][m]&&S.menu[d][m][c];if(!id)return;const r=recipe(id);
  showSheet(r.name,
    '<div class="muted" style="margin-bottom:.625rem">'+courseName(c)+' · '+esc(r.reason)+' · 食材：'+r.ing.map(x=>esc(x.n)+' '+esc(x.q)).join('、')+'</div>'+
    '<div class="field"><label>与另一餐的「'+courseName(c)+'」交换</label><div class="chips">'+
      DAYS.map(day=>MEALS.map(mm=>(day===d&&mm.id===m)?'':
        '<button class="chip" data-move="'+day+'|'+mm.id+'">'+day+mm.name+'</button>').join('')).join('')+'</div></div>'+
    (S.favorites.includes(id)?cookBlock(id):'')+
    '<button class="secondary" id="favBtn">'+(S.favorites.includes(id)?'取消喜爱':'标为喜爱')+'</button>'+
    '<button class="secondary" id="toSwap">去「换菜」替换这道</button>'+
    '<button class="secondary" id="delBtn">从本栏移除</button>',
    ()=>{
      sheet.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{
        const parts=b.dataset.move.split('|'),day=parts[0],mm=parts[1];
        const tmp=S.menu[day][mm][c];S.menu[day][mm][c]=id;S.menu[d][m][c]=tmp;
        save();closeSheet();render();toast('已与 '+day+mealName(mm)+' 的'+courseName(c)+'交换，清单已重算');
      });
      const ck=sheet.querySelector('[data-cook]');if(ck)ck.onclick=()=>openCookbook(id);
      document.getElementById('favBtn').onclick=()=>{toggleFav(id);closeSheet();};
      document.getElementById('toSwap').onclick=()=>{S.tab='swap';save();closeSheet();render();};
      document.getElementById('delBtn').onclick=()=>{S.menu[d][m][c]=null;save();closeSheet();render();toast('已移除，清单已重算');};
    });
}
function cookBlock(id){
  const cb=S.cookbooks[id];
  if(!cb)return '<div class="card tight"><div class="muted">这道菜还没有菜谱。你可以给它加一个外网链接或图文内容。</div>'+
    '<button class="secondary" data-cook="'+id+'">添加菜谱</button></div>';
  return '<div class="card tight"><div class="section-title" style="margin:0 0 .5rem">我的菜谱'+
    '<span class="hint">'+(cb.url?'含外网链接':'仅本机内容')+'</span></div>'+
    (cb.title?'<div class="dish-name" style="margin-bottom:.375rem">'+esc(cb.title)+'</div>':'')+
    (cb.text?'<div class="cook-text">'+esc(cb.text)+'</div>':'')+
    (cb.url?'<a class="cook-link" href="'+esc(cb.url)+'" target="_blank" rel="noopener noreferrer">在浏览器打开菜谱 ↗</a>':'')+
    '<button class="secondary" data-cook="'+id+'">编辑菜谱</button></div>';
}
function openCookbook(id){
  const r=recipe(id),cb=S.cookbooks[id]||{title:'',url:'',text:''};
  showSheet('「'+esc(r.name)+'」的菜谱',
    '<div class="notice">菜谱由你自己填：外网链接（http/https）或图文文字，仅存本机、不上传、不自动抓取外网内容。外链用新窗口打开，仅联网时可用；离线时不影响其它功能。图文内容以文字与图片地址承载，不上传图片。</div>'+
    '<div class="field"><label>标题（可选）</label><input id="cbTitle" value="'+esc(cb.title||'')+'"></div>'+
    '<div class="field"><label>外网链接（可选）</label><input id="cbUrl" placeholder="https://..." value="'+esc(cb.url||'')+'"></div>'+
    '<div class="field"><label>图文内容（做法 / 配料 / 图片地址，可选）</label><textarea id="cbText" placeholder="把做法、配料或图片链接贴在这里">'+esc(cb.text||'')+'</textarea></div>'+
    '<button class="primary" id="cbSave">保存菜谱</button>'+
    (S.cookbooks[id]?'<button class="secondary" id="cbDel">删除这道菜的菜谱</button>':''),
    ()=>{
      document.getElementById('cbSave').onclick=()=>{
        const url=document.getElementById('cbUrl').value.trim();
        if(url&&!/^https?:\/\//i.test(url)){toast('链接需以 http:// 或 https:// 开头');return;}
        const title=document.getElementById('cbTitle').value.trim(),text=document.getElementById('cbText').value.trim();
        if(!url&&!text&&!title)delete S.cookbooks[id];else S.cookbooks[id]={title,url,text};
        save();closeSheet();render();toast('菜谱已保存到本机');
      };
      const del=document.getElementById('cbDel');
      if(del)del.onclick=()=>{delete S.cookbooks[id];save();closeSheet();render();toast('已删除这道菜的菜谱');};
    });
}
function openPickTarget(id){
  const r=recipe(id),c=r.course;
  showSheet('把「'+r.name+'」放到哪一餐',
    '<div class="muted" style="margin-bottom:.625rem">将替换「'+courseName(c)+'」栏的那一格，替换后清单与营养参考自动重算。</div>'+
    DAYS.map(d=>'<div class="section-title">'+d+'</div><div class="card tight">'+
      MEALS.filter(m=>fits(r,m.id)).map(m=>'<button class="chip" data-rep="'+d+'|'+m.id+'">'+d+m.name+' · '+courseName(c)+'</button>').join('')+
      '</div>').join(''),
    ()=>{
      sheet.querySelectorAll('[data-rep]').forEach(b=>b.onclick=()=>{
        const parts=b.dataset.rep.split('|');S.menu[parts[0]][parts[1]][c]=id;save();closeSheet();render();toast('已替换，清单与营养已重算');
      });
    });
}
function openManual(){
  showSheet('手动添加食材',
    '<div class="field"><label>食材名称</label><input id="mName" placeholder="如：山药"></div>'+
    '<div class="field"><label>数量</label><input id="mQty" placeholder="如：150g" value="适量"></div>'+
    '<button class="primary" id="mSave">确认添加</button>',
    ()=>{document.getElementById('mSave').onclick=()=>{
      const n=document.getElementById('mName').value.trim();if(!n){toast('请填写食材名称');return;}
      S.pantry.push({n,q:document.getElementById('mQty').value.trim()||'适量'});
      arrangeByPriority();save();closeSheet();render();toast('已写入已购清单，菜单按优先级自动整理');
    };});
}

/* ---------- 拍照 / 小票：云端识别（可替换接口）+ 人工确认清单 ---------- */
let pending=[],recType='photo';
function parseRecognition(data){
  const arr=Array.isArray(data)?data:(data&&Array.isArray(data.items)?data.items:null);
  if(!arr)return [];
  return arr.map(x=>({n:String(x.name||x.n||'').trim(),q:String(x.qty||x.q||'适量'),on:true}))
    .filter(x=>x.n).slice(0,40);
}
async function callRecognition(file,type){
  const cfg=(S.config&&S.config.recognize)||{};
  if(!cfg.endpoint)return [];
  /* 图片只在内存中组装请求：不落盘、不缓存、不生成持久 URL、不写入 IndexedDB、不留在 DOM。
     请求返回（或失败）后局部变量即出作用域，图片数据立即释放＝「用完即删」。 */
  const form=new FormData();
  form.append('image',file,file.name||'image.jpg');
  form.append('kind',type==='receipt'?'receipt':'photo');
  const headers={};
  if(cfg.credential)headers.Authorization=cfg.credential;
  try{
    const resp=await fetch(cfg.endpoint,{method:'POST',headers,body:form});
    if(!resp.ok)throw new Error('HTTP '+resp.status);
    return parseRecognition(await resp.json());
  }catch(e){
    toast('识别请求失败，可在确认清单里手动添加');
    return [];
  }
}
function startRecognition(type){
  recType=type;
  const input=document.getElementById('cameraInput');
  if(!input)return;
  input.value='';
  input.onchange=async()=>{
    const file=input.files&&input.files[0];
    if(!file)return;
    const list=await callRecognition(file,type);
    input.value='';                 // 释放对图片文件的引用
    pending=list;
    openRecognition(type,list.length?'':'未识别到条目或未配置识别接口，可在下方手动添加');
  };
  input.click();
}
function openRecognition(type,note){
  showSheet(type==='photo'?'拍照识别 · 结果确认':'小票识别 · 结果确认',
    '<div class="notice">'+PRIVACY_1+'<br>'+PRIVACY_2+'<br>此处必须人工勾选、增删改、填数量后确认；小票品名解析同样必须人工确认。'+(note?'<br>'+esc(note):'')+'</div>'+
    '<div class="card" id="recList"></div>'+
    '<button class="secondary" id="recAdd">增加一项</button>'+
    '<button class="primary" style="margin-top:.625rem" id="recOk">确认并冲抵采购清单</button>',
    ()=>{
      const draw=()=>{
        document.getElementById('recList').innerHTML=pending.map((p,i)=>
          '<div class="pantry-row"><span class="check '+(p.on?'on':'')+'" data-ron="'+i+'">'+(p.on?'✓':'')+'</span>'+
          '<span class="name">'+esc(p.n)+'</span><input value="'+esc(p.q)+'" data-rq="'+i+'" aria-label="数量">'+
          '<button class="mini-btn" data-rdel="'+i+'">删除</button></div>').join('')||'<div class="empty">无识别项，可点下方「增加一项」</div>';
        document.querySelectorAll('[data-ron]').forEach(b=>b.onclick=()=>{pending[+b.dataset.ron].on=!pending[+b.dataset.ron].on;draw();});
        document.querySelectorAll('[data-rdel]').forEach(b=>b.onclick=()=>{pending.splice(+b.dataset.rdel,1);draw();});
        document.querySelectorAll('[data-rq]').forEach(b=>b.onchange=()=>pending[+b.dataset.rq].q=b.value);
      };
      draw();
      document.getElementById('recAdd').onclick=()=>{pending.push({n:'新食材',q:'适量',on:true});draw();};
      document.getElementById('recOk').onclick=()=>{
        pending.filter(p=>p.on).forEach(p=>{
          const i=S.pantry.findIndex(x=>x.n===p.n);if(i>=0)S.pantry[i].q=p.q;else S.pantry.push({n:p.n,q:p.q});
        });
        pending=[];
        arrangeByPriority();save();closeSheet();render();toast('已确认写入已购清单，菜单按优先级自动整理');
      };
    });
}

/* ---------- 长按拖拽到某天某餐的同栏位（指针事件，不依赖桌面 drag-and-drop） ---------- */
let pressTimer=null,dragging=null,suppressClick=false;
view.addEventListener('pointerdown',e=>{
  const card=e.target.closest('.dish');if(!card||!card.dataset.id||e.target.closest('button'))return;
  const d=card.dataset.day,m=card.dataset.meal,c=card.dataset.course,id=card.dataset.id;
  pressTimer=setTimeout(()=>{
    const g=document.createElement('div');g.className='ghost-drag';g.textContent=(recipe(id)||{}).name||'';
    g.style.left=(e.clientX-40)+'px';g.style.top=(e.clientY-18)+'px';
    document.body.appendChild(g);
    dragging={d,m,c,id,ghost:g};document.body.classList.add('dragging');
    toast('拖到目标餐的「'+courseName(c)+'」栏松手');
  },350);
});
view.addEventListener('pointermove',e=>{
  if(!dragging)return;
  dragging.ghost.style.left=(e.clientX-40)+'px';dragging.ghost.style.top=(e.clientY-18)+'px';
  document.querySelectorAll('.course-slot').forEach(b=>b.classList.remove('drop'));
  const el=document.elementFromPoint(e.clientX,e.clientY);
  const slot=el&&el.closest&&el.closest('.course-slot');if(slot&&slot.dataset.course===dragging.c)slot.classList.add('drop');
});
function endDrag(e){
  clearTimeout(pressTimer);
  if(!dragging)return;
  const d=dragging.d,m=dragging.m,c=dragging.c,ghost=dragging.ghost;
  const el=document.elementFromPoint(e.clientX,e.clientY);
  const slot=el&&el.closest&&el.closest('.course-slot');
  if(slot&&slot.dataset.course!==c){toast('只能拖到同类的「'+courseName(c)+'」栏');}
  else if(slot&&(slot.dataset.day!==d||slot.dataset.meal!==m)){
    const td=slot.dataset.day,tm=slot.dataset.meal;
    const tmp=S.menu[td][tm][c];S.menu[td][tm][c]=S.menu[d][m][c];S.menu[d][m][c]=tmp;
    save();toast('已与 '+td+mealName(tm)+' 的'+courseName(c)+'交换，清单已重算');
  }
  ghost.remove();document.body.classList.remove('dragging');
  document.querySelectorAll('.course-slot').forEach(b=>b.classList.remove('drop'));
  dragging=null;suppressClick=true;setTimeout(()=>suppressClick=false,60);
  render();
}
view.addEventListener('pointerup',endDrag);
view.addEventListener('pointercancel',endDrag);

/* ---------- 启动 ---------- */
async function init(){
  S=await dbLoad()||defaultState();
  S.cookbooks=S.cookbooks||{};
  S.config=S.config||defaultState().config;
  S.config.recognize=S.config.recognize||{endpoint:'',credential:''};
  if(S.initial||!S.menu||!Object.keys(S.menu).length){generateMenu();S.initial=false;save();}
  render();
  if('serviceWorker' in navigator){
    navigator.serviceWorker.register('./sw.js').catch(()=>{});
  }
  /* 供本地校验脚本读取，不参与界面逻辑 */
  window.__APP__={get S(){return S;},generateMenu,arrangeByPriority,needed,nutrition,filled,allowed,fits,dishScore,prio,DAYS,MEALS,COURSES,RECIPES,FOODS};
}
init();
})();
