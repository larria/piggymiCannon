export const RELEASE_NOTES=[
 '咪外婆接替阿狸，登场头像、桃粉色形象、卷呆毛和表情动作全部重绘。原战绩仍保留。',
 '围猎 BOSS 自带双发和威力加强各两件。AI 会择机使用；BOSS 无法拾取补给。',
 '围猎只为人类猎手安排空投。仅 BOSS 由人类操控时不会空投。旧录像保留原规则。',
];
export function readRelease(value:any):{version:string;notes:string[]}|null{
 if(typeof value?.version!=='string'||!/^v?\d+\.\d+\.\d+$/.test(value.version))return null;
 return {version:value.version.replace(/^v/,''),notes:Array.isArray(value.notes)?value.notes.filter((v:any)=>typeof v==='string'&&v.length>0&&v.length<=240).slice(0,12):[]};
}
export const UPDATE_RECEIPT='piggy-update-receipt';
export function consumeUpdateReceipt(storage:Pick<Storage,'getItem'|'removeItem'>,version:string){try{const target=storage.getItem(UPDATE_RECEIPT);storage.removeItem(UPDATE_RECEIPT);return target===version;}catch{return false;}}
