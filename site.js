(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],en=document.documentElement.lang==='en',t=(cn,us)=>en?us:cn;
const gear=q('#gear9'),panel=q('#panel9'),mobile=q('#mobileRig'),rig=q('.rig');
const graphics=panel.querySelector('.graphics'),defaults=document.createElement('button');
defaults.type='button';defaults.textContent=t('恢复默认','Defaults');graphics.append(defaults);panel.prepend(graphics);
defaults.onclick=()=>{graphics.querySelector('select').value='high';graphics.querySelectorAll('input').forEach(el=>el.checked=true);graphics.dispatchEvent(new Event('change',{bubbles:true}))};
gear.title=gear.getAttribute('aria-label');
function settings(on){gear.setAttribute('aria-expanded',on);gear.textContent=on?'×':'⚙';gear.setAttribute('aria-label',on?t('收起图形设置','Close graphics settings'):gear.title);panel.hidden=!on}
gear.onclick=()=>settings(panel.hidden);
addEventListener('message',e=>{if(e.data&&e.data.type==='agent-height'){const f=document.querySelector('.agent-shell iframe');if(f)f.style.height=Math.max(700,e.data.height)+'px'}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){settings(false);gear.focus({preventScroll:true})}});
document.addEventListener('click',e=>{if(!panel.hidden&&!rig.contains(e.target))settings(false)});
mobile.onclick=()=>{settings(false);const on=rig.classList.toggle('show9');mobile.setAttribute('aria-expanded',on);mobile.textContent=t('探索 3D 技术架构','Explore 3D architecture')+(on?' −':' ＋');dispatchEvent(new Event('resize'))};
const sections={overview:['jobs','edu'],engineering:['engineering'],ai:['ai'],product:['engineering']};
const routes={overview:['jobs','edu','projects','prs','stack','patents'],engineering:['plugin','timeout','demo'],ai:['method','progress','research','tools'],product:['douyin','authorStats','postList','radar84','onePost']};
const captions={engineering:['01 / ENGINEERING',t('架构与工程','Architecture & Engineering')],ai:['02 / AI WORKFLOW','AI & Agent'],product:['03 / PRODUCT LAB',t('产品实验室','Product Lab')]};
const bench=q('#engineering'),head=q('.labhead') ;
const jobIP=q('[data-part=jobs] .ip84'),fold=document.createElement('details'),summary=document.createElement('summary');
summary.textContent=t('查看专利名称、公开号与技术摘要','View patent titles, publication numbers and summaries');
fold.id='patents';fold.className='screen fold9';jobIP.before(fold);fold.append(summary,jobIP);
const story=document.createElement('div');story.id='story';bench.append(story);
const cases=[
 ['01','智慧会议平台架构','Meeting platform architecture','保伦 · 服务端架构','Baolun · Backend architecture','哪些能力由业务服务负责，哪些由平台统一处理？','What belongs in each service, and what should the platform handle?',
 '我独立完成了智慧会议平台的服务端架构设计与基础设施重建。规划服务边界时，我先梳理设备管理、会议控制等实际业务流程，再判断哪些能力需要独立成服务。',
 'I independently designed the backend and rebuilt its infrastructure. I mapped workflows such as device management and meeting control before deciding which capabilities warranted separate services.'],
 ['02','桌面应用可靠性','Desktop reliability','StellarDraw · 开源项目','StellarDraw · Open source','用户关闭插件后，后台任务可能还在运行。','Background work can outlive the plugin window.',
 '在 StellarDraw 中，我把“停止等待”和“释放插件”分开处理。先阻止新调用，再等已有任务和回调结束后释放资源。这样做可能延长卸载时间，但仍在执行的代码不会突然失去它依赖的资源。',
 'In StellarDraw I separated cancelling a wait from releasing a plugin. I block new calls, then wait for active tasks and callbacks. Cleanup can take longer, but running code keeps the resources it needs.'],
 ['03','零售交易一致性','Retail transaction consistency','POS · 独立模拟','POS · Simulation','同样是重复操作，为什么扫码可以累加，付款却要拦截？','Why count a second scan but block a second payment?',
 '连续扫描同一件商品，可以表示顾客买了两件；支付超时后再次点击，却可能造成重复扣款。这个模型把两种操作分开：购物车逐次记录、允许撤销；付款结果未知时先查询原交易，确认失败后才允许重试。',
 'Two scans can mean two items, but two payment attempts can charge a customer twice. This model lets cashiers undo a scan. After a timeout it checks the original transaction before allowing another attempt.']
];
const nodes=cases.map(([n,cn,us,source,src,title,h,copy,text])=>{const el=document.createElement('article');el.innerHTML=`<div class="storyLabel"><small>${n} / ${t(source,src)}</small><h3>${t(cn,us)}</h3></div><div><strong>${t(title,h)}</strong><p>${t(copy,text)}</p></div>`;story.append(el);return el});
nodes[0].lastChild.insertAdjacentHTML('beforeend',`<div class="choices91"><div><b>${t('租户隔离｜为什么共用数据库？','Tenant isolation · Why share a database?')}</b><p>${t('我评估过混合隔离方案，但它会增加实现复杂度和维护成本。最终选择共享数据库，通过统一过滤器按租户 ID 限定数据访问范围。','I considered a hybrid model but ruled it out because of implementation complexity and maintenance costs. I chose a shared database with a common filter scoped by tenant ID.')}</p></div><div><b>${t('网关选型｜为什么从 Ocelot 切到 YARP？','Gateway migration · Why YARP?')}</b><p>${t('当时的 Ocelot 配置较复杂，现有扩展方式也难以实现业务所需的部分自定义转换。我比较了两种网关的扩展方式，并参考转发性能对比，最终将网关迁移至 YARP。','Our Ocelot setup was complex to configure and made some custom transformations difficult to implement. I compared the extension options, reviewed forwarding performance benchmarks, and migrated the gateway to YARP.')}</p></div></div>`);
const actions=[['plugin','模拟插件安全退出','Simulate cleanup'],['demo','试算扫码与撤销','Try scanning and undo'],['timeout','模拟支付后未收到回执','Try a missing payment response']];
for(const [id,cn,us] of actions){const button=document.createElement('button');button.textContent=t(cn,us);button.dataset.lab=id;button.onclick=()=>change(location.hash==='#'+id?'engineering':id);nodes[id==='plugin'?1:2].lastChild.append(button)}
const xp=q('#xp'),demo=q('#demo');
function placeLab(key,id){
 story.hidden=key!=='engineering';
 if(story.hidden){q('#tabs8').after(xp);return}
 const active=routes.engineering.includes(id);
 all('[data-lab]').forEach(b=>b.setAttribute('aria-expanded',b.dataset.lab===id));
 if(!active){xp.hidden=demo.hidden=true;return}
 const article=nodes[id==='plugin'?1:2];article.append(id==='demo'?demo:xp);
}
q('#tabs8').before(Object.assign(document.createElement('p'),{id:'intro9'}));
const tabs=all('#tabs8 button'),switches=all('#douyin .switcher button');
function change(id){if(location.hash==='#'+id)render();else location.hash=id}
tabs.forEach(b=>b.onclick=()=>change(b.dataset.route));switches.forEach(b=>b.onclick=()=>change(b.getAttribute('aria-controls')));
const params=new URLSearchParams(location.search),pref=params.get('view');
function render(){
 const id=location.hash.slice(1),key=Object.keys(routes).find(k=>k===id||routes[k].includes(id))||({hr:'overview',engineer:'engineering',engineering:'engineering',product:'product',ai:'ai'})[pref]||'overview';
 settings(false);document.body.dataset.page=key;
 all('#reading > [data-part]').forEach(el=>el.classList.toggle('off9',!sections[key].includes(el.dataset.part)));
 const aiBlock=q('[data-part="ai"]'),legacy=q('#engineering');
 if(aiBlock){aiBlock.hidden=key!=='ai';legacy.hidden=key==='ai'}
 all('.links a').forEach(a=>a.setAttribute('aria-current',a.hash==='#'+key?'page':'false'));q('.lang').search='?view='+key;q('.lang').hash=location.hash;
 if(id==='patents'){fold.closest('[data-part=jobs]').classList.remove('off9');fold.parentElement.open=true;fold.open=true}
 if(['prs','projects','stack'].includes(id))q(`[data-part=${id}]`).classList.remove('off9');
 if(key!=='engineering')placeLab(key,id);
 if(key!=='overview'){
 const [label,title]=captions[key];head.querySelector('small').textContent=label;head.querySelector('h2').textContent=title;
 q('#intro9').textContent=key==='ai'?t('我先读需求，确定要验证的问题，再让多个 Agent 分别审查。意见不一致时，我回到代码和测试做判断，把可复用的经验整理成 Skill 和索引。','I scope the problem before asking agents for separate reviews. I resolve disagreements with code and tests, then index reusable findings as skills.'):'';
 tabs.forEach(b=>b.hidden=!routes[key].includes(b.dataset.route)||key==='product');q('#tabs8').hidden=key!=='ai';
 const topic=key==='product'?'douyin':tabs.some(b=>!b.hidden&&b.dataset.route===id)?id:key==='ai'?'method':'plugin';window.openBench(topic,false);placeLab(key,id);
 if(key==='product'){const chart=switches.some(b=>b.getAttribute('aria-controls')===id)?id:'authorStats';for(const b of switches){const name=b.getAttribute('aria-controls');b.setAttribute('aria-pressed',name===chart);q('#'+name).hidden=name!==chart}}
 }
 if(key==='overview')dispatchEvent(new Event('resize'));
 const anchor=routes.engineering.includes(id)?q(`[data-lab=${id}]`).closest('article'):['jobs','edu','patents','projects','prs','stack'].includes(id)?document.getElementById(id):null;
 requestAnimationFrame(()=>{if(anchor)anchor.scrollIntoView({block:'start'});else scrollTo({top:0,behavior:'instant'})});
}
addEventListener('hashchange',render);render();
})();
(()=>{const en=document.documentElement.lang==='en';document.querySelector('[data-part=jobs]').insertAdjacentHTML('beforeend',`<div class="screen" id="quick9"><a href="#stack">${en?'Tech stack':'技术能力'} ↗</a><a href="#projects">${en?'Projects':'精选项目'} ↗</a><a href="#prs">${en?'Contributions':'开源贡献'} ↗</a><a href="mailto:1277813361@qq.com">1277813361@qq.com</a></div>`);document.querySelector('#authorStats').insertAdjacentHTML('beforeend',`<p id="review9">${en?'<b>What I learned</b> · One color challenge accounted for 90.5% of weekly views. My next question is whether players will move from one challenge to another.':'<b>产品复盘</b>　辨色作品贡献了同期约 90.5% 的播放量。下一步，我想验证用户完成一次挑战后，是否愿意继续尝试另一种玩法。'}</p>`)})();

