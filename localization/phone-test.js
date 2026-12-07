const results=[];
function verify(ok,label){if(!ok)throw Error(label);results.push(label)}
function tick(n=1){for(let i=0;i<n;i++){update();for(const k in pressed)delete pressed[k];draw()}}
function tap(x,y){const r=cv.getBoundingClientRect(),sx=SIDE?r.right-y*r.width/224:r.left+x*r.width/400,sy=SIDE?r.top+x*r.height/400:r.top+y*r.height/224;verify(document.elementFromPoint(sx,sy)===cv,'tap target unobstructed');cv.dispatchEvent(new PointerEvent('pointerdown',{clientX:sx,clientY:sy,pointerType:'touch',pointerId:1,bubbles:true,cancelable:true}));tick()}
try{
enableTouch();if(innerHeight>innerWidth){sideChosen=true;rotHint()}setLanguage('en');state='title';tick();tap(48,11);verify(state==='language','title language button');tap(200,108);verify(language==='es'&&state==='title','Spanish selection');verify(document.documentElement.lang==='es','page language updates');verify(localStorage.getItem('pp_lang')==='es','language saved');
tap(200,146);verify(state==='pick','start goes to scientist screen');tap(190,155);verify(noteMode===1,'learning mode touch selection');tap(200,199);verify(state==='intro','start preserves chosen mode');
__pp.goLevel(5);state='play';irisT=0;seenNotes.tmv=0;noteQ=[];note('tmv');tick(12);const frozenFrame=frame;pressed.pause=true;tick();verify(state==='pause','pause during learning message');tap(48,11);verify(state==='language','pause language button');tick(60);verify(frame===frozenFrame,'language menu preserves reading pause clock');tap(200,145);verify(language==='fr'&&state==='pause','French selection returns to pause');verify(noteBox(noteQ[0]).lines.join(' ').includes('MOSAÏQUE'),'existing note changes language');pressed.pause=true;tick();verify(state==='play','resume after language switch');
const b=noteBox(noteQ[0]).button;tap(b.x+b.w/2,b.y+b.h/2);verify(noteQ.length===0,'translated continue button works');
pressed.pause=true;tick();tap(100,203);verify(state==='book','translated notebook opens');tap(363,31);verify(state==='pause','visible translated back button works');
state='language';languageFrom='pause';languageChoice=2;tick();
}catch(e){results.push({error:e.stack})}
const out=document.createElement('pre');out.id='locale-phone-results';out.style.display='none';out.textContent=JSON.stringify({ok:!results.some(x=>typeof x==='object'),sideways:SIDE,language,results});document.body.appendChild(out);
