import {MAPS,DIFFICULTIES} from './catalog';
import {CREW,crewAvatar,flagIcon} from './crew';
import {titleMarkup} from './achievement-titles';
import {aiRank,rankIndex,type Progression} from './progression';
import {medalSvg} from './medal-art';
import {paintCrewFigure} from './crew-art';
import type {Game,Config} from './engine';
import {icon} from './icons';
import {paintMapOverview} from './map-preview';
import {paintVehicle} from './vehicle-art';
import {vehicleById} from './vehicles';

const burningCannonball=`<svg class="home-cannonball" viewBox="0 0 72 72" aria-hidden="true" focusable="false">
 <path fill="#725540" opacity=".16" d="M9 65c0-2.5 10-4.1 23-4.1 11 0 20 1.6 20 4.1s-9 4.1-20 4.1C19 69.1 9 67.5 9 65Z"/>
 <path fill="#505d52" stroke="#303931" stroke-width="2.5" d="M33.1 25.1c10.9 1 18.3 9.4 17.7 20.5-.6 11.2-9.3 19-20.9 18.5C18 63.6 10.4 55 11 43.8c.5-11 10.5-19.8 22.1-18.7Z"/>
 <path fill="#38443d" d="M46.7 36.5a17.7 17.7 0 0 1-9.9 24.3c-8.5 3.3-18.2-.2-22.2-7.4 5.1 3.4 11.9 4.3 18.1 2.2 8.6-3 13.4-10.3 14-19.1Z"/>
 <path fill="none" stroke="#98ab90" stroke-width="2.9" stroke-linecap="round" d="M17.7 42.3a15.1 15.1 0 0 1 7.4-9.1m4.8-1.6 1.1-.1"/>
 <path fill="#c79866" stroke="#534331" stroke-width="1.8" d="m31.7 26.3 1.9-3.5c1.2-2.2 7.6-.2 9.1 3l-1.3 3.8c-2.9-2-6.1-3.2-9.7-3.3Z"/>
 <path fill="none" stroke="#534331" stroke-width="5" stroke-linecap="round" d="M38.3 24.6c2.3-8.3 5.1-12.6 13.9-11.1"/>
 <path fill="none" stroke="#d4ac78" stroke-width="2.7" stroke-linecap="round" d="M38.3 24.6c2.3-8.3 5.1-12.6 13.9-11.1"/>
 <path fill="none" stroke="#8c6746" stroke-width="1" stroke-dasharray="1 3" d="M38.3 24.6c2.3-8.3 5.1-12.6 13.9-11.1"/>
 <g class="home-fuse-flame">
  <path fill="#d7683c" stroke="#8f4634" stroke-width="1.3" stroke-linejoin="round" d="M52 17.9c-2.9-1.5-3.4-4.4-1.5-7.3l2.2 1c.8-3.9 3.8-6.7 7.2-7.6-1.3 2.4-1.1 4.4-.6 6.1l3.2-.7c-.8 6.3-5.1 10.6-10.5 8.5Z"/>
  <path fill="#ffce79" d="M53 17.2c-1.5-.8-1.7-2.2-.7-4.1l1.9.6c.3-2.2 1.8-3.9 3.5-4.4-.4 1.8 1.1 2.9.1 5.5-.8 2-2.9 3.3-4.8 2.4Z"/>
 </g>
 <g fill="none" stroke-linecap="round">
  <path class="home-fuse-spark" stroke="#bc6c40" stroke-width="1.8" d="m47.9 7.6-1.4-2.1m17.7 12.9 2.9.5"/>
  <path class="home-fuse-spark home-fuse-spark-late" stroke="#c2873e" stroke-width="1.9" d="m65.1 6.5 2.6-1.5m-5.2 19 1.2 2.1"/>
 </g>
</svg>`;

export function homeMarkup(){
 return `<section id="lobby-overlay" class="home" aria-labelledby="home-title">
  <div class="home-hero">
   <div class="home-copy">
    <h1 id="home-title">集结炮手，<br><span>上战场${burningCannonball}</span></h1>
    <p>单人练炮、组队围猎，也能和朋友同屏或联机。</p>
    <div class="home-actions">
     <button id="quick-start" class="button button-dark">快速开战 ${icon('arrow')}</button>
     <button id="boss-hunt" class="button button-outline" aria-label="围猎 BOSS" title="在钢铁工厂三对一挑战王牌 BOSS">${icon('boss-hunt')} 围猎 BOSS</button>
     <button id="solo-brawl" class="button button-outline">${icon('brawl')} 绝地乱斗</button>
     <button id="start-button" class="button button-outline">${icon('battle-setup')} 准备战斗</button>
     <button class="button button-outline" data-dialog="replays">${icon('play')} 对局录像</button>
    </div>
   </div>
   <figure class="home-illustration" aria-hidden="true"><canvas id="home-art" width="1440" height="880"></canvas></figure>
  </div>
  <div class="home-brief">
   <section class="home-map" aria-labelledby="home-map-title">
    <canvas id="home-map" width="420" height="210" aria-hidden="true"></canvas>
    <div><h2 id="home-map-title">预选战场 <span id="home-map-time"></span></h2><strong id="home-map-name"></strong><p id="home-map-note"></p></div>
   </section>
   <section class="home-crew" aria-labelledby="home-crew-title">
    <header><h2 id="home-crew-title">预选阵容</h2><span id="home-crew-count"></span></header>
    <ul id="home-crew-list"></ul>
   </section>
  </div>
 </section>`;
}

export function updateHome(root:HTMLElement,g:Game,config:Config,progression:Progression,base:string){
 const map=MAPS.find(m=>m.id===g.config.map)!;
 const preview=root.querySelector<HTMLCanvasElement>('#home-map')!;
 const random=config.mapChoice==='random';
 if(preview.dataset.map!==map.id){paintMapOverview(preview.getContext('2d')!,g,preview.width,preview.height);preview.dataset.map=map.id;}
 root.querySelector('#home-map-time')!.textContent=config.timer? `· ${config.timer} 秒`:'· 不限时';
 root.querySelector('#home-map-name')!.textContent=random?'随机战场':map.name;
 root.querySelector('#home-map-note')!.textContent=random?'开局时抽取地图 · 图为示例':map.sub;
 const slots=config.slots.filter(s=>s.enabled),list=root.querySelector('#home-crew-list')!;
 const key=JSON.stringify(slots.map(s=>s.controller==='ai'?s:[s,progression.profiles[s.crew].points,progression.profiles[s.crew].equippedAchievement]));
 if(list.getAttribute('data-roster')===key)return;
 list.setAttribute('data-roster',key);
 root.querySelector('#home-crew-count')!.textContent=`${slots.filter(s=>s.controller==='human').length} 人类 · ${slots.filter(s=>s.controller==='ai').length} AI`;
 list.innerHTML=slots.map(s=>{
  const profile=progression.profiles[s.crew],human=s.controller==='human';
  const role=human?'玩家':DIFFICULTIES.find(d=>d.id===s.difficulty)?.name+' AI';
  const tank=!s.vehicle||s.vehicle==='random'?'随机战车':vehicleById(s.vehicle).name;
  return `<li>
   <span class="home-avatar">${crewAvatar(s.crew,base)}${medalSvg(human?rankIndex(profile.points):aiRank(s.difficulty))}</span>
   <span class="home-pilot"><strong>${CREW[s.crew].name}${flagIcon(s.team)}</strong>${human&&profile.equippedAchievement?titleMarkup(profile.equippedAchievement):''}<small class="home-pilot-meta"><span>${role}</span><span class="home-pilot-tank">${tank}</span></small></span>
  </li>`;
 }).join('');
}

// A still composition from the game's own characters and vehicle artwork.
export function paintHomeArt(canvas:HTMLCanvasElement){
 const c=canvas.getContext('2d')!;c.scale(2,2);
 const fill=(path:string,color:string)=>{c.fillStyle=color;c.fill(new Path2D(path));};
 const stroke=(path:string,color:string,width:number)=>{c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke(new Path2D(path));};
 fill('M0 253C106 240 139 148 230 161S355 213 435 180 589 94 720 147V440H0Z','#c2cda3');
 fill('M0 321C105 289 173 200 310 233S421 292 530 253 643 202 720 232V440H0Z','#aab98e');
 fill('M0 405C98 343 150 344 226 343S332 299 424 310C473 316 508 359 563 359S649 321 720 332V440H0Z','#6f8869');
 fill('M0 425C92 368 167 357 235 358S338 316 427 327C492 335 500 379 564 376S670 333 720 350V440H0Z','#d1ba89');
 stroke('M0 405C98 343 150 344 226 343S332 299 424 310C473 316 508 359 563 359S649 321 720 332','#536c52',2);
 stroke('M21 433C97 390 158 382 234 382S344 343 432 352C479 357 502 404 569 399S651 360 713 371','#b19569',1.4);
 stroke('M259 415C330 401 355 383 419 388 471 391 480 422 526 429','#b19569',1.4);
 const disc=(x:number,y:number,r:number,color:string)=>{c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill();};
 disc(500,108,61,'#f2d192');disc(500,108,49,'#f7daa3');
 stroke('M57 130h88m-61 11h73m440-52h73m-86 12h54','#a0aa8c',1.3);
 stroke('M153 105q13-10 25 1 13-10 24 0m-24-19q9-7 17 0 9-7 17 0','#74866e',1.4);
 // The first tangent leaves the painted muzzle on the bore axis.
 const cannonAngle=36,bore=cannonAngle*Math.PI/180;
 const muzzleX=271+34*2.12*Math.cos(bore),muzzleY=319-2.12*(13+34*Math.sin(bore));
 c.setLineDash([4,8]);
 stroke(`M${muzzleX} ${muzzleY}C${muzzleX+123*Math.cos(bore)} ${muzzleY-123*Math.sin(bore)} 491 79 627 162`,'#805d43',2.2);
 c.setLineDash([]);
 disc(627,162,4.2,'#97533f');
 const tuft=(x:number,y:number)=>stroke(`M${x-6} ${y-4}l6 4-1-7m1 7 6-4`,'#627b55',1.5);
 [[47,380],[97,357],[265,329],[529,352],[672,327],[700,331]].forEach(([x,y])=>tuft(x,y));
 const crew=(id:keyof typeof CREW,tank:Parameters<typeof vehicleById>[0],x:number,y:number,s:number,dir:number,angle:number)=>{
  c.save();c.translate(x,y);c.scale(s*dir,s);
  c.beginPath();c.ellipse(0,14,37,6,0,0,Math.PI*2);c.fillStyle='#33453036';c.fill();
  paintVehicle(c,vehicleById(tank),angle,0,0,false,false,true);
  paintCrewFigure(c,id,0,'idle',{deck:tank==='water'?-28:-32,reduced:true});
  c.restore();
 };
 crew('dad','beetle',91,336,1.4,1,16);
 crew('fish','water',625,330,1.46,-1,20);
 crew('fox','laser',460,319,1.63,-1,36);
 crew('mimi','cannon',271,319,2.12,1,cannonAngle);
}
