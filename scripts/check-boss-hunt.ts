// Reproducible balance benchmark. Split run with COUNT, OFFSET, and STRIDE
// arguments or use a contiguous corpus. Only difficulty/controller change.
import {Game,type Phase} from '../src/engine';
import {BOSS_TEAM,BOSS_HP,BOSS_DAMAGE,bossHuntSlots} from '../src/boss-hunt';
import {vehicleById} from '../src/vehicles';

const count=Number(process.argv[2]??20),offset=Number(process.argv[3]??0),stride=Number(process.argv[4]??1);
const trialHP=Number(process.env.BOSS_BENCH_HP??BOSS_HP),trialDamage=Number(process.env.BOSS_BENCH_DAMAGE??BOSS_DAMAGE);
for(let n=0;n<count;n++){
 const index=offset+n*stride,seed=(4018219039+index*104729)>>>0;
 const slots=bossHuntSlots(seed).map(s=>({...s,controller:'ai' as const,difficulty:'expert' as const}));
 const g=new Game({ruleset:'boss-hunt',slots,seed},'6.1.0');
 const boss=g.tanks.find(t=>t.boss)!;
 if(trialHP!==BOSS_HP)boss.hp=boss.maxHP=Math.round(vehicleById(boss.vehicleId!).hp*trialHP);
 if(trialDamage!==BOSS_DAMAGE)g.shotDamageMultiplier=t=>t?.boss?trialDamage:1;
 g.start();
 for(let i=0;i<54000&&(g.phase as Phase)!=='ended';i++){
  g.update(1/30);g.events.length=0;
 }
 console.log(JSON.stringify({index,seed,vehicle:boss.vehicleId,result:g.winner===null?'draw':g.winner===BOSS_TEAM?'boss':'hunters',turn:g.turn,bossHP:boss.hp,hunters:g.tanks.filter(t=>!t.boss).map(t=>({hp:t.hp,shots:t.shots,damage:t.damage}))}));
}
