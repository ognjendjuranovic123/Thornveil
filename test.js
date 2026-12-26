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
act('flee');assert(fx.deal);finish();assert.equal(pos([null,g.room[0]],1),393.5);assert.equal(pos([g.room[0],null,g.room[1]],2),494);g.room=[{s:0,n:7},{s:3,n:9},{s:1,n:3},{s:2,n:5}]
act('select');assert.equal(fx.damage,fx.c.s===3?2:0);assert(fx.fly);finish()
act('select');assert.equal(fx.damage,fx.c.s===3?2:0);assert(fx.fly);finish()
act('select');assert(fx.drink);finish()
assert.equal(g.hp,20);assert.equal(g.last.n,9)
act('bare');assert.equal(fx.damage,5);assert(!fx.fly);finish();assert.equal(g.last.n,9)
for(let n of [5,7]){g.last=null;g.room=[{s:2,n},null,null,null];i=0;act('select');assert(fx.armed&&!fx.damage);finish()}g.deck=[];g.room=[{s:2,n:4},null,null,null];i=0;act('bare');finish()
act('reset');finish();g.hp=1;g.room[0]={s:2,n:4};act('bare');finish()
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
g.room[1]={s:1,n:2};tap(270,150);finish();assert.equal(g.hp,19)
`,ctx)
console.log('passed')





