export const RELEASE_NOTES=[
 '新增「绝地乱斗」：操控咪猪头，沿用预选地图和战车，与三位 AI 随机分队。',
 '乱斗开局每人有两件双发、两件威力加强，空投不会掉落恢复弹或转移弹。',
 '首页的「准备战斗」和「绝地乱斗」配上新图标，四个入口排列更整齐。',
 '结算可直接返回主界面，手机横屏留出更多空间给战报。',
];
export function readRelease(value:any):{version:string;notes:string[]}|null{
 if(typeof value?.version!=='string'||!/^v?\d+\.\d+\.\d+$/.test(value.version))return null;
 return {version:value.version.replace(/^v/,''),notes:Array.isArray(value.notes)?value.notes.filter((v:any)=>typeof v==='string'&&v.length>0&&v.length<=240).slice(0,12):[]};
}
export const UPDATE_RECEIPT='piggy-update-receipt';
export function consumeUpdateReceipt(storage:Pick<Storage,'getItem'|'removeItem'>,version:string){try{const target=storage.getItem(UPDATE_RECEIPT);storage.removeItem(UPDATE_RECEIPT);return target===version;}catch{return false;}}
