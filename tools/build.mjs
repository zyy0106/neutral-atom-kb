import {readFile, writeFile, copyFile, mkdir, cp, access} from 'node:fs/promises';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import MarkdownIt from 'markdown-it';
import texmath from 'markdown-it-texmath';
import katex from 'katex';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, 'dist');
const catalog = JSON.parse(await readFile(join(root,'catalog.json'),'utf8'));
const { groups, articles } = catalog;
const name = '冷原子与量子计算知识库';
const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const checkID = id => { if (!/^[a-z][a-z0-9-]*$/.test(id)) throw new Error(`Invalid ID: ${id}`); };
const validGroups = new Set(groups.map(g => (checkID(g.id), g.id)));
if (validGroups.size !== groups.length || new Set(articles.map(a=>a.slug)).size !== articles.length) throw new Error('Duplicate catalog ID');
for (const a of articles) { checkID(a.slug); if (!validGroups.has(a.group)) throw new Error(`Invalid group: ${a.group}`); }
const h = escape;
const renderTag = s => `<span class="tag">${h(s)}</span>`;
const sectionLinks = (active, home) => groups.map(g=>`<a href="${home?'':'index.html'}#${g.id}"${active===g.id?' class="active"':''}>${h(g.name)}</a>`).join('');
const page = ({title,description,active='',body,home=false})=>`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${h(description)}"><title>${h(title)}</title><link rel="stylesheet" href="katex/katex.min.css"><link rel="stylesheet" href="site.css"></head>
<body><a class="skip" href="#main">跳到正文</a><header class="top"><div class="bar"><a class="brand" href="index.html"><span aria-hidden="true">◉</span> 冷原子笔记</a><nav aria-label="知识板块">${sectionLinks(active,home)}</nav></div></header>
${body}
<footer class="footer"><div><a href="index.html">${name}</a><span>冷原子实验 · 中性原子量子计算</span></div></footer></body></html>`;

await mkdir(out,{recursive:true});
await mkdir(join(out,'katex'),{recursive:true});
await copyFile(join(root,'node_modules','katex','dist','katex.min.css'),join(out,'katex','katex.min.css'));
await cp(join(root,'node_modules','katex','dist','fonts'),join(out,'katex','fonts'),{recursive:true});
await copyFile(join(root,'assets','site.css'),join(out,'site.css'));
await writeFile(join(out,'.nojekyll'),'');

const usedImages=new Set();
let mathTotal=0;
for (const a of articles) {
  const src = await readFile(join(root,'content',`${a.slug}.md`),'utf8');
  const formulas = [], errors = [], toc = [];
  const md = new MarkdownIt({html:false});
  md.use(texmath,{delimiters:'dollars'});
  const renderMath=(tex,displayMode)=>{
    try { const markup=katex.renderToString(tex,{displayMode,strict:'error',throwOnError:true,trust:false,output:'htmlAndMathml'}); formulas.push(tex); return markup; }
    catch (e) { errors.push(`${e.message} [${tex}]`); return ''; }
  };
  const inlineMath=new Set(texmath.rules.dollars.inline.map(rule=>rule.name));
  for (const rule of texmath.rules.dollars.inline) md.renderer.rules[rule.name]=(ts,i)=>renderMath(ts[i].content,Boolean(rule.displayMode));
  for (const rule of texmath.rules.dollars.block) md.renderer.rules[rule.name]=(ts,i)=>renderMath(ts[i].content,true);
  const renderImage=md.renderer.rules.image;
  md.renderer.rules.image=(ts,i,opts,env,self)=>{
    const image=renderImage(ts,i,opts,env,self);
    const src=ts[i].attrGet('src');
    return `<a class="figure-link" href="${h(src)}" aria-label="查看原尺寸图片：${h(ts[i].content)}">${image}</a>`;
  };
  const tokens = md.parse(src,{});
  if (tokens.some(t=>t.type==='heading_open' && t.tag==='h1')) throw new Error(`Duplicate H1: ${a.slug}`);
  for (const [i,t] of tokens.entries()) {
    if(t.type==='heading_open'&&t.tag==='h2') {
      // Flatten heading links/styles so the TOC contains no nested interactive anchors.
      const label=(tokens[i+1].children??[]).map(c=>inlineMath.has(c.type)
        ? renderMath(c.content,false)
        : h(c.type==='softbreak'||c.type==='hardbreak'?' ':c.content)).join('');
      const id=`section-${toc.length+1}`;
      t.attrSet('id',id); toc.push({label,id});
    }
    for(const child of t.children??[]) if (child.type==='image') {
      const src=child.attrGet('src');
      if(!/^figures\/[a-z0-9-]+\.png$/.test(src)) throw new Error(`Image must be a local PNG: ${src}`);
      await access(join(root,'assets',src)); usedImages.add(src);
      child.attrSet('decoding','async');
    }
  }
  const articleText=md.renderer.render(tokens,md.options,{});
  if (errors.length) throw new Error(`${a.slug}:\n${errors.join('\n')}`);
  if (!formulas.length) throw new Error(`No LaTeX rendered: ${a.slug}`);
  mathTotal+=formulas.length;
  const g=groups.find(g=>g.id===a.group);
  const related=articles.filter(b=>b.slug!==a.slug).map(b=>`<a href="${b.slug}.html">${h(b.title)}</a>`).join('');
  const body=`<main id="main" class="article-wrap"><div class="crumb"><a href="index.html">知识库</a><span aria-hidden="true">/</span><a href="index.html#${g.id}">${h(g.name)}</a></div><div class="article-grid"><article><h1>${h(a.title)}</h1><div class="tags">${a.tags.map(renderTag).join('')}</div><div class="prose">${articleText}</div><section class="related" aria-label="相关条目"><h2>继续阅读</h2>${related}</section></article><aside><nav aria-label="本页目录"><strong>本页目录</strong>${toc.map(x=>`<a href="#${x.id}">${x.label}</a>`).join('')}</nav></aside></div></main>`;
  await writeFile(join(out,`${a.slug}.html`),page({title:`${a.title} · ${name}`,description:a.description,active:g.id,body}));
  console.log(`${a.slug}: ${formulas.length} LaTeX expressions`);
}

for (const src of usedImages) { await mkdir(dirname(join(out,src)),{recursive:true}); await copyFile(join(root,'assets',src),join(out,src)); }
const sections=groups.map(g=>`<section class="cluster" id="${g.id}"><div class="cluster-head"><span class="section-num">${g.number}</span><div><h2>${h(g.name)}</h2><p>${h(g.summary)}</p></div></div><div class="cards">${articles.filter(a=>a.group===g.id).map(a=>`<a class="card" href="${a.slug}.html"><h3>${h(a.title)}<span aria-hidden="true">↗</span></h3><p>${h(a.description)}</p><div class="tags">${a.tags.map(renderTag).join('')}</div></a>`).join('')}</div></section>`).join('');
const home=`<main id="main"><section class="hero"><div class="hero-inner"><div><p class="kicker">NEUTRAL ATOMS / FIELD NOTES</p><h1>冷原子与<br>量子计算知识库</h1><p class="hero-text">一团原子怎样被留在光里，又怎样把看不见的量子态变成相机上的信号？从这个问题出发，可以顺着基础物理、实验硬件和数据分析三条线，找到每一步的理由与判据。</p><div class="hero-links">${sectionLinks('',true)}</div></div><img class="hero-img" src="figures/lattice-principle.png" alt="两束光形成的周期势阱随时间平移" width="1080" height="756"></div></section><div class="home-content">${sections}<section class="reading"><h2>建议从这里开始</h2><p>想知道冷原子怎样从收集走到输运？先看<a href="mot-loading-kinetics.html">磁光阱装载动力学</a> → <a href="yb-mot-odt-loading.html">转入偶极阱</a> → <a href="odt-lattice-handoff.html">接入移动光晶格</a>。</p><p>若关心怎么操控量子态，可以从<a href="bloch-phase-control.html">单比特相位控制</a> → <a href="cz-gate.html">CZ 门</a> → <a href="xzzx-cluster-stabilizer.html">簇态读出</a> → <a href="cluster-measurement-compute.html">测量计算</a>，沿着单比特到多比特的顺序读。</p><p>已经有了读出图像，想知道怎样判断丢原子？从<a href="state-readout.html">态选择性成像</a> → <a href="analysis.html">从像素和标签到统计量</a>，把信号一路追到统计分母。</p></section></div></main>`;
await writeFile(join(out,'index.html'),page({title:name,description:'冷原子实验与中性原子量子计算的中文图文知识库。',body:home,home:true}));
await writeFile(join(out,'404.html'),page({title:`页面未找到 · ${name}`,description:'页面未找到',body:'<main id="main" class="home-content"><h1>页面未找到</h1><p><a href="index.html">返回知识库首页</a></p></main>'}));
console.log(`Built ${articles.length} articles, ${mathTotal} LaTeX expressions and ${usedImages.size} PNG files.`);
