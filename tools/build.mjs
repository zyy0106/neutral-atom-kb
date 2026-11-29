import {readFile, writeFile, copyFile, mkdir, cp, access, readdir, unlink} from 'node:fs/promises';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createRenderer, validateCatalog, validateWorkspace} from './lib/knowledge.mjs';
import MarkdownIt from 'markdown-it';
import texmath from 'markdown-it-texmath';
import katex from 'katex';

const root = fileURLToPath(new URL('../', import.meta.url));
const out = join(root, 'dist');
const catalog = JSON.parse(await readFile(join(root,'catalog.json'),'utf8'));
const { groups, articles } = catalog;
const name = '冷原子与量子计算知识库';
const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const catalogErrors=validateCatalog(catalog);
if(catalogErrors.length)throw Error(catalogErrors.join('\n'));
const render=createRenderer({MarkdownIt,texmath,katex});
const documents=Object.fromEntries(await Promise.all(articles.map(async a=>[a.slug,await readFile(join(root,'content',a.slug+'.md'),'utf8')])));
const assets=(await readdir(join(root,'assets','figures'))).filter(f=>/^[a-z0-9-]+\.png$/.test(f)).map(f=>'figures/'+f);
const workspace={catalog,documents};
const validation=validateWorkspace(workspace,render,assets);
if(validation.length)throw Error(validation.join('\n'));
const h = escape;
const renderTag = s => `<span class="tag">${h(s)}</span>`;
const sectionLinks = (active, home) => groups.map(g=>`<a href="${home?'':'index.html'}#${g.id}"${active===g.id?' class="active"':''}>${h(g.name)}</a>`).join('');
const page = ({title,description,active='',body,home=false})=>`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${h(description)}"><title>${h(title)}</title><link rel="stylesheet" href="katex/katex.min.css"><link rel="stylesheet" href="site.css"></head>
<body><a class="skip" href="#main">跳到正文</a><header class="top"><div class="bar"><a class="brand" href="index.html"><span aria-hidden="true">◉</span> 冷原子笔记</a><nav aria-label="知识板块">${sectionLinks(active,home)}<a class="editor-entry" href="editor.html">编辑知识库</a></nav></div></header>
${body}
<footer class="footer"><div><a href="index.html">${name}</a><span>冷原子实验 · 中性原子量子计算</span></div></footer></body></html>`;

await mkdir(out,{recursive:true});
const livePages=new Set(['index.html','editor.html','404.html',...articles.map(a=>a.slug+'.html')]);
for(const filename of await readdir(out))if(/^[a-z0-9-]+\.html$/.test(filename)&&!livePages.has(filename))await unlink(join(out,filename));
await mkdir(join(out,'katex'),{recursive:true});
await copyFile(join(root,'node_modules','katex','dist','katex.min.css'),join(out,'katex','katex.min.css'));
await cp(join(root,'node_modules','katex','dist','fonts'),join(out,'katex','fonts'),{recursive:true});
await copyFile(join(root,'assets','site.css'),join(out,'site.css'));
await writeFile(join(out,'.nojekyll'),'');
await mkdir(join(out,'vendor'),{recursive:true});
for(const [src,target] of [
 ['node_modules/markdown-it/dist/browser/markdown-it.umd.min.js','vendor/markdown-it.min.js'],
 ['node_modules/markdown-it/LICENSE','vendor/markdown-it-LICENSE.txt'],
 ['node_modules/markdown-it-texmath/texmath.js','vendor/texmath.js'],
 ['node_modules/markdown-it-texmath/license.txt','vendor/texmath-LICENSE.txt'],
 ['node_modules/katex/dist/katex.min.js','katex/katex.min.js'],
 ['node_modules/katex/LICENSE','vendor/katex-LICENSE.txt'],
 ['tools/lib/knowledge.mjs','knowledge.mjs'],['assets/editor.mjs','editor.mjs'],['assets/editor.css','editor.css']
])await copyFile(join(root,src),join(out,target));
let revision=process.env.GITHUB_SHA;
if(!revision)revision=execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim();
if(!/^[a-f0-9]{40}$/.test(revision))throw Error('Missing editor base revision');
await writeFile(join(out,'editor-data.json'),JSON.stringify({schema:1,revision,catalog,documents,assets}));

const usedImages=new Set(assets);
let mathTotal=0;
for (const a of articles) {
  const {html:articleText,toc,images,formulas,errors}=render(documents[a.slug]);
  if(errors.length)throw Error(errors.join('\n'));
  for(const src of images){await access(join(root,'assets',src));usedImages.add(src);}
  mathTotal+=formulas.length;
  const g=groups.find(g=>g.id===a.group);
  const related=articles.filter(b=>b.slug!==a.slug).map(b=>`<a href="${b.slug}.html">${h(b.title)}</a>`).join('');
  const body=`<main id="main" class="article-wrap"><div class="crumb"><a href="index.html">知识库</a><span aria-hidden="true">/</span><a href="index.html#${g.id}">${h(g.name)}</a></div><div class="article-grid"><article><a class="edit-article" href="editor.html?article=${a.slug}">编辑本页 ↗</a><h1>${h(a.title)}</h1><div class="tags">${a.tags.map(renderTag).join('')}</div><div class="prose">${articleText}</div><section class="related" aria-label="相关条目"><h2>继续阅读</h2>${related}</section></article><aside><nav aria-label="本页目录"><strong>本页目录</strong>${toc.map(x=>`<a class="toc-depth-${x.depth}" href="#${x.id}">${x.label}</a>`).join('')}</nav></aside></div></main>`;
  await writeFile(join(out,`${a.slug}.html`),page({title:`${a.title} · ${name}`,description:a.description,active:g.id,body}));
  console.log(`${a.slug}: ${formulas.length} LaTeX expressions`);
}

for (const src of usedImages) { await mkdir(dirname(join(out,src)),{recursive:true}); await copyFile(join(root,'assets',src),join(out,src)); }
const sections=groups.map(g=>`<section class="cluster" id="${g.id}"><div class="cluster-head"><span class="section-num">${g.number}</span><div><h2>${h(g.name)}</h2><p>${h(g.summary)}</p></div></div><div class="cards">${articles.filter(a=>a.group===g.id).map(a=>`<a class="card" href="${a.slug}.html"><h3>${h(a.title)}<span aria-hidden="true">↗</span></h3><p>${h(a.description)}</p><div class="tags">${a.tags.map(renderTag).join('')}</div></a>`).join('')}</div></section>`).join('');
const readingPaths=[
 ['想知道冷原子怎样从收集走到输运？先看',['mot-loading-kinetics','yb-mot-odt-loading','odt-lattice-handoff']],
 ['若关心怎么操控量子态，可以沿这条线读：',['bloch-phase-control','cz-gate','xzzx-cluster-stabilizer','cluster-measurement-compute']],
 ['已经有了读出图像，想知道怎样得出结论？从这里继续：',['state-readout','analysis']]
];
const readingHTML=readingPaths.map(([text,slugs])=>{const chosen=slugs.map(slug=>articles.find(a=>a.slug===slug)).filter(Boolean);return chosen.length?'<p>'+text+chosen.map(a=>'<a href="'+a.slug+'.html">'+h(a.title)+'</a>').join(' → ')+'。</p>':'';}).join('');
const home=`<main id="main"><section class="hero"><div class="hero-inner"><div><p class="kicker">NEUTRAL ATOMS / FIELD NOTES</p><h1>冷原子与<br>量子计算知识库</h1><p class="hero-text">一团原子怎样被留在光里，又怎样把看不见的量子态变成相机上的信号？从这个问题出发，可以顺着基础物理、实验硬件和数据分析三条线，找到每一步的理由与判据。</p><div class="hero-links">${sectionLinks('',true)}</div></div><img class="hero-img" src="figures/lattice-principle.png" alt="两束光形成的周期势阱随时间平移" width="1080" height="756"></div></section><div class="home-content">${sections}${readingHTML?`<section class="reading"><h2>建议从这里开始</h2>${readingHTML}</section>`:''}</div></main>`;
await writeFile(join(out,'index.html'),page({title:name,description:'冷原子实验与中性原子量子计算的中文图文知识库。',body:home,home:true}));
await writeFile(join(out,'404.html'),page({title:`页面未找到 · ${name}`,description:'页面未找到',body:'<main id="main" class="home-content"><h1>页面未找到</h1><p><a href="index.html">返回知识库首页</a></p></main>'}));
const editorBody=await readFile(join(root,'assets','editor-body.html'),'utf8');
const editorHTML=page({title:'在线编辑 · '+name,description:'编辑 Markdown、文章标题和知识库目录，预览 LaTeX 并发布到 GitHub。',body:editorBody}).replace('</head>','<link rel="stylesheet" href="editor.css"><meta name="referrer" content="no-referrer"></head>');
await writeFile(join(out,'editor.html'),editorHTML);
console.log(`Built ${articles.length} articles, ${mathTotal} LaTeX expressions and ${usedImages.size} PNG files.`);
