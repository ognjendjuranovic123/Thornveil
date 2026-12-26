const {start,move}=require('./game'),assert=require('node:assert/strict')
let g=start()
assert.equal(g.deck.length,40)
move(g,0,'flee');assert(move(g,0,'flee'))
g.room=[{s:0,n:7},{s:3,n:9},{s:2,n:3},{s:2,n:10}]
for(let i=0;i<3;i++)move(g,i)
assert.equal(g.hp,18);assert.equal(g.last.n,3);assert(move(g,0))
move(g,0,'light');move(g,0);assert.equal(g.hp,15)
for(let j=0;j<500;j++){
 g=start()
 for(let k=0;k<44;k++){
 g.hp=20
 let i=g.room.findIndex(Boolean)
 if(move(g,i))move(g,i,'bare')
 }
 assert.match(g.end,/Victory/)
}
const fs=require('fs'),vm=require('vm')
let ctx={assert,performance:{now:()=>0},requestAnimationFrame:()=>{},document:{querySelector:()=>({getContext:()=>new Proxy({},{get:()=>()=>{}})})},Image:class{naturalWidth=1}}
vm.runInNewContext(fs.readFileSync('game.js','utf8')+fs.readFileSync('Thornveil.html','utf8').split('<script>')[1].split('</script>')[0]+`
function finish(){
 for(let t of [90,180,300,520,900]){if(fx){fx.t0=-t;draw()}}
 if(fx?.deal){for(let t of [50,310,550,890]){fx.t0=-t;draw()}};assert(!fx);draw()
}
draw()
assert.equal(page,'home');act('gallery');assert.equal(buttons.length,5);act('home');act('reset');finish();act('flee');assert(fx.deal);finish();assert.equal(pos([null,g.room[0]],1),393.5);assert.equal(pos([g.room[0],null,g.room[1]],2),494);g.room=[{s:0,n:7},{s:3,n:9},{s:1,n:3},{s:2,n:5}]
act('select');assert.equal(fx.damage,fx.c.s===3?2:0);assert(fx.fly);finish()
act('select');assert.equal(fx.damage,fx.c.s===3?2:0);assert(fx.fly);finish()
act('select');assert(fx.drink);finish()
assert.equal(g.hp,20);assert.equal(g.last.n,9)
act('bare');assert.equal(fx.damage,5);assert(!fx.fly);finish();assert.equal(g.last.n,9)
for(let n of [5,7]){g.last=null;g.room=[{s:2,n},null,null,null];i=0;act('select');assert(fx.armed&&!fx.damage);finish()}g.deck=[];g.room=[{s:2,n:4},null,null,null];i=0;act('bare');finish()
act('reset');finish();g.hp=1;g.room[0]={s:2,n:4};act('bare');finish();assert.equal(buttons.length,2);onkeydown({key:'ArrowRight'});onkeydown({key:'Enter'});assert.equal(page,'home');assert.equal(buttons[0][3],'reset')
v.getBoundingClientRect=()=>({left:0,top:0,width:960,height:544})
act('reset');finish()
v.onpointermove({pointerType:'mouse',clientX:550,clientY:180})
assert.equal(i,2);assert(lifts[2]>0)
for(let k=0;k<16;k++)animateHover()
assert.equal(cardAt(492,75),2)
v.onpointerleave()
for(let k=0;k<16;k++)animateHover()
assert.equal(lifts[2],0)
v.onpointermove({pointerType:'touch',clientX:150,clientY:180})
assert.equal(i,2)
function tap(clientX,clientY){v.onpointerdown({clientX,clientY})}
act('reset');finish()
g.room=[{s:0,n:7},{s:3,n:9},{s:1,n:3},{s:2,n:10}]
tap(150,150);finish()
tap(270,150);assert(choice);tap(10,10);assert(!choice);assert.equal(g.hp,20)
tap(270,150);tap(270,260);finish();assert.equal(g.hp,18)
tap(570,150);tap(570,260);assert(choice);assert(!fx)
tap(570,330);finish();assert.equal(g.hp,8)
act('reset');finish();g.room[0]={s:2,n:3};tap(150,150);finish();assert.equal(g.hp,17)
g.room[1]={s:1,n:2};tap(270,150);finish();assert.equal(g.hp,19);act('home');act('settings');act('motion');act('home');act('resume');assert.equal(g.hp,19);act('reset');assert(!fx);assert.equal(new Set(collection.map(c=>c.s+'-'+c.n)).size,44)
act('home')
function mouse(x,y){v.onpointermove({pointerType:'mouse',clientX:x,clientY:y})}
mouse(470,400);assert.equal(hot,3);assert.equal(focus,0)
v.onpointerleave();assert.equal(hot,-1)
act('resume');mouse(750,30);assert.equal(hot,0)
motion=true;g.hp=4
const stateBeforeWeather=JSON.stringify(g)
for(realm=0;realm<4;realm++){ambient(1.5);idleFrame(100+realm*100)}
assert.equal(JSON.stringify(g),stateBeforeWeather)
realm=2
for(let n=2;n<=10;n++){
 for(let k=0;k<12;k++)bladeGlow(n,k/3,173,302)
 g=start();i=0;g.room[0]={s:2,n:2};g.w={s:0,n}
 act('select');assert(fx.armed&&!fx.damage);finish()
}
for(const c of collection.filter(c=>c.s>1))creature(c,0,0,173,302);g.hp=4;assert.equal(musicMode(),1);g.hp=5;assert.equal(musicMode(),0);act('music');assert.equal(musicMode(),-1);act('music')
assert.equal(cue({drink:true}),0);assert.equal(cue({c:{s:1}}),-1);assert.equal(cue({c:{s:2},damage:2}),1);assert.equal(cue({c:{s:3},damage:0}),2);act('sounds');assert(!sounds);act('sounds')
document.createElement=()=>v
let clock=0,callback
performance.now=()=>clock
requestAnimationFrame=f=>{callback=f}
motion=true
function transition(a){
 act(a);assert(travel)
 for(let tick of [120,230,350]){clock+=tick;callback()}
 assert(!travel)
}
transition('home')
const prior=g, snapshot=JSON.stringify(g)
transition('reset');assert.equal(page,'confirm');assert.equal(buttons[focus][3],'home')
transition('home');assert.equal(JSON.stringify(g),snapshot);assert.equal(g,prior)
transition('reset');assert.equal(page,'confirm');transition('reset')
assert.notEqual(g,prior);assert.equal(page,'')
const saved=realm;assert(saved>=0&&saved<4)
clock+=1000;callback();assert(!fx)
transition('home');transition('resume');assert.equal(realm,saved)
transition('help');transition('play');transition('home')
transition('settings');transition('home');transition('gallery')
const seen=new Set()
for(let n=0;n<4;n++){
 transition('group'+n)
 assert.equal(page,'album')
 assert.equal(galleryCards().length,n<2?9:13)
 for(let j=0;j<pages();j++){
  const subset=galleryCards().slice(album*4,album*4+4)
  for(let c of subset)seen.add(c)
  if(subset.length===1)assert.equal(pos(subset,0),393.5)
  transition('next')
 }
 assert.equal(album,0);transition('prev');assert.equal(album,pages()-1)
 transition('gallery');assert.equal(focus,n)
}
assert.equal(seen.size,44)
transition('home');transition('resume')
motion=false
let slot=null
globalThis.localStorage={getItem:()=>slot,setItem:(k,v)=>slot=v,removeItem:()=>slot=null}
act('reset');assert(slot)
act('flee');const savedRun=JSON.stringify(g),bg=realm
g=start();started=false;assert(restoreRun());assert.equal(JSON.stringify(g),savedRun);assert.equal(bg,realm)
g.room=[{s:0,n:7},{s:3,n:9},{s:2,n:2},{s:1,n:3}];g.deck=[];i=0
act('select');act('select');let savedFight=JSON.stringify(g);g=start()
assert(restoreRun());assert.equal(JSON.stringify(g),savedFight)
act('select');act('select');assert(g.end&&g.hp);assert.equal(slot,null);assert.equal(buttons.length,2)
onkeydown({key:'ArrowRight'});onkeydown({key:'Enter'});assert.equal(page,'home')
act('reset');g.hp=1;g.room[0]={s:2,n:2};act('bare');assert.equal(slot,null)
slot='invalid';assert(!restoreRun());assert(saveError)
`,ctx)
console.log('passed')

















