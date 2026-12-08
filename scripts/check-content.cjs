// Static check: run after npm ci. Does not replace browser or production build testing.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ts = require('typescript');
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,f);
const root = path.resolve(__dirname,'..');
const {products}=require('../src/data/products.ts');
const {blogArticles}=require('../src/data/blog.ts');
const locales=['en','fr','ar','es'];
const productIds=new Set(products.map(p=>p.id)), articleIds=new Set(blogArticles.map(p=>p.id));
assert.equal(products.length,3);assert.equal(blogArticles.length,8);
assert.equal(productIds.size,products.length);assert.equal(articleIds.size,blogArticles.length);
const fileExists = img => assert.ok(fs.existsSync(path.join(root,'public',img)),`Missing image ${img}`);
const keys = (obj,prefix='') => Object.entries(obj).flatMap(([k,v])=>v&&typeof v==='object'&&!Array.isArray(v)?keys(v,`${prefix}${k}.`):[`${prefix}${k}`]).sort();
const base=JSON.parse(fs.readFileSync(path.join(root,'messages/en.json'),'utf8'));
for(const l of locales){
 const msg=JSON.parse(fs.readFileSync(path.join(root,`messages/${l}.json`),'utf8'));
 assert.deepEqual(keys(msg),keys(base),`Translation key mismatch: ${l}`);
 for(const group of [products,blogArticles]){
  const slugs=new Set(); for(const item of group){assert.ok(item.translations[l]&&item.slugs[l]);assert.ok(!slugs.has(item.slugs[l]));slugs.add(item.slugs[l]);fileExists(item.image);assert.ok(item.translations[l].imageAlt);}
 }
 for(const slide of msg.home.hero.slides)fileExists(slide.image);
 console.log(`${l}: ${products.length} products, ${blogArticles.length} articles, translation keys and assets OK`);
}
for(const a of blogArticles){for(const id of a.recommendedProductIds)assert.ok(productIds.has(id),id);for(const id of a.relatedIds)assert.ok(articleIds.has(id),id);}
function walk(dir){return fs.readdirSync(dir,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(dir,x.name)):[path.join(dir,x.name)]);}
let count=0;
for(const file of walk(path.join(root,'src')).filter(f=>/\.tsx?$/.test(f))){const content=fs.readFileSync(file,'utf8');for(const m of content.matchAll(/['"`](\/images\/[^'"`\s$]+)['"`]/g)){if (/\.(?:webp|png|jpe?g|svg|avif)$/i.test(m[1])) { fileExists(m[1]);count++; }}}
console.log(`PASS: 12 localized products, 32 localized articles, ${count} source image references, related IDs and translation key parity.`);
