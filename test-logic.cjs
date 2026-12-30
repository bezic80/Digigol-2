// Node-only deterministic checks using a minimal DOM/storage adapter.
// This is not an actual browser layout or service-worker test.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'app.js'),'utf8');
const data=new Map();function make(){
const els=new Map(),events={};const element=()=>({innerHTML:'',textContent:'',value:'',classList:{add(){},remove(){},toggle(){}},setAttribute(){},removeAttribute(){}});const get=s=>{if(!els.has(s))els.set(s,element());return els.get(s)};
const ctx=vm.createContext({console,Date,Intl,FormData:class{constructor(f){this.f=f}get(k){return this.f.values[k]}},document:{querySelector:get,querySelectorAll:()=>[],addEventListener:(n,f)=>events[n]=f},localStorage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},window:{scrollTo(){},addEventListener(){}},navigator:{},location:{protocol:'http:'},setTimeout:()=>0,clearTimeout(){}});
vm.runInContext(source,ctx);return {run:s=>vm.runInContext(s,ctx),html:()=>get('#app').innerHTML,click:(dataset)=>events.click({target:{closest:()=>({dataset})}}),submit:(id,values={})=>events.submit({preventDefault(){},target:{id,values}}),setSearch:q=>get('#search').value=q};}
let a=make();assert.match(a.html(),/محبوب‌ترین/);assert.equal((a.html().match(/class="card"/g)||[]).length,6);
a.click({cat:'رز'});assert.equal((a.html().match(/class="card"/g)||[]).length,1);
a.setSearch('صورتی');a.submit('search-form');assert.equal((a.html().match(/class="card"/g)||[]).length,1);assert.match(a.html(),/رویای صورتی/);
a.click({fav:'2'});a.click({go:'favorites'});assert.match(a.html(),/رویای صورتی/);
a.click({detail:'2'});a.click({detailqty:'1'});a.click({addDetail:''});assert.equal(a.run('totalItems()'),2);
a.click({go:'catalog'});a.click({add:'1'});a.click({go:'cart'});a.click({change:'1',delta:'1'});assert.equal(a.run('totalItems()'),4);assert.equal(a.run('totals().sub'),4540000);assert.equal(a.run('totals().shipping'),130000);
a=make();assert.equal(a.run('totalItems()'),4);assert.equal(a.run('fav.includes(2)'),true);
a.click({go:'cart'});a.submit('coupon-form',{code:'BAD'});assert.equal(a.run('coupon'),false);a.submit('coupon-form',{code:'gol10'});assert.equal(a.run('totals().discount'),454000);assert.equal(a.run('totals().total'),4216000);
a.click({go:'checkout'});a.submit('checkout-form',{name:'نمونه',phone:'bad',address:'نمونه',date:a.run('dateStr(0)'),slot:'۹ تا ۱۲'});assert.equal(a.run('totalItems()'),4);
a.submit('checkout-form',{name:'نمونه',phone:'۰۹۱۲۳۴۵۶۷۸۹',address:'نشانی آزمایشی',date:a.run('dateStr(0)'),slot:'۹ تا ۱۲'});assert.equal(a.run('totalItems()'),0);assert.match(a.html(),/فرایند آزمایشی کامل شد/);assert.equal(data.get('digigol2:cart'),'{}');
a.click({seller:'1'});assert.equal((a.html().match(/class="card"/g)||[]).length,2);
a.click({go:'location'});a.submit('city-form',{city:'شیراز'});assert.equal((a.html().match(/class="card"/g)||[]).length,2);a.click({add:'1'});assert.equal(a.run('totalItems()'),0);
a.click({add:'4'});a.submit('city-form',{city:'اصفهان'});a.click({go:'cart'});assert.match(a.html(),/محصول ناموجود/);a.click({remove:'4'});assert.equal(a.run('totalItems()'),0);
console.log('PASS: home/catalog/search, detail/quantity, favorites, multi-vendor cart, persistence, coupon arithmetic, invalid contact and demo checkout, seller profile, city availability and removal.');
