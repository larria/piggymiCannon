import {DIFFICULTIES} from './catalog';
import {defaultSlots,type Slot} from './crew';
import {makeRng} from './rng';
import {resolveVehicle} from './vehicles';
import {compareVersions} from './version';

export const BOSS_TEAM=0;
export const BOSS_SCALE=1.5;
const originalBossBalance={health:4,damage:1.95,crater:1.25};
export const BOSS_HP=3;
export const BOSS_DAMAGE=1.20;
export const BOSS_CRATER=1.05;
export const modernBossHunt=(version:string)=>!/^v?\d+\.\d+\.\d+$/.test(version)||compareVersions(version,'6.1.2')>=0;
export const bossBalance=(version:string)=>modernBossHunt(version)
 ?{health:BOSS_HP,damage:BOSS_DAMAGE,crater:BOSS_CRATER}:originalBossBalance;
export const BOSS_SHELL_REACH=BOSS_SCALE*2;
const diagonal=BOSS_SHELL_REACH*Math.SQRT1_2;
export const BOSS_SHELL_PERIMETER=[[BOSS_SHELL_REACH,0],[diagonal,diagonal],[0,BOSS_SHELL_REACH],[-diagonal,diagonal],[-BOSS_SHELL_REACH,0],[-diagonal,-diagonal],[0,-BOSS_SHELL_REACH],[diagonal,-diagonal]] as const;

export function bossHuntSlots(seed:number):Slot[]{
 const rng=makeRng((seed^0x963da749)>>>0);
 const boss=1+Math.floor(rng()*3);
 return defaultSlots().map((slot,i)=>({...slot,enabled:true,team:i===boss?BOSS_TEAM:1,
  difficulty:i===boss?'expert':DIFFICULTIES[Math.floor(rng()*DIFFICULTIES.length)].id,
  vehicle:i===0&&rng()<1/20?'dragon':resolveVehicle('random',rng,false)}));
}
