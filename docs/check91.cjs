// Run with Node.js, Playwright and Chrome: node docs/check91.cjs
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
(async()=>{const b=await chromium.launch({channel:'chrome'});try{
for(const lang of ['index','en']){
 const p=await b.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(7500);
 await p.goto(pathToFileURL(path.resolve(__dirname,'..',lang+'.html')).href+'#timeout');
 const q=x=>p.locator(x),values=()=>q('#states b').allTextContents(),act=async(...ids)=>{for(const i of ids)await q('#ops button').nth(i).click()},reset=()=>q('#reset8').click();
 console.log(lang,'load',errors);await act(0,0,2);let v=await values();assert.deepEqual(v.slice(2),['1','2']);assert.ok(v[1]);console.log('PASS unknown / 2 retries blocked / still unknown');
 await act(1,0);v=await values();assert.equal(v[2],'1');assert.match(v[1],/Paid|已支付/);console.log('PASS paid / no second request');
 await reset();await act(3,0,0);assert.deepEqual((await values()).slice(2),['2','1']);console.log('PASS failed / one new attempt');
 const go=async id=>{await p.evaluate(id=>location.hash=id,id);await p.waitForTimeout(160)};
 await go('plugin');for(const order of [[1,2],[2,1]]){await reset();await act(0,order[0]);assert.match((await values())[3],/Retained|仍保留/);await act(order[1]);assert.match((await values())[3],/Released|已释放/);assert.match(await q('#reason').innerText(),/^Released|^已释放/);console.log('PASS cancel / drain',order.join('-'))}
 await reset();await act(0,3,1,2);assert.match((await values())[3],/Failed|释放失败/);await reset();assert.match((await values())[3],/Retained|仍保留/);console.log('PASS disposal failure / reset');
 await go('engineering');assert.equal(await q('.node92').count(),13);assert.equal(await q('.wires92 g').count(),15);await q('.node92').nth(5).click();assert.match(await q('.read92').innerText(),/YARP/);await q('.zoom92').click();assert.ok(await q('.big92').isVisible());await p.keyboard.press('Escape');
 await q('.buttons91 button').nth(1).click();assert.match(await q('.control92').innerText(),/Nginx.*YARP.*OpenIddict/s);for(let i of [0,1,2,3]){await q('.sub92 button').nth(i).click();await q(i===1||i===2?'.warn92':'.reply92').waitFor()}
 await q('.buttons91 button').nth(2).click();await q('.sub92 button').nth(1).click();assert.match(await q('.pipe92').innerText(),/ID = B/);assert.equal(await q('.match92').count(),2);await q('.buttons91 button').nth(3).click();assert.match(await q('.pipe92').innerText(),/YARP/);await q('.sub92 button').first().click();assert.match(await q('.pipe92').innerText(),/Ocelot/);
 await q('.buttons91 button').nth(4).click();for(const [i,match] of [/Jenkins/,/v2/,/等保|MLPS/].entries()){await q('.sub92 button').nth(i).click();assert.match(await q('.scene92').innerText(),match)}console.log('PASS release / rollback / MLPS');
 await go('jobs');await q('details .bar button').last().click();assert.equal(await q('li.selected').count(),2);await q('details .bar button').first().click();await go('overview');assert.match(await q('.focus9 + p').innerText(),/等保|MLPS/);console.log('PASS profile / delivery and compliance');
 await go('ai');assert.ok(await q('#audit91').isVisible());assert.match(await q('#tools91').innerText(),/Qoder/);await go('research');const reports=new Set();for(const i of [0,1,0,1]){await q('#research input').nth(i).click();reports.add(await q('#record91').innerText())}assert.equal(reports.size,4);console.log('PASS 13-node map / zoom / 4 simulations / gateway / tenant switch / review evidence / 4 risk scenarios');assert.deepEqual(errors,[]);await p.close();
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
