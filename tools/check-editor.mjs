import assert from 'node:assert/strict';
import {once} from 'node:events';
import {mkdir,readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import MarkdownIt from 'markdown-it';import texmath from 'markdown-it-texmath';import katex from 'katex';
import {makeServer} from './serve.mjs';
import {createRenderer,validateWorkspace,validateCatalog,changedFiles,clone} from './lib/knowledge.mjs';

const render=createRenderer({MarkdownIt,texmath,katex});
const initial=JSON.parse(await readFile(new URL('../dist/editor-data.json',import.meta.url),'utf8'));
assert.equal(validateWorkspace(initial,render,initial.assets).length,0);
assert.ok(validateCatalog({groups:[{name:'缺少 ID',summary:''}],articles:[]}).length>0);
assert.ok(!JSON.stringify(initial).includes('private/archive'));
assert.deepEqual(validateCatalog({groups:[],articles:[]}),['至少保留一个板块。']);
const simple={revision:'a'.repeat(40),catalog:{groups:[{id:'physics',name:'基础物理',summary:'先理解原理。',number:'01'},{id:'hardware',name:'实验硬件',summary:'再动手。',number:'02'}],articles:[{slug:'alpha',group:'physics',title:'示例甲',description:'示例',tags:[]},{slug:'beta',group:'physics',title:'示例乙',description:'示例',tags:[]}]},documents:{alpha:'先说明动机。\n\n## 原理\n\n$E=mc^2$\n',beta:'## 一个纯文本小节\n\n不需要公式也可以保存。\n'}};
assert.deepEqual(validateWorkspace(simple,render),[]);
const linked=clone(simple);linked.documents.alpha+='\n[链接](beta.html)\n';linked.catalog.articles.pop();delete linked.documents.beta;assert.ok(validateWorkspace(linked,render).some(s=>s.includes('目标不存在')));
const invalid=clone(simple);invalid.documents.alpha+='\n$\\notARealCommand$\n';assert.ok(validateWorkspace(invalid,render).some(s=>s.includes('Undefined control sequence')));
const badPath=clone(simple);badPath.catalog.articles[0].slug='../secret';assert.ok(validateWorkspace(badPath,render).length>0);
const target=clone(simple);target.catalog.articles.pop();delete target.documents.beta;
assert.ok(changedFiles(simple,target).some(f=>f.path==='content/beta.md'&&f.content===null));
assert.ok(!render('<img src=x onerror="alert(1)">').html.includes('<img'));
assert.ok(!render('![外链](https://example.com/track.png)').html.includes('https://example.com/track.png'));
assert.deepEqual(render('## 主小节\n\n### 子小节 $X$\n').toc.map(t=>t.depth),[2,3]);

const server=process.env.KB_TEST_URL?null:makeServer().listen(0,'127.0.0.1');if(server)await once(server,'listening');
const base=process.env.KB_TEST_URL??`http://127.0.0.1:${server.address().port}/neutral-atom-kb/`;
const browser=await chromium.launch({executablePath:process.env.KB_CHROMIUM||undefined});
const allErrors=[];
const KEY='neutral-atom-kb:editor:v1';
const sampleSlug=initial.catalog.articles.find(a=>a.slug==='state-readout')?.slug??initial.catalog.articles[0]?.slug;
await mkdir('.qa',{recursive:true});
async function pageAt(context,url='editor.html'){
 const page=await context.newPage();page.on('pageerror',e=>allErrors.push(e.message));
 await page.goto(new URL(url,base).href,{waitUntil:'networkidle'});
 await page.waitForFunction(()=>document.getElementById('save-status').textContent.includes('就绪'));
 return page;
}
async function saved(page){await page.waitForFunction(()=>document.getElementById('save-status').textContent==='草稿已保存在本浏览器');}
async function prompt(page,button,value){page.once('dialog',d=>d.accept(value));await page.locator(button).click();}
async function assertNoSecret(page,secret){const storage=await page.evaluate(()=>JSON.stringify({local:{...localStorage},session:{...sessionStorage}}));assert.ok(!storage.includes(secret),'Credential persisted to browser storage');}
try {
 for(const viewport of [{width:1440,height:1000},{width:390,height:844}]){
  const context=await browser.newContext({viewport});
  const qaGroup='editor-qa-group-'+crypto.randomUUID(),qaArticle='editor-qa-note-'+crypto.randomUUID();
  // Read-only live smoke; all edits below stay in this isolated browser's local draft.
  let apiRequests=0;await context.route('https://api.github.com/**',route=>{apiRequests++;return route.abort();});
  const page=await pageAt(context,'editor.html'+(sampleSlug?'?article='+sampleSlug:''));
  if(sampleSlug)assert.equal(await page.locator('#article-select').inputValue(),sampleSlug);
  else await prompt(page,'#new-article','editor-test-draft');
  assert.ok(await page.locator('#publish').isDisabled());
  const body='前文已经定义输入；为了看清输出，先写一个能读出的量。\n\n## 可编辑的小节 $X$\n\n既然相位已经确定，就用 $E=\\hbar\\omega$ 作示例。\n\n### 下一步\n\n这一步说明怎样读出。\n';
  await page.locator('#markdown-source').fill(body);await page.locator('#article-title').fill('网页编辑测试');await saved(page);
  await page.waitForFunction(()=>document.querySelectorAll('#preview-toc a').length===2);
  assert.equal(await page.locator('#preview-title').textContent(),'网页编辑测试');assert.ok(await page.locator('#markdown-preview .katex').count()>0);
  await page.screenshot({path:`.qa/editor-${viewport.width}.png`,fullPage:false});
  const preview=page.locator('.preview-panel');await preview.scrollIntoViewIfNeeded();await page.screenshot({path:`.qa/editor-preview-${viewport.width}.png`});
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`Editor overflows at ${viewport.width}`);
  await page.reload({waitUntil:'networkidle'});await page.waitForFunction(()=>document.getElementById('save-status').textContent.includes('就绪'));assert.equal(await page.locator('#markdown-source').inputValue(),body);
  await page.locator('#group-manager summary').click();await page.locator('#group-select').selectOption(initial.catalog.groups[0].id);await page.locator('#group-name').fill('硬件与操控');await page.locator('#group-summary').fill('有了原理，再解释光路如何实现。');await saved(page);
  await prompt(page,'#new-group',qaGroup);await page.locator('#group-name').fill('新板块');await saved(page);
  await prompt(page,'#new-article',qaArticle);await page.locator('#article-title').fill('一篇新的 Markdown');await page.locator('#markdown-source').fill('## 自由新增与删除\n\n可以只有文本。\n');await page.locator('#article-group').selectOption(qaGroup);await saved(page);
  assert.equal(await page.locator('#article-select').inputValue(),qaArticle);
  const downloading=page.waitForEvent('download');await page.locator('#export-draft').click();const dl=await downloading;const backup=JSON.parse(await readFile(await dl.path(),'utf8'));assert.equal(backup.work.documents[qaArticle],'## 自由新增与删除\n\n可以只有文本。\n');
  assert.ok(!JSON.stringify(backup).includes('credential'));
  await prompt(page,'#delete-article');await saved(page);assert.equal(await page.locator(`#article-select option[value="${qaArticle}"]`).count(),0);
  await prompt(page,'#delete-group');await saved(page);assert.equal(await page.locator(`#group-select option[value="${qaGroup}"]`).count(),0);
  page.once('dialog',d=>d.accept());await page.locator('#import-draft').setInputFiles({name:'backup.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))});await page.waitForFunction(()=>document.getElementById('editor-notice').textContent.includes('已导入备份'));assert.equal(await page.locator(`#article-select option[value="${qaArticle}"]`).count(),1);
  await page.locator('#article-select').selectOption(qaArticle);await page.locator('#markdown-source').fill('## 错误公式\n\n$\\notARealCommand$\n');await page.waitForFunction(()=>!document.getElementById('validation-panel').hidden);assert.ok((await page.locator('#validation-errors').innerText()).includes('Undefined control sequence'));
  await page.locator('#markdown-source').fill('## 恢复\n\n纯文本。\n');await saved(page);
  assert.equal(apiRequests,0,'Unauthenticated editor attempted a GitHub request');
  await context.close();
 }
 // Mock API is contained in Playwright routes: no live repository write is possible.
 const context=await browser.newContext({viewport:{width:1440,height:1000}});
 const fixture={schema:1,...clone(simple),assets:[]};let remoteSHA=fixture.revision;let writes=[],reads=[];let expectedParent='a'.repeat(40);let denyWrite=false;let staleRef=false;
 await context.route('**/editor-data.json',route=>route.fulfill({json:fixture}));
 await context.route('https://api.github.com/**',async route=>{
  const req=route.request();const url=new URL(req.url());const path=url.pathname.replace('/repos/zyy0106/neutral-atom-kb','');const method=req.method();
  assert.equal(req.headers().authorization,'Bearer test-session-only');
  if(method!=='GET')writes.push({path,method,body:req.postDataJSON()});else reads.push(path);
  const json=data=>route.fulfill({status:200,json:data});
  if(!path)return json({full_name:'zyy0106/neutral-atom-kb',permissions:{push:true}});
  if(path==='/git/ref/heads/main')return json({object:{sha:remoteSHA}});
  if(path===`/git/commits/${expectedParent}`)return json({tree:{sha:'b'.repeat(40)}});
  if(path==='/git/blobs'&&method==='POST')return json({sha:'c'.repeat(40)});
  if(path==='/git/trees'&&method==='POST')return json({sha:'d'.repeat(40)});
  if(path==='/git/commits'&&method==='POST')return json({sha:'e'.repeat(40)});
  if(path==='/git/refs/heads/main'&&method==='PATCH'){
   if(denyWrite||staleRef)return route.fulfill({status:422,json:{message:'Not a fast forward'}});
   remoteSHA='e'.repeat(40);return json({object:{sha:remoteSHA}});
  }
  if(path.startsWith('/git/trees/')&&method==='GET')return json({truncated:false,tree:[{path:'catalog.json',type:'blob',sha:'catalog'},{path:'content/alpha.md',type:'blob',sha:'alpha'},{path:'content/beta.md',type:'blob',sha:'beta'}]});
  if(path.startsWith('/git/blobs/')&&method==='GET'){const name=path.split('/').at(-1);return json({encoding:'base64',content:Buffer.from(name==='catalog'?JSON.stringify(simple.catalog):simple.documents[name],'utf8').toString('base64')});}
  throw Error(`Unexpected mock endpoint ${method} ${path}`);
 });
 const page=await pageAt(context);
 await page.locator('#article-down').click();await saved(page);let order=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).work.catalog.articles.map(a=>a.slug),KEY);assert.deepEqual(order,['beta','alpha']);
 await page.locator('#article-up').click();await saved(page);
 await page.locator('#group-manager summary').click();await page.locator('#group-down').click();await saved(page);let groupOrder=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).work.catalog.groups.map(g=>g.id),KEY);assert.deepEqual(groupOrder,['hardware','physics']);await page.locator('#group-up').click();await saved(page);
 await page.locator('.publish-settings summary').click();await page.locator('#github-token').fill('test-session-only');await page.locator('#connect').click();await page.waitForFunction(()=>!document.getElementById('publish').disabled);assert.equal(await page.locator('#github-token').inputValue(),'');await assertNoSecret(page,'test-session-only');
 await page.locator('#article-title').fill('已修改标题');await page.locator('#markdown-source').fill('## 新标题 $X$\n\n$E=mc^2$\n');await saved(page);
 await page.locator('#article-select').selectOption('beta');await prompt(page,'#delete-article');await saved(page);
 await prompt(page,'#new-article','gamma');await page.locator('#article-title').fill('新增文章');await saved(page);
 // A new remote SHA must abort before creating any objects.
 remoteSHA='f'.repeat(40);await prompt(page,'#publish');await page.waitForFunction(()=>document.getElementById('editor-notice').textContent.includes('GitHub 已有更新'));assert.equal(writes.length,0);
 remoteSHA=expectedParent;await prompt(page,'#publish');await page.waitForFunction(()=>document.getElementById('editor-notice').textContent.includes('已提交'));
 const commit=writes.find(w=>w.path==='/git/commits');assert.deepEqual(commit.body.parents,[expectedParent]);assert.equal(writes.filter(w=>w.path==='/git/commits').length,1);
 const tree=writes.find(w=>w.path==='/git/trees').body;assert.equal(tree.base_tree,'b'.repeat(40));assert.deepEqual(tree.tree.map(x=>x.path).sort(),['catalog.json','content/alpha.md','content/beta.md','content/gamma.md'].sort());assert.equal(tree.tree.find(x=>x.path==='content/beta.md').sha,null);
 assert.deepEqual(writes.at(-1).body,{sha:'e'.repeat(40),force:false});
 await assertNoSecret(page,'test-session-only');const state=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),KEY);assert.equal(state.base.revision,'e'.repeat(40));assert.equal(changedFiles(state.base,state.work).length,0);
 // Reject a racing branch write without changing the local base revision.
 writes=[];expectedParent='e'.repeat(40);denyWrite=true;await page.locator('#article-title').fill('并发后的本地修改');await saved(page);await prompt(page,'#publish');await page.waitForFunction(()=>document.getElementById('editor-notice').textContent.includes('GitHub 返回 422'));const after=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),KEY);assert.equal(after.base.revision,'e'.repeat(40));assert.ok(changedFiles(after.base,after.work).length>0);
 // Remote reload obtains catalogue and content from the same immutable commit.
 denyWrite=false;remoteSHA='f'.repeat(40);await prompt(page,'#load-remote');await page.waitForFunction(()=>document.getElementById('editor-notice').textContent.includes('已载入 GitHub 最新'));assert.equal(await page.locator('#article-select option[value="gamma"]').count(),0);assert.ok(reads.some(p=>p===`/git/trees/${remoteSHA}`));
 await page.locator('#disconnect').click();assert.ok(await page.locator('#publish').isDisabled());await assertNoSecret(page,'test-session-only');
 await context.close();
 assert.deepEqual(allErrors,[],'Editor browser errors');
 console.log('Editor OK: desktop/mobile, Markdown + LaTeX + TOC, persistent drafts, article/group create/delete, backup roundtrip, session-only credentials, mocked atomic publish, deleted files and conflict rejection.');
}finally{await browser.close();server?.close();}
