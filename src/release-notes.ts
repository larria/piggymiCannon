export const RELEASE_NOTES=[
 '围猎 BOSS 下调生命、炮弹伤害和挖土范围，以三位精英 AI 组队约八成胜率为目标。',
 '整次攻击完全打空才会让 BOSS 坏笑；正中、擦中、爆炸波及或打落都会让它哭泣。',
 '围猎新增专属战报，突出咪猪头和 BOSS 的战绩，手机横屏底部只占一行。',
];
export function readRelease(value:any):{version:string;notes:string[]}|null{
 if(typeof value?.version!=='string'||!/^v?\d+\.\d+\.\d+$/.test(value.version))return null;
 return {version:value.version.replace(/^v/,''),notes:Array.isArray(value.notes)?value.notes.filter((v:any)=>typeof v==='string'&&v.length>0&&v.length<=240).slice(0,12):[]};
}
export const UPDATE_RECEIPT='piggy-update-receipt';
export function consumeUpdateReceipt(storage:Pick<Storage,'getItem'|'removeItem'>,version:string){try{const target=storage.getItem(UPDATE_RECEIPT);storage.removeItem(UPDATE_RECEIPT);return target===version;}catch{return false;}}
