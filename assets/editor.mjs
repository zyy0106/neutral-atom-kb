import {REPOSITORY,BRANCH,ID,clone,validateCatalog,createRenderer,validateWorkspace,changedFiles} from './knowledge.mjs';
const $=id=>document.getElementById(id);
const render=createRenderer({MarkdownIt:window.markdownit,texmath:window.texmath,katex:window.katex});
const KEY='neutral-atom-kb:editor:v1';
let base,work,assets=[],selected='',groupID='',credential='',connected=false,busy=true,stale=false;
let saving,previewTimer,storageFailed=false,ready=false;
const tab=crypto.randomUUID();
const notice=(text,error=false)=>{ $('editor-notice').textContent=text; $('editor-notice').classList.toggle('error',error); };
const status=text=>{ $('save-status').textContent=text; };
const article=()=>work?.catalog.articles.find(a=>a.slug===selected);
function lock(){
  document.querySelectorAll('[data-edit]').forEach(e=>{e.disabled=busy||stale;});
  $('publish').disabled=busy||stale||!connected;
  $('load-remote').disabled=busy||!connected||stale;
  $('connect').disabled=busy||stale; $('disconnect').disabled=busy||!connected;
}
function persist(){
  if(stale||!base||!work||!ready)return;
  clearTimeout(saving);
  try {
    localStorage.setItem(KEY,JSON.stringify({schema:1,tab,savedAt:new Date().toISOString(),base,work,assets,selected,groupID}));
    storageFailed=false;status('草稿已保存在本浏览器');
  }catch {storageFailed=true;status('浏览器存储不可用，请导出备份');notice('当前编辑仍在本页；请先导出备份，再关闭或刷新。',true);}
}
function changed(){status('正在保存草稿…');clearTimeout(saving);saving=setTimeout(persist,250);clearTimeout(previewTimer);previewTimer=setTimeout(preview,180);$('validation-panel').hidden=true;}
function options(select,items,value){select.replaceChildren(...items.map(({value,text})=>{const o=document.createElement('option');o.value=value;o.textContent=text;return o;}));select.value=value;}
function navigation(){
  const select=$('article-select');select.replaceChildren();
  for(const g of work.catalog.groups){const group=document.createElement('optgroup');group.label=g.name;for(const a of work.catalog.articles.filter(a=>a.group===g.id)){const opt=document.createElement('option');opt.value=a.slug;opt.textContent=a.title;group.append(opt);}select.append(group);}
  select.value=selected;
  const groups=work.catalog.groups.map(g=>({value:g.id,text:g.name}));
  options($('article-group'),groups,article()?.group??'');options($('group-select'),groups,groupID);
}
function showGroup(){const g=work.catalog.groups.find(g=>g.id===groupID);$('group-name').value=g?.name??'';$('group-summary').value=g?.summary??'';}
function show(){
  if(!work.catalog.articles.some(a=>a.slug===selected))selected=work.catalog.articles[0]?.slug??'';
  if(!work.catalog.groups.some(g=>g.id===groupID))groupID=work.catalog.groups[0]?.id??'';
  navigation();showGroup();const a=article();
  $('article-title').value=a?.title??'';$('article-description').value=a?.description??'';$('article-tags').value=a?.tags.join('，')??'';$('markdown-source').value=a?work.documents[selected]:'';
  $('article-path').textContent=a?`链接：${a.slug}.html · 源文件：content/${a.slug}.md`:'还没有文章，点击“新建文章”开始。';
  for(const el of document.querySelectorAll('.editor-main [data-edit]'))el.disabled=!a||busy||stale;
  options($('image-select'),assets.map(p=>({value:p,text:p.replace('figures/','')})),assets[0]);
  preview();
}
function preview(){
  const a=article();$('preview-title').textContent=a?.title??'新建一篇文章';
  const result=render(a?work.documents[selected]:'');
  $('markdown-preview').innerHTML=result.html;
  $('preview-toc').replaceChildren(...result.toc.map(t=>{const link=document.createElement('a');link.href=`#${t.id}`;link.innerHTML=t.label;link.style.paddingLeft=`${(t.depth-2)*14}px`;return link;}));
  for(const a of $('markdown-preview').querySelectorAll('a'))if(!a.getAttribute('href').startsWith('#')){a.target='_blank';a.rel='noopener noreferrer';}
  $('preview-status').textContent=result.errors.length?'公式 / 格式需调整':'已同步';
  if(result.errors.length)validation(result.errors);else $('validation-panel').hidden=true;
}
function validation(errors){$('validation-panel').hidden=!errors.length;$('validation-errors').replaceChildren(...errors.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));}
function insert(text){const input=$('markdown-source');if(!article())return;input.setRangeText(text,input.selectionStart,input.selectionEnd,'end');input.dispatchEvent(new Event('input'));input.focus();}
function download(name,content,type){const url=URL.createObjectURL(new Blob([content],{type}));const link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function backup(){if(!ready){const raw=localStorage.getItem(KEY);if(raw)download('neutral-atom-kb-recovery.json',raw,'application/json');return;}persist();download(`neutral-atom-kb-${new Date().toISOString().slice(0,10)}.json`,JSON.stringify({schema:1,base,work,assets},null,2),'application/json');}
function isDirty(){return changedFiles(base,work).length>0;}
function validSnapshot(s){return s&&/^[a-f0-9]{40}$/.test(s.revision)&&!validateCatalog(s.catalog).length&&s.documents&&typeof s.documents==='object'&&s.catalog.articles.every(a=>Object.hasOwn(s.documents,a.slug)&&typeof s.documents[a.slug]==='string');}
function move(items,id,key,direction,group){const i=items.findIndex(x=>x[key]===id);const indices=items.map((x,i)=>!group||x.group===group?i:-1).filter(i=>i>=0);const j=indices[indices.indexOf(i)+direction];if(j===undefined)return;[items[i],items[j]]=[items[j],items[i]];show();changed();}
function renumber(){work.catalog.groups.forEach((g,i)=>{g.number=String(i+1).padStart(2,'0');});}
function disconnect(){credential='';connected=false;$('github-token').value='';$('connection-status').textContent='尚未连接：可以编辑和导出本地草稿。';lock();}
async function api(path,method='GET',data){
  if(!credential)throw Error('请先连接 GitHub；本地草稿已经保留。');
  let response;
  try {response=await fetch(`https://api.github.com/repos/${REPOSITORY}${path}`,{method,headers:{'Accept':'application/vnd.github+json','Authorization':`Bearer ${credential}`,'X-GitHub-Api-Version':'2022-11-28',...(data?{'Content-Type':'application/json'}:{})},...(data?{body:JSON.stringify(data)}:{})});}catch{throw Error('无法连接 GitHub；草稿仍保留在本地，请检查网络后重试。');}
  if(!response.ok){if(response.status===401)disconnect();throw Error(`GitHub 返回 ${response.status}。请检查令牌有效期、限仓库 Contents 写权限和分支保护；本地草稿保持不变。`);}
  return response.json();
}
function decodeBlob(blob){if(blob.encoding!=='base64')throw Error('GitHub 正文编码无法识别。');return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(blob.content.replace(/\s/g,'')),c=>c.charCodeAt(0)));}
async function latestRef(){return (await api(`/git/ref/heads/${BRANCH}`)).object.sha;}
async function loadRemote(){
  if(isDirty()&&!confirm('载入最新版会替换本页草稿。请先导出完整备份，以便把自己的改动合并回来。继续载入？'))return;
  const revision=await latestRef();const tree=await api(`/git/trees/${revision}?recursive=1`);
  if(tree.truncated)throw Error('仓库文件清单过长，未载入；本地草稿保持不变。');
  const files=new Map(tree.tree.filter(x=>x.type==='blob').map(x=>[x.path,x.sha]));
  if(!files.has('catalog.json'))throw Error('远端缺少 catalog.json。');
  const catalog=JSON.parse(decodeBlob(await api(`/git/blobs/${files.get('catalog.json')}`)));
  const errors=validateCatalog(catalog);if(errors.length)throw Error(errors.join('；'));
  const documents={};const queue=[...catalog.articles];
  await Promise.all(Array.from({length:4},async()=>{for(let a; (a=queue.shift());){const sha=files.get(`content/${a.slug}.md`);if(!sha)throw Error(`${a.slug} 缺少远端正文。`);documents[a.slug]=decodeBlob(await api(`/git/blobs/${sha}`));}}));
  base={revision,catalog,documents};work=clone(base);assets=[...files.keys()].filter(p=>/^assets\/figures\/[a-z0-9-]+\.png$/.test(p)).map(p=>p.slice(7));
  show();persist();notice('已载入 GitHub 最新正文与目录；可以继续编辑。');
}
async function publish(){
  const errors=validateWorkspace(work,render,assets);if(errors.length){validation(errors);$('validation-panel').scrollIntoView({behavior:'smooth'});return;}
  const files=changedFiles(base,work);if(!files.length){notice('正文和目录与载入版本一致，不需要发布。');return;}
  if(!connected)throw Error('请先展开“连接 GitHub”，验证发布权限。');
  if(!confirm(`将向公开仓库 ${REPOSITORY} 提交以下 ${files.length} 个文件：\n\n${files.map(f=>`${f.content===null?'删除':'新增 / 修改'}  ${f.path}`).join('\n')}\n\n提交后的正文会公开。确认发布？`))return;
  persist();notice('正在检查远端版本并提交修改，请保持此页打开…');const revision=await latestRef();
  if(revision!==base.revision)throw Error('GitHub 已有更新。请先导出本地备份，再载入最新版并合并你的修改；本次没有覆盖远端。');
  const commit=await api(`/git/commits/${revision}`);const entries=[];
  for(const f of files){if(f.content===null){entries.push({path:f.path,mode:'100644',type:'blob',sha:null});continue;}const blob=await api('/git/blobs','POST',{content:f.content,encoding:'utf-8'});entries.push({path:f.path,mode:'100644',type:'blob',sha:blob.sha});}
  const tree=await api('/git/trees','POST',{base_tree:commit.tree.sha,tree:entries});
  const next=await api('/git/commits','POST',{message:`Edit knowledge base from web (${files.length} files)`,tree:tree.sha,parents:[revision]});
  // force:false rejects a competing commit between our initial check and this write.
  await api(`/git/refs/heads/${BRANCH}`,'PATCH',{sha:next.sha,force:false});
  base=clone(work);base.revision=next.sha;work.revision=next.sha;persist();
  notice(`已提交 ${next.sha.slice(0,7)}，GitHub Actions 正在构建与检查。页面上线通常还需等待一会儿；可在“查看发布进度”确认结果。`);
}
async function run(fn){if(busy||stale)return;busy=true;lock();try{await fn();}catch(e){notice(e.message,true);}finally{busy=false;lock();if(!article())for(const el of document.querySelectorAll('.editor-main [data-edit]'))el.disabled=true;}}

$('markdown-source').addEventListener('input',()=>{if(!article())return;work.documents[selected]=$('markdown-source').value;changed();});
$('article-title').addEventListener('input',()=>{if(!article())return;article().title=$('article-title').value;navigation();changed();});
$('article-description').addEventListener('input',()=>{if(!article())return;article().description=$('article-description').value;changed();});
$('article-tags').addEventListener('input',()=>{if(!article())return;article().tags=$('article-tags').value.split(/[,，]/).map(x=>x.trim()).filter(Boolean);changed();});
$('article-group').addEventListener('change',()=>{if(!article())return;article().group=$('article-group').value;navigation();changed();});
$('article-select').addEventListener('change',()=>{selected=$('article-select').value;show();changed();});
$('group-select').addEventListener('change',()=>{groupID=$('group-select').value;showGroup();persist();});
$('group-name').addEventListener('input',()=>{work.catalog.groups.find(g=>g.id===groupID).name=$('group-name').value;navigation();changed();});
$('group-summary').addEventListener('input',()=>{work.catalog.groups.find(g=>g.id===groupID).summary=$('group-summary').value;changed();});
$('new-article').onclick=()=>{const slug=prompt('新文章链接名（小写英文、数字和连字符），例如 atom-cooling：');if(slug===null)return;if(!ID.test(slug)||['index','editor','404','main','section'].includes(slug)||work.catalog.articles.some(a=>a.slug===slug)){notice('请填写唯一的小写英文链接名；示例：atom-cooling。',true);return;}work.catalog.articles.push({slug,group:groupID||work.catalog.groups[0].id,title:'未命名文章',description:'',tags:[]});work.documents[slug]='从这里写下要解决的问题。\n\n## 原理与动机\n\n为什么需要这一步？\n';selected=slug;show();changed();$('article-title').focus();};
$('delete-article').onclick=()=>{const a=article();if(!a||!confirm(`从目录和正文中删除“${a.title}”？发布前仍可放弃草稿或从备份恢复。`))return;work.catalog.articles=work.catalog.articles.filter(x=>x.slug!==selected);delete work.documents[selected];show();changed();};
$('article-up').onclick=()=>move(work.catalog.articles,selected,'slug',-1,article()?.group);
$('article-down').onclick=()=>move(work.catalog.articles,selected,'slug',1,article()?.group);
$('new-group').onclick=()=>{const id=prompt('新板块 ID（小写英文、数字和连字符），例如 optics：');if(id===null)return;if(!ID.test(id)||['index','editor','404','main','section'].includes(id)||work.catalog.groups.some(g=>g.id===id)){notice('请填写唯一的小写英文板块 ID。',true);return;}work.catalog.groups.push({id,name:'新板块',summary:'',number:''});groupID=id;renumber();show();changed();};
$('delete-group').onclick=()=>{if(work.catalog.groups.length===1){notice('至少保留一个板块。',true);return;}if(work.catalog.articles.some(a=>a.group===groupID)){notice('请先把该板块的文章移到其他板块，再删除空板块。',true);return;}if(!confirm('删除这个空板块？'))return;work.catalog.groups=work.catalog.groups.filter(g=>g.id!==groupID);renumber();show();changed();};
$('group-up').onclick=()=>{move(work.catalog.groups,groupID,'id',-1);renumber();changed();};
$('group-down').onclick=()=>{move(work.catalog.groups,groupID,'id',1);renumber();changed();};
$('insert-image').onclick=()=>{if($('image-select').value)insert(`\n![图示说明](${$('image-select').value})\n`);};
for(const button of document.querySelectorAll('[data-snippet]'))button.onclick=()=>insert({heading:'\n## 新小节\n\n',formula:'\n$$\nE=\\hbar\\omega\n$$\n',link:'[链接文字](index.html)'}[button.dataset.snippet]);
$('download-markdown').onclick=()=>{if(article())download(`${selected}.md`,work.documents[selected],'text/markdown;charset=utf-8');};
$('export-draft').onclick=backup;
$('import-draft').onchange=async event=>{const file=event.target.files[0];event.target.value='';if(!file)return;await run(async()=>{if(file.size>8_000_000)throw Error('备份过大，请使用本编辑器导出的 JSON 文件。');const next=JSON.parse(await file.text());if(next.schema!==1||!validSnapshot(next.base)||!validSnapshot(next.work)||!Array.isArray(next.assets)||next.assets.some(p=>typeof p!=='string'||!/^figures\/[a-z0-9-]+\.png$/.test(p)))throw Error('备份格式不正确，当前草稿保持不变。');if(isDirty()&&!confirm('导入将替换本页的草稿。确认已经导出当前备份？'))return;base=next.base;work=next.work;assets=next.assets;show();persist();notice('已导入备份。发布时会再次核对 GitHub 是否有更新。');});};
$('reset-draft').onclick=()=>{if(!confirm('放弃本地改动，恢复为上次载入 / 成功提交的版本？'))return;work=clone(base);show();persist();notice('已回到载入版本。');};
$('connect').onclick=()=>run(async()=>{connected=false;credential=$('github-token').value.trim();$('github-token').value='';const repo=await api('');if(repo.full_name!==REPOSITORY||!repo.permissions?.push){disconnect();throw Error('当前令牌不具备此仓库的写权限，请使用限仓库 Contents 读写令牌。');}connected=true;$('connection-status').textContent=`已连接 ${REPOSITORY}；凭据仅保留在本页内存。`;const ref=await latestRef();notice(ref===base.revision?'连接成功；可以发布本地改动。':'连接成功，但 GitHub 已有更新。请先导出备份，再载入最新版合并修改。',ref!==base.revision);});
$('disconnect').onclick=disconnect;$('load-remote').onclick=()=>run(loadRemote);$('publish').onclick=()=>run(publish);
window.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='s'){e.preventDefault();if(ready&&!stale)persist();}});
window.addEventListener('storage',e=>{if(e.key!==KEY||!base||!e.newValue)return;try{if(JSON.parse(e.newValue).tab===tab)return;}catch{return;}clearTimeout(saving);stale=true;notice('另一个标签页保存了新的草稿。请先导出本页备份，再刷新载入新草稿；本页暂停写入以免互相覆盖。',true);lock();});
window.addEventListener('beforeunload',e=>{if(busy||storageFailed){e.preventDefault();e.returnValue='';}else if(!stale&&base)persist();});
window.addEventListener('pagehide',()=>{credential='';connected=false;$('github-token').value='';});
try {
  lock();
  const response=await fetch('editor-data.json',{cache:'no-store'});if(!response.ok)throw Error('未能读取正文源文件，请稍后刷新。');const initial=await response.json();
  base={revision:initial.revision,catalog:initial.catalog,documents:initial.documents};work=clone(base);assets=initial.assets;
  let saved;try{saved=JSON.parse(localStorage.getItem(KEY)||'null');}catch{notice('本地备份无法读取，已载入线上版本。',true);}
  if(saved){if(saved.schema===1&&validSnapshot(saved.base)&&validSnapshot(saved.work)&&Array.isArray(saved.assets)){base=saved.base;work=saved.work;assets=saved.assets;selected=saved.selected;groupID=saved.groupID;notice(initial.revision===base.revision?'已恢复本浏览器的草稿。':'已恢复本地草稿；线上版本有变化，发布前请先导出备份并载入最新版。',initial.revision!==base.revision);}else throw Error('已有草稿格式无法读取。请先保留浏览器存储或导出备份，避免覆盖旧草稿。');}
  const requested=new URLSearchParams(location.search).get('article');if(requested&&work.catalog.articles.some(a=>a.slug===requested))selected=requested;
  ready=true;busy=false;lock();show();status('就绪 · 修改后自动保存草稿');
}catch(e){notice(e.message,true);busy=true;lock();}
