import {DIFFICULTIES} from './catalog';
import {defaultSlots,type Slot} from './crew';
import {makeRng} from './rng';
import {resolveVehicle} from './vehicles';

export const BOSS_TEAM=0;
export const BOSS_SCALE=1.5;
export const BOSS_HP=4;
export const BOSS_DAMAGE=1.95;
// Increase the two axes by 25%, for about 56% more excavation area.
export const BOSS_CRATER=1.25;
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
