export const RELEASE_NOTES=[
 '重新设计主页，可沿用上局配置快速开战，也可打开准备战斗重新配置。',
 '扩大力度刻度的触控区域，整个力度条可用鼠标或触屏长按拖动微调。',
 'AI 先走位再用道具；新兵不用道具、老兵不用恢复弹。提高老兵、精英和王牌准头。',
 '录像保存失败时，在按钮附近说明列表已满或本机空间不足。',
 '下调飞火普通弹伤害，保留四段递减和挖土。',
];
export function readRelease(value:any):{version:string;notes:string[]}|null{
 if(typeof value?.version!=='string'||!/^v?\d+\.\d+\.\d+$/.test(value.version))return null;
 return {version:value.version.replace(/^v/,''),notes:Array.isArray(value.notes)?value.notes.filter((v:any)=>typeof v==='string'&&v.length>0&&v.length<=240).slice(0,12):[]};
}
export const UPDATE_RECEIPT='piggy-update-receipt';
export function consumeUpdateReceipt(storage:Pick<Storage,'getItem'|'removeItem'>,version:string){try{const target=storage.getItem(UPDATE_RECEIPT);storage.removeItem(UPDATE_RECEIPT);return target===version;}catch{return false;}}
