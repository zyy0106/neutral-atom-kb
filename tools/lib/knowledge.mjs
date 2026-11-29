// Shared by the static build and browser editor. No filesystem or network access here.
export const REPOSITORY = 'zyy0106/neutral-atom-kb';
export const BRANCH = 'main';
export const ID = /^[a-z][a-z0-9-]*$/;
const reserved = new Set(['index','editor','404','main','section']);
export const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
export const clone = value => JSON.parse(JSON.stringify(value));

export function validateCatalog(catalog) {
  const errors=[];
  if (!catalog || !Array.isArray(catalog.groups) || !Array.isArray(catalog.articles)) return ['目录须包含 groups 和 articles 数组。'];
  if (!catalog.groups.length) errors.push('至少保留一个板块。');
  const groups=new Set(), slugs=new Set();
  for (const g of catalog.groups) {
    if (!g || typeof g.id!=='string' || !ID.test(g.id) || reserved.has(g.id) || groups.has(g.id)) errors.push('板块 ID 必须唯一，使用小写英文、数字和连字符，且不能是保留名称。');
    if (g) groups.add(g.id);
    if (!g || typeof g.name!=='string' || !g.name.trim() || typeof g.summary!=='string') errors.push('板块须填写名称，简介须是文本。');
  }
  for (const a of catalog.articles) {
    if (!a || typeof a.slug!=='string' || !ID.test(a.slug) || reserved.has(a.slug) || slugs.has(a.slug)) errors.push('文章链接名必须唯一，使用小写英文、数字和连字符，且不能是保留名称。');
    if (a) slugs.add(a.slug);
    if (!a || !groups.has(a.group)) errors.push(`文章 ${a?.slug??''} 的所属板块不存在。`);
    if (!a || typeof a.title!=='string' || !a.title.trim() || typeof a.description!=='string' || !Array.isArray(a.tags) || a.tags.some(t=>typeof t!=='string')) errors.push(`文章 ${a?.slug??''} 的标题、摘要或标签格式不完整。`);
  }
  return [...new Set(errors)];
}

export function createRenderer({MarkdownIt, texmath, katex}) {
  const md = new MarkdownIt({html:false});
  md.use(texmath,{delimiters:'dollars',engine:katex});
  let errors=[],formulas=[];
  const renderMath=(tex,displayMode)=>{
    formulas.push(tex);
    try {return katex.renderToString(tex,{displayMode,strict:'error',throwOnError:true,trust:false,output:'htmlAndMathml'});}
    catch(e){errors.push(e.message);return `<span class="math-error">公式待修正：${escapeHTML(tex)}</span>`;}
  };
  const inlineMath=new Set(texmath.rules.dollars.inline.map(r=>r.name));
  for (const rule of texmath.rules.dollars.inline) md.renderer.rules[rule.name]=(ts,i)=>renderMath(ts[i].content,Boolean(rule.displayMode));
  for (const rule of texmath.rules.dollars.block) md.renderer.rules[rule.name]=(ts,i)=>renderMath(ts[i].content,true);
  const renderImage=md.renderer.rules.image;
  md.renderer.rules.image=(ts,i,opts,env,self)=>{
    const src=ts[i].attrGet('src');
    if(!/^figures\/[a-z0-9-]+\.png$/.test(src??'')) return '<span class="math-error">图片需使用本站 figures/ 下的 PNG。</span>';
    return `<a class="figure-link" href="${escapeHTML(src)}" aria-label="查看原尺寸图片：${escapeHTML(ts[i].content)}">${renderImage(ts,i,opts,env,self)}</a>`;
  };
  return source=>{
    errors=[];formulas=[];
    const toc=[],images=[],links=[];
    const tokens=md.parse(source,{});
    for(const [i,t] of tokens.entries()) {
      if(t.type==='heading_open'&&t.tag==='h1') errors.push('页面主标题请在“文章标题”字段修改；正文分节用 ##、### 或 ####。');
      if(t.type==='heading_open'&&/^h[2-4]$/.test(t.tag)) {
        const label=(tokens[i+1].children??[]).map(c=>inlineMath.has(c.type)?renderMath(c.content,false):escapeHTML(['softbreak','hardbreak'].includes(c.type)?' ':c.content)).join('');
        const id=`section-${toc.length+1}`; t.attrSet('id',id); toc.push({label,id,depth:Number(t.tag.slice(1))});
      }
      for(const c of t.children??[]) {
        if(c.type==='image') {const src=c.attrGet('src');images.push(src);c.attrSet('decoding','async');if(!/^figures\/[a-z0-9-]+\.png$/.test(src??'')) errors.push('图片需使用本站 figures/ 下的 PNG。');if(!c.content.trim()) errors.push('请为图片填写说明文字。');}
        if(c.type==='link_open') links.push(c.attrGet('href'));
      }
    }
    const html=md.renderer.render(tokens,md.options,{});
    return {html,toc,images,links,formulas,errors:[...new Set(errors)]};
  };
}

export function validateWorkspace(workspace,render,assets=[]) {
  const errors=validateCatalog(workspace?.catalog);
  if(errors.length)return errors;
  if(!workspace.documents||typeof workspace.documents!=='object'||Array.isArray(workspace.documents))return ['正文必须是以文章链接名为键的对象。'];
  const pages=new Set(['index','editor',...workspace.catalog.articles.map(a=>a.slug)]);
  const groups=new Set(workspace.catalog.groups.map(g=>g.id));
  const available=new Set(assets);
  const rendered=new Map();
  for(const a of workspace.catalog.articles) {
    if(typeof workspace.documents[a.slug]!=='string'){errors.push(`${a.title}：缺少 Markdown 正文。`);continue;}
    if(workspace.documents[a.slug].length>1_000_000){errors.push(`${a.title}：正文过长，请拆分文章。`);continue;}
    const result=render(workspace.documents[a.slug]);rendered.set(a.slug,result);
    for(const msg of result.errors)errors.push(`${a.title}：${msg}`);
    for(const img of result.images)if(!available.has(img))errors.push(`${a.title}：图片 ${img} 不在现有 PNG 图片库中。`);
  }
  for(const [slug,result] of rendered)for(const link of result.links) {
    // The editor only accepts the same local page links used by the static site.
    if(/^(?:https?:|mailto:)/i.test(link))continue;
    const match=link.match(/^(?:([a-z][a-z0-9-]*)\.html)?(?:#([^?]+))?$/);
    const target=match?.[1]??slug,hash=match?.[2];
    if(!match||!pages.has(target)){errors.push(`${slug}：站内链接 ${link} 的目标不存在；删除文章时请同步修改引用。`);continue;}
    if(hash && !(hash==='main'||(target==='index'?groups.has(hash):rendered.get(target)?.toc.some(t=>t.id===hash))))errors.push(`${slug}：目录锚点 ${link} 不存在。`);
  }
  return [...new Set(errors)];
}

export function changedFiles(base,work) {
  const files=[];
  if(JSON.stringify(base.catalog)!==JSON.stringify(work.catalog))files.push({path:'catalog.json',content:JSON.stringify(work.catalog,null,2)+'\n'});
  const old=new Set(base.catalog.articles.map(a=>a.slug)), current=new Set(work.catalog.articles.map(a=>a.slug));
  for(const slug of current)if(!old.has(slug)||base.documents[slug]!==work.documents[slug])files.push({path:`content/${slug}.md`,content:work.documents[slug]});
  for(const slug of old)if(!current.has(slug))files.push({path:`content/${slug}.md`,content:null});
  return files;
}
