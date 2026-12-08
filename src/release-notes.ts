export const RELEASE_NOTES=[
 '新增「围猎 BOSS」：咪猪头带领两名 AI，在钢铁工厂挑战佩戴粉钻勋章的王牌战车。BOSS 车体和炮弹大小为普通战车的 150%，没有道具。正中或被打落时会哭泣，擦中或近处炸空时会短暂坏笑。',
 '战场外的炮手露出喝彩、错愕等表情时，会在画面边缘短暂出现漫画气泡。',
 '长按跳过时，计时环在原位置替代行动指针；手机横屏恢复四位炮手的完整状态。',
];
export function readRelease(value:any):{version:string;notes:string[]}|null{
 if(typeof value?.version!=='string'||!/^v?\d+\.\d+\.\d+$/.test(value.version))return null;
 return {version:value.version.replace(/^v/,''),notes:Array.isArray(value.notes)?value.notes.filter((v:any)=>typeof v==='string'&&v.length>0&&v.length<=240).slice(0,12):[]};
}
export const UPDATE_RECEIPT='piggy-update-receipt';
export function consumeUpdateReceipt(storage:Pick<Storage,'getItem'|'removeItem'>,version:string){try{const target=storage.getItem(UPDATE_RECEIPT);storage.removeItem(UPDATE_RECEIPT);return target===version;}catch{return false;}}
