function start(){
 const deck=[]
 for(let s=0;s<4;s++)for(let n=2;n<=(s<2?10:14);n++)deck.push({s,n})
 for(let i=43;i;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 return {room:deck.splice(0,4),deck,hp:20,w:null,last:null,used:false,fled:false,light:1,end:''}
}
function move(g,i,a){
 if(g.end)return
 let c=g.room[i]
 if(a==='flee'){
 if(g.fled||g.room.includes(null)||!g.deck.length)return 'Cannot flee now'
 g.deck.push(...g.room);g.room=g.deck.splice(0,4);g.fled=true;return
 }
 if(!c)return
 if(a==='light'){
 if(!g.light||!g.last)return 'Lantern resets a bound sword'
 g.light--;g.last=null;return
 }
 if(a==='bare'&&c.s<2)return 'Choose a monster'
 if(c.s===0){g.w=c;g.last=null}
 else if(c.s===1){
 if(!g.used)g.hp=Math.min(20,g.hp+c.n)
 g.used=true
 }else{
 let armed=g.w&&a!=='bare'
 if(armed&&g.last&&c.n>g.last.n)return 'Too strong · B to fight unarmed'
 g.hp=Math.max(0,g.hp-Math.max(0,c.n-(armed?g.w.n:0)))
 if(armed)g.last=c
 }
 g.room[i]=null;g.fled=false
 let left=g.room.filter(Boolean)
 if(!g.hp)g.end='Lost in the ruins'
 else if(!left.length&&!g.deck.length)g.end='The forest opens · Victory'
 else if(left.length===1&&g.deck.length){g.room=left.concat(g.deck.splice(0,3));g.used=false}
}
if(typeof module!=='undefined')module.exports={start,move}
