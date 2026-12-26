const fs=require('fs')
let s=fs.readFileSync('Thornveil.html','utf8').replace(/<script src=game.js><.script>/,'<script>'+fs.readFileSync('game.js','utf8')+'</script>')
for(let n of ['swords.png','potions.png','grove.png','night.png','forest.png','lake.png','realms.png'])s=s.replace(n,'data:image/png;base64,'+fs.readFileSync(n).toString('base64'))
for(const n of ['MeadowSoft.mp3','Dusk.mp3','Heal.mp3','Claw.mp3','Parry.mp3'])s=s.replace(n,'data:audio/mpeg;base64,'+fs.readFileSync(n).toString('base64'))
fs.writeFileSync('Play Thornveil.html',s)



