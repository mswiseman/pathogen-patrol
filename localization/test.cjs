const saved=new Map();
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const gradient={addColorStop(){}};
function canvas(){const c={width:400,height:224,style:{},addEventListener(){},getBoundingClientRect(){return {left:0,top:0,width:400,height:224,right:400}}};const ctx=new Proxy({getImageData(x,y,w,h){return {data:new Uint8ClampedArray(w*h*4)}},createLinearGradient(){return gradient},createRadialGradient(){return gradient},measureText(t){return{width:t.length*6}}},{get(t,k){return k in t?t[k]:(()=>{})}});c.getContext=()=>ctx;return c;}
const els=new Map();const doc={documentElement:{lang:"en"},body:{classList:{toggle(){}},appendChild(){}},getElementById(id){if(!els.has(id))els.set(id,canvas());return els.get(id)},createElement(){return canvas()},querySelectorAll(){return[]},addEventListener(){}};
const box={console,document:doc,navigator:{userAgent:'test',maxTouchPoints:0},innerWidth:1200,innerHeight:672,addEventListener(){},requestAnimationFrame(){},performance:{now:()=>0},localStorage:{getItem(k){return saved.get(k)||null},setItem(k,v){saved.set(k,String(v))},removeItem(k){saved.delete(k)}},ImageData:class{constructor(data,w,h){this.data=data}},matchMedia(){return {matches:false}},setTimeout(){}};box.window=box;

const html=fs.readFileSync(require('path').join(__dirname,'../index.html'),'utf8'),game=html.split('<script>')[1].split('</script>')[0];
vm.createContext(box);vm.runInContext(game,box);const run=code=>vm.runInContext(code,box);
const messages=run('Object.values(NOTES).concat(SPECS.flat(),CASES.flat().flatMap(c=>[c.q,...c.o,c.e]),LESSONS,Object.values(ENV).flatMap(e=>[e.n,e.txt]))');
assert(messages.every(m=>run('Object.hasOwn(TRANSLATIONS,'+JSON.stringify(m.toUpperCase())+')')),'Every scientific message has both translations');
run("book=['rgene','rbreak','spec_6_0','case_7_1'];seenNotes.rgene=1;mapClosed=new Set([0,1]);mapUnlocked=new Set([2]);levelIdx=6;startLevel(true);state='play';noteMode=1;irisT=0;noteQ=[];note('','SPECIMEN 1/4. '+SPECS[6][0]);");
const progress=run('JSON.stringify({book,seenNotes,specs:specs.map(s=>[...s]),diag,player,lives,score,mapClosed:[...mapClosed],mapUnlocked:[...mapUnlocked],noteMode,levelIdx,checkpoint})');
for(const lang of ['es','fr','en']){
 run('setLanguage('+JSON.stringify(lang)+')');assert.equal(saved.get('pp_lang'),lang);assert.equal(doc.documentElement.lang,lang);
 assert.equal(run('JSON.stringify({book,seenNotes,specs:specs.map(s=>[...s]),diag,player,lives,score,mapClosed:[...mapClosed],mapUnlocked:[...mapUnlocked],noteMode,levelIdx,checkpoint})'),progress);
 assert(run("noteBox(noteQ[0]).lines.join(' ').includes(language==='en'?'DNA': 'ADN')"),'Active specimen uses the newly selected language');
 const missing=run("Object.values(TRANSLATIONS).flat().flatMap(s=>[...s]).filter(c=>c!==' '&&!FONT[c])");assert.deepEqual([...new Set(missing)],[],'Every translated glyph is supported');
 assert(run('Object.values(NOTES).every(n=>wrap(n,60).length<=3)'));
 assert(run('CASES.flat().every(c=>wrap(c.q,49).length<=4&&wrap(c.e,49).length<=4&&c.o.every(o=>tr(o).length<=47))'));
 assert(run('Object.values(ENV).every(e=>tr(e.n).length<=13)'));
 assert(run('LESSONS.every(s=>wrap(s,44).length<=5)'));
 run("book=Object.keys(NOTES).concat(Object.keys(ENV).map(k=>'env_'+k),SPECS.flatMap((a,l)=>a.map((s,i)=>'spec_'+l+'_'+i)),CASES.flatMap((a,l)=>a.map((s,i)=>'case_'+l+'_'+i)))");
 assert(run('bookPages().every(p=>p.reduce((n,e)=>n+e.lines.length+2,0)<=17)'));
 run("book=['rgene','rbreak','spec_6_0','case_7_1']");
}
run("function tick(){update();for(const k in pressed)delete pressed[k]}state='title';pressed.language=true;tick();");assert.equal(run('state'),'language');
run('pressed.right=true;tick();pressed.start=true;tick();');assert.equal(run('language'),'es');assert.equal(run('state'),'title');
run("state='play';noteMode=1;irisT=0;noteQ=[];note('','SPECIMEN 1/4. '+SPECS[6][0]);pressed.pause=true;tick();pressed.language=true;tick();");
const frozen=run('frame');run('for(let i=0;i<60;i++)tick();');assert.equal(run('frame'),frozen);
run('pressed.right=true;tick();pressed.start=true;tick();');assert.equal(run('language'),'fr');assert.equal(run('state'),'pause');
assert(run("noteBox(noteQ[0]).lines.join(' ').startsWith('SPÉCIMEN')"));
// Reload reads pp_lang, and storage-denied contexts fall back safely to English.
for(const denied of [false,true]){const env={...box,localStorage:denied?{getItem(){throw Error('blocked')},setItem(){throw Error('blocked')}}:box.localStorage};env.window=env;vm.createContext(env);vm.runInContext(game,env);assert.equal(vm.runInContext('language',env),denied?'en':'fr')}
run("levelIdx=5;startLevel(true)");assert.equal(run('stageLabel()'),'CLEAN PLANT NETWORK');
// Translated disease-triangle labels must remain separate from each other and the dash meter.
run("levelIdx=7;startLevel(true)");
for(const lang of ['en','es','fr']){
 run('setLanguage('+JSON.stringify(lang)+')');
 const labels=run(`(()=>{const original=drawText,labels=[];
  drawText=(g,s,x,y,...rest)=>{if(y===205)labels.push({s,x,w:textW(s)});return original(g,s,x,y,...rest)};
  try{drawCornHUD()}finally{drawText=original}return labels})()`);
 assert.deepEqual(Array.from(labels,l=>l.s),['HOST','+ PATHOGEN','+ ENVIRONMENT','X']);
 for(let i=1;i<labels.length;i++)assert(labels[i-1].x+labels[i-1].w<labels[i].x,'Translated triangle labels do not overlap');
 assert(run("textW('CLEAN ROOM')<SPR.cleanroom.width-8"),'Translated clean-room sign fits its sprite');
}
assert(!game.includes("title:'Virus lab'"));assert.equal((html.match(/static.cloudflareinsights.com\/beacon.min.js/g)||[]).length,1);
console.log('PASS: scientific coverage; accents; note/quiz/lesson/notebook fit; saved-language reload; storage-denied fallback; keyboard selector; paused reading clock; active specimen retranslation; unchanged progress; Clean Plant Network; triangle HUD and clean-room sign fit; one analytics beacon.');
