export const RELEASE_NOTES=[
 '威力加强和穿越火线的金色星星更大、更醒目。',
 '击倒敌人时，仍存活的进攻方队友会喝彩，受击方队友会露出吃惊的表情。',
 '流星 2 号弹正常蓄力会拉开九枚飞弹；近身轻按仍可集中。',
 '高抛时镜头跟随更快，炮弹落地时立即展示爆点。',
];
export function readRelease(value:any):{version:string;notes:string[]}|null{
 if(typeof value?.version!=='string'||!/^v?\d+\.\d+\.\d+$/.test(value.version))return null;
 return {version:value.version.replace(/^v/,''),notes:Array.isArray(value.notes)?value.notes.filter((v:any)=>typeof v==='string'&&v.length>0&&v.length<=240).slice(0,12):[]};
}
export const UPDATE_RECEIPT='piggy-update-receipt';
export function consumeUpdateReceipt(storage:Pick<Storage,'getItem'|'removeItem'>,version:string){try{const target=storage.getItem(UPDATE_RECEIPT);storage.removeItem(UPDATE_RECEIPT);return target===version;}catch{return false;}}
