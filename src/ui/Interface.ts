import {shots} from '../world/Flights'
import '@fontsource/cinzel/latin-500.css'
import '@fontsource/cinzel/latin-600.css'
import './style.css'

const symbols:Record<string,string>={
  code:'<path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16"/>',
  document:'<path d="M14 2H5v20h14V7l-5-5Zm0 0v6h5M8.5 12h7m-7 4h5"/>',
  external:'<path d="M5 19 19 5M6 5h13v13"/>',
  map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Zm6-3v15m6-12v15"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m16.5 7.5-2.8 6.2-6.2 2.8 2.8-6.2ZM10.3 10.3l3.4 3.4"/>',
  keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.3M8.5 9h.3M12 9h.3M15.5 9h.3M19 9h.3M5 12h.3M8.5 12h.3M12 12h.3M15.5 12h.3M19 12h.3M8 15h8"/>',
  star:'<path d="m10.5 3 2.4 7.6 7.6 2.4-7.6 2.4-2.4 7.1-2.4-7.1L1 13l7.1-2.4Z" /><path d="M19 1v6m-3-3h6"/>',
  flag:'<path d="M5 22V3c5-4 9 3 15 0l-3 5 3 5c-6 3-10-4-15 0"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  sound:'<path d="M11 4 5 9H2v6h3l6 5zM15 8a6 6 0 0 1 0 8M18 5a10 10 0 0 1 0 14"/>',
  mute:'<path d="M11 4 5 9H2v6h3l6 5zM16 9l6 6M22 9l-6 6"/>',
  fullscreen:'<path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/>',
  settings:'<circle cx="12" cy="12" r="3.6"/><path d="m10 2-.6 2.2-2 .9-2.1-1.2-2.4 2.6 1.3 2.1-.8 1.8L1.5 11v3l2.3.8.7 1.7-1 2 2.6 2.3 2.1-1.1 1.6.6.7 2h3.3l.6-2.1 1.9-.8 2 1 2.5-2.5-1.1-2 .8-1.8 2-.6V10l-2.1-.6-.9-1.9 1.1-2-2.5-2.3-1.9 1-1.9-.7-.7-1.5Z"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  sunrise:'<path d="M2 17h20M6 21h12M7 17a5 5 0 0 1 10 0M12 9V2m-3 3 3-3 3 3M4 9l2 2M18 11l2-2M2 13l1.5.6m17 0L22 13"/>',
  sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2.4 2.4M17.6 17.6 20 20M4 20l2.4-2.4M17.6 6.4 20 4"/>',
  sunset:'<path d="M2 16h20M5 19h14M8 22h8M6 16a6 6 0 0 1 12 0M12 3v4M4 7l2 2M18 9l2-2M2 12l1.5.6m17 0L22 12"/>',
  moon:'<path d="M20.8 14A9.2 9.2 0 1 1 10 3.2 7.85 7.85 0 0 0 20.8 14Z"/><path d="M17 2v6M14 5h6M20 9v2m-1-1h2"/>',
  camera:'<path d="M2 8Q2 6 4 6h4l2-3h4l2 3h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2Z"/><circle cx="12" cy="12.8" r="4.25"/>',
  pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',
  play:'<path d="m6 3 14 9-14 9Z"/>',
  prev:'<path d="m15 5-7 7 7 7"/>',
  next:'<path d="m9 5 7 7-7 7"/>',
  hide:'<path d="M2 12q10-15 20 0-10 15-20 0ZM3 3l18 18"/><circle cx="12" cy="12" r="3"/>',
  fly:'<path d="M12 20q0-9 10-15-2 10-10 15ZM12 20Q12 11 2 5q2 10 10 15Z"/>',
  view:'<path d="M2 12q10-15 20 0-10 15-20 0Z"/><circle cx="12" cy="12" r="3"/>',
}
export const icon=(key:string)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[key]}</svg>`
const tool=(id:string,key:string,name:string)=>`<button type="button" id="${id}" title="${name}" aria-label="${name}">${icon(key)}</button>`
const seal=`<svg class="seal" viewBox="0 0 260 110" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <linearGradient id="jewel" x2=".7" y2="1"><stop stop-color="#fafffb"/><stop offset=".36" stop-color="#86fff7"/><stop offset="1" stop-color="#167ca4"/></linearGradient>
    <g id="wing" fill="currentColor">
      <path d="M111 46C92 33 60 42 18 21Q33 39 78 42L97 44Q77 45 60 44 87 48 102 52Z"/>
      <path d="M104 54Q69 47 38 43Q60 57 91 56L102 58Z"/>
      <path d="M103 60 60 56Q77 66 104 63ZM107 65 79 65Q92 72 109 68Z"/>
      <path d="m105 70-14 5q10 1 20-5ZM76 33l-15-7 29 7ZM45 28 14 14l12 10Z"/>
      <path d="M40 10q22 15 60 22" fill="none" stroke="currentColor" stroke-width=".9"/>
    </g>
  </defs>
  <g stroke="currentColor"><circle cx="130" cy="51" r="35" stroke-dasharray="1 4"/><circle cx="130" cy="51" r="30" stroke-width=".8"/>
  <path d="M130 11 151 51 130 91 109 51Z" stroke-width="1.5"/>
  <path d="M130 25 143 50 130 75 117 50Z" fill="url(#jewel)" stroke-width="1.7"/><path d="m130 25-3 25 3 25 4-25ZM117 50h26" stroke-width=".8"/></g>
  <use href="#wing"/><use href="#wing" transform="translate(260 0) scale(-1 1)"/>
  <path fill="currentColor" d="m130 0 2 7 5 1-5 2-2 7-2-7-5-2 5-1ZM130 87l2 9 5 1-5 2-2 8-2-8-5-2 5-1Z"/>
</svg>`
export const times=['柔和清晨','晴朗午后','梦幻黄昏','宁静星夜']
export const el=<T extends HTMLElement=HTMLElement>(id:string)=>document.getElementById(id) as T
export function layout(){
  el('interface').innerHTML=`
  <section id="title">
    ${seal}
    <h1>LAPUTA</h1>
    <div class="subtitle"><i></i>THE LOST KINGDOM<i></i></div>
    <button id="storyStart"><span>开始冒险</span></button>
    <div id="titleLinks"><button id="enter">${icon('fly')}自由探索</button><i></i>
    <button id="recap">${icon('play')}剧情回顾</button><i></i>
    <button id="options">${icon('settings')}设置</button></div>
    <nav id="projectLinks" aria-label="项目资源">
      <a href="https://github.com/Grente/SkyCityGame" target="_blank" rel="noopener noreferrer"
        title="在新标签页查看 GitHub 项目源码">${icon('code')}项目源码${icon('external')}</a>
      <a href="https://github.com/Grente/SkyCityGame/blob/main/docs/PRD.md" target="_blank" rel="noopener noreferrer"
        title="在新标签页查看游戏开发提示词">${icon('document')}提示词${icon('external')}</a>
    </nav>
  </section>
  <section id="story" aria-label="剧情模式">
    <button id="storyExit" aria-label="返回标题">${icon('prev')}<span>返回标题</span></button>
    <nav id="chapters" aria-label="选择章节">
      ${['I','II','III','IV'].map((n,i)=>`<button id="chapter${i}">${n}</button>`).join('<i></i>')}
    </nav>
    <div id="caption">
      <div id="passage" aria-live="polite" aria-atomic="true">
        <div id="chapterName"></div>
        <h2 id="storyTitle"></h2>
        <p id="storyText"></p>
      </div>
      <button id="storyNext"><kbd>E</kbd><span id="storyAction"></span>${icon('next')}</button>
    </div>
  </section>
  <div id="tools">
    <button id="collection" aria-label="彩蛋图鉴" title="彩蛋图鉴">${icon('star')}<span id="secretCount"></span></button>
    ${tool('photo','camera','摄影模式 P')}${tool('options2','settings','设置与暂停 Esc')}
  </div>
  <div id="audio"><button id="sound"></button><i></i>${tool('full','fullscreen','切换全屏')}</div>
  <div id="time">${['sunrise','sun','sunset','moon'].map((key,i)=>tool('time'+i,key,times[i]+' · '+(i+1))).join('<i></i>')}</div>
  <aside id="expedition">
    <button id="minimap" title="打开全图传送 · Tab" aria-label="打开全图传送">
      <span id="lens"><img id="tile" alt="">
        <svg viewBox="0 0 200 200" id="compassRose" aria-hidden="true">
          <path id="smallRoute"/><circle cx="100" cy="100" r="94" stroke-dasharray="1 8.84" stroke-width="4" fill="none" stroke="#fff9dcab"/>
        </svg>
        <i id="miniGoal"></i><i id="miniSelf" class="you"></i>
      </span>
      <b class="magnetic">N</b><span class="mapLink">${icon('map')}全图</span>
    </button>
    <button id="taskCard" title="打开任务手册" aria-label="查看任务和路线">
      <span class="taskHead"><span id="taskName"></span><span id="stepCount"></span></span>
      <strong id="goalTitle"></strong>
      <span id="goalHint"></span>
      <span class="direction">${icon('compass')}<span id="distance"></span>${icon('next')}</span>
    </button>
  </aside>
  <div id="beacon"><span id="beaconRange"></span><i></i></div>
  <aside id="controls">
    <div id="shortcuts">
      <span><kbd>WASD</kbd>移动</span><span><kbd>拖动</kbd>环视</span>
      <button id="quickFly"><kbd>F</kbd><span>飞行</span></button>
      <button id="quickJump"><kbd>空格</kbd><span>跳跃</span></button>
      <button id="quickUse"><kbd>E</kbd>互动</button><button id="quickView"><kbd>C</kbd>视角</button>
    </div>
    <button id="how" aria-label="如何控制" aria-controls="howPanel" aria-expanded="false">${icon('keyboard')}如何控制 ${icon('next')}</button>
    <div id="howPanel" hidden>
      <strong>操作指南</strong>${tool('closeHow','close','收起操作指南')}
      <div id="guideLines"></div>
      <p>点击左上角小地图，可传送到岛上任意地点。</p>
    </div>
  </aside>
  <button id="action"></button>
  <div id="flight">空中飞行　 Space 上升　 Q 下降　 F 着陆</div>
  <div id="notice" role="status"></div>
  <div id="memory" role="status"></div>
  <div id="finale" hidden>
    <div id="skyFade"></div>
    <div id="finaleText">
      <div class="subtitle"><i></i>四章完成<i></i></div>
      <strong>愿你一路顺风</strong>
    </div>
    <button id="leaveFinale" type="button">继续探索 ${icon('next')}</button>
  </div>
  <dialog id="atlas" aria-label="全图传送">
    <div id="mapLayout">
      <div id="islandChart" title="点击岛面传送">
        <img id="chartImage" alt="天空之城全图，北方朝上" draggable="false">
        <svg id="course" viewBox="0 0 530 530" aria-hidden="true"><path id="fullRoute"/></svg>
        <div id="landmarks"></div><div id="pins"></div>
        <button id="searchZone" hidden aria-label="传送到彩蛋搜索区域"></button>
        <i id="onMap" class="you"></i><b class="magnetic">N</b>
        <span id="mapFeedback" role="status">点击岛面或地标传送</span>
      </div>
      <div id="mapBook">
        <header><span>天空之城</span>${tool('closeAtlas','close','关闭地图')}</header>
        <nav id="sheets">${['全图传送','章节任务','彩蛋图鉴'].map((name,i)=>`<button id="sheet${i}">${name}</button>`).join('')}</nav>
        <section id="pageNotes" tabindex="-1"></section>
      </div>
    </div>
  </dialog>
  <nav id="film">
    ${tool('back','prev','上一镜头 ←')}
    <select id="shots" aria-label="摄影路线">${shots.map((s,i)=>`<option value="${i}">${i+1}　${s}</option>`).join('')}</select>
    ${tool('forward','next','下一镜头 →')}<i></i>
    ${tool('freeze','pause','播放或暂停 空格')}${tool('snap','camera','保存画面 K')}${tool('hide','hide','隐藏界面 H')}${tool('exit','close','退出摄影 Esc')}
  </nav>
  <div id="touch"><div id="stick"><i></i></div><div id="pad">
    ${tool('switch','view','切换视角')}${tool('wings','fly','飞行或降落')}<button id="up" aria-label="跳跃或上升">↑</button><button id="down" aria-label="下降">↓</button>
  </div></div>
  <dialog id="panel">
    <form method="dialog">
      ${tool('dismiss','close','关闭设置')}
      <header>SETTINGS</header>
      <div class="row"><label>画面质量</label><div id="levels">${['低','中','高'].map((s,i)=>`<button type="button" id="level${i}">${s}</button>`).join('')}</div></div>
      ${[['volume','总音量'],['musicVolume','背景音乐']].map(([id,name])=>
        `<div class="row mixer"><label for="${id}">${name}</label><output for="${id}" id="${id}Readout"></output><input id="${id}" type="range" min="0" max="100" step="1"></div>`).join('')}
      <div class="row"><label for="sense">视角灵敏度</label><input id="sense" type="range" min="25" max="200" step="5"></div>
      <h2>操作指南</h2>
      <dl>
        <dt>Tab · ?</dt><dd>全图传送 · 如何控制</dd>
        <dt>W A S D · Shift</dt><dd>移动 · 加速</dd>
        <dt>鼠标拖动 · C</dt><dd>环视 · 切换视角</dd>
        <dt>Space · E</dt><dd>跳跃 · 互动</dd>
        <dt>F · Space / Q</dt><dd>飞行 · 上升 / 下降</dd>
        <dt>1 – 4 · H</dt><dd>时间 · 隐藏界面</dd>
        <dt>P · K</dt><dd>摄影模式 · 截图</dd>
        <dt>Esc</dt><dd>暂停或返回</dd>
      </dl>
      <div id="return">
        <button id="respawn" type="button">回到花园</button>
        <button id="restart" type="button">重新开始游戏</button>
        <button id="home" type="button">返回标题</button>
      </div>
      <button id="done">完成</button>
    </form>
  </dialog>
  <dialog id="restartDialog" aria-labelledby="restartTitle" aria-describedby="restartHint">
    <header id="restartTitle">重新开始游戏？</header>
    <p id="restartHint">将从第一章重新出发，清空全部章节进度和已收集的彩蛋。音量和画面设置会保留。</p>
    <div><button id="cancelReset" autofocus>取消</button><button id="confirmReset">确认重新开始</button></div>
  </dialog>`
}
