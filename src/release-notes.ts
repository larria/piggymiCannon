export const RELEASE_NOTES=[
 '围猎开战前可配置阵容和回合限时。四位炮手都能由人类热座操控，猎队的 AI 难度可分别选择。',
 'BOSS 生命恢复为普通战车的 4 倍；交给 AI 时仍为王牌。',
 '围猎在第 50 次行动结束后进入决胜时刻，仅猎队在各自回合开始时扣血。旧录像保留原规则。',
];
export function readRelease(value:any):{version:string;notes:string[]}|null{
 if(typeof value?.version!=='string'||!/^v?\d+\.\d+\.\d+$/.test(value.version))return null;
 return {version:value.version.replace(/^v/,''),notes:Array.isArray(value.notes)?value.notes.filter((v:any)=>typeof v==='string'&&v.length>0&&v.length<=240).slice(0,12):[]};
}
export const UPDATE_RECEIPT='piggy-update-receipt';
export function consumeUpdateReceipt(storage:Pick<Storage,'getItem'|'removeItem'>,version:string){try{const target=storage.getItem(UPDATE_RECEIPT);storage.removeItem(UPDATE_RECEIPT);return target===version;}catch{return false;}}
