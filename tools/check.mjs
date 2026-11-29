import assert from 'node:assert/strict';
import {once} from 'node:events';
import {mkdir,readFile} from 'node:fs/promises';
import {chromium} from 'playwright';
import {makeServer} from './serve.mjs';

const external=process.env.KB_TEST_URL;
const server=external?null:makeServer().listen(0,'127.0.0.1');
if(server) await once(server,'listening');
const base=external??`http://127.0.0.1:${server.address().port}/neutral-atom-kb/`;
const {articles,groups}=JSON.parse(await readFile(new URL('../catalog.json',import.meta.url),'utf8'));
const pages=['index.html', ...articles.map(a=>`${a.slug}.html`)];
const issues=[];
let browser;
let total=0;
try {
  browser=await chromium.launch({executablePath:process.env.KB_CHROMIUM||undefined});
  if(process.env.KB_SCREENSHOTS) await mkdir('.qa',{recursive:true});
  for (const viewport of [{width:1400,height:920},{width:390,height:844}]) {
    const page=await browser.newPage({viewport,deviceScaleFactor:1});
    page.on('pageerror',e=>issues.push(e.message));
    page.on('requestfailed',req=>issues.push(`Failed asset: ${req.url()}`));
    page.on('response',r=>{if(r.status()>=400) issues.push(`HTTP ${r.status()}: ${r.url()}`);});
    for(const path of pages) {
      const url=new URL(path,base);
      const res=await page.goto(url.href,{waitUntil:'networkidle'});
      assert.equal(res.status(),200,url.href);
      await page.evaluate(()=>document.fonts.ready);
      const detail=await page.evaluate(()=>{
        const prose=document.querySelector('.prose')?.cloneNode(true);
        const nav=document.querySelector('.article-grid aside nav');
        const toc=nav?.cloneNode(true);
        for(const root of [prose,toc]) root?.querySelectorAll('.katex').forEach(n=>n.remove());
        const tocMathMismatch=[...(nav?.querySelectorAll('a[href^="#"]')??[])].some(a=>
          a.querySelectorAll('.katex').length!==document.getElementById(a.hash.slice(1))?.querySelectorAll('.katex').length);
        const load=[...document.images].filter(i=>!i.complete||i.naturalWidth<1||!i.alt).map(i=>i.src);
        return {errors:document.querySelectorAll('.katex-error').length,
          math:document.querySelectorAll('.prose .katex, .article-grid aside nav .katex').length,
          raw:[prose,toc].some(node=>node?.textContent.includes('$')), tocMathMismatch, load,
          wide:document.documentElement.scrollWidth>innerWidth+1,
          links:[...document.querySelectorAll('a[href]')].map(a=>a.href),
          ids:[...document.querySelectorAll('[id]')].map(e=>e.id),
          localFont:[...document.fonts].some(f=>f.family.startsWith('KaTeX')&&f.status==='loaded')};
      });
      assert.deepEqual(detail.load,[],`PNG loading: ${url}`);
      assert.ok(!detail.wide&&!detail.raw&&!detail.errors&&!detail.tocMathMismatch,`Layout or math error: ${url} @${viewport.width}`);
      if(detail.math>0) assert.ok(detail.localFont,`Rendered math/font missing: ${url}`);
      for(const href of detail.links){
        const target=new URL(href);
        if(!href.startsWith(base)) continue;
        if(/\/figures\/[a-z0-9-]+\.png$/.test(target.pathname)) {
          assert.ok(await page.locator('img').evaluateAll((images,src)=>images.some(i=>i.src===src),href),`Image target not rendered: ${href}`);
          continue;
        }
        const targetPage=target.pathname.split('/').at(-1)||'index.html';
        assert.ok([...pages,'editor.html'].includes(targetPage),`Broken page link: ${href}`);
        if(target.hash && (url.pathname===target.pathname || target.hash==='#main')) assert.ok(detail.ids.includes(target.hash.slice(1)),`Broken anchor: ${href}`);
        if(target.hash && targetPage==='index.html' && target.hash!=='#main') assert.ok(groups.some(g=>'#'+g.id===target.hash));
      }
      if(viewport.width>400) total+=detail.math;
      if(process.env.KB_SCREENSHOTS) await page.screenshot({path:`.qa/${path.replace('.html','')}-${viewport.width}.png`,fullPage:path==='index.html'});
      if(process.env.KB_SCREENSHOTS && viewport.width>400 && path==='moving-lattice.html') {
        const math=page.locator('.katex-display').first(); await math.scrollIntoViewIfNeeded(); await page.screenshot({path:'.qa/formula.png'});
      }
    }
    await page.goto(new URL('index.html',base).href);
    if(groups.length){
      await page.locator('.hero-links a[href="#'+groups[0].id+'"]').click();
      assert.equal(new URL(page.url()).hash,'#'+groups[0].id);
    }
    if(articles.length){
      const first=groups.flatMap(g=>articles.filter(a=>a.group===g.id))[0];
      await page.locator('.card').first().click();
      await page.waitForURL('**/'+first.slug+'.html');
      const href=await page.getByRole('link',{name:'编辑本页 ↗'}).getAttribute('href');
      assert.equal(href,'editor.html?article='+first.slug);
    }
    await page.close();
  }
  assert.deepEqual(issues,[],'Browser request or script errors');
  console.log(`${pages.length} pages at 1400px / 390px; ${total} LaTeX expressions; images, fonts, and navigation OK.`);
} finally {await browser?.close();if(server)server.close();}
