# LAPUTA · The Lost Kingdom

跟随《天空之城》的故事走过四章，或直接进入浮岛，从花园飞到树根下。场景、园丁、风动植物和水面在本机实时生成。玩家始终隐身，走路、飞行、换视角和拍照都不会出现人物、翅膀或人影。

![启动画面](docs/screenshots/title.jpg)

## 启动

直接体验可双击 [dist/sky-city.html](dist/sky-city.html)。页面已内嵌代码、字体、云层和配乐，离线可用。有构建产物时，双击项目根目录或 dist 中的 index.html 也会打开离线版。

需要支持 WebGL 2 的桌面浏览器，建议开启硬件加速。开发用 Node.js 24 和 npm 11。按锁文件安装依赖后启动 Vite。

```sh
npm ci
npm run dev
```

在浏览器打开终端打印的本地地址，默认是 [http://localhost:5173/](http://localhost:5173/)。点 **开始冒险** 或按 Enter 进入第一章。有存档时，点 **继续冒险** 回到当前目标附近。音频在首次操作后启用。若帧率偏低，在设置里切到低画质。

配乐采用《伴随着你》的钢琴与弦乐编配，约 91 秒循环一次。按 Esc 打开[设置](docs/screenshots/settings.jpg)，可分别调整总音量和背景音乐。音乐默认 20%，重要互动时会自动变轻，之后渐渐恢复。全程保留中文字幕、乐音和环境声，没有语音播报。

运行 `npm run build` 进行类型检查和生产构建。运行 `npm run preview` 预览 `dist`。静态托管时将 dist 内容部署在站点根目录，需使用 HTTP 服务。

## 四章任务

![南庭花园的任务与操作提示](docs/screenshots/world-start.jpg)

左上角小地图的白箭头指示朝向，金色菱形标出目标。地图下方显示当前章节、步骤、目标和距离。第一步沿石路向北走，靠近左侧发光的蓝色吊坠，按 **E** 或点画面下方的金色按钮拾取。随后按光点引导，先去西侧花丛找照片，再回到石门东边点亮矿石。

四章共 13 步。第二章开始时，沿南庭石路向南走到岛缘的木栈桥。约 50 米长的飞艇停靠在桥外，沿跳板走近后可按 **E** 启程。飞艇升空时，你仍能在栈桥上自由转身，沿指引向北穿过石门。

|章节|目标|
|---|---|
|一 · 从天而降的少女|拾起飞行石、查看照片、点亮矿石|
|二 · 要塞与风暴|[登上朵拉的飞艇](docs/screenshots/chapter-2.jpg)、循光营救、沿桥依次穿过[三道风环](docs/screenshots/wind-gates.jpg)|
|三 · 云上的庭园|移开滑翔机、接过园丁的花、在碑前献花|
|四 · 最后的咒语|解开绳结、夺回飞行石、前往大树、在南岸栈桥让滑翔机起飞|

第四章在树下念完咒语后，可按 **E** 或点击「乘风前往南岸栈桥」，也可以沿光点步行过桥。[任务对白](docs/screenshots/pier-dialogue.jpg)在画面中间偏上。站在栈桥上再次互动，镜头会跟随[滑翔机起飞](docs/screenshots/pier-launch.jpg)，再转向极光下的浮岛。

点小地图或按 **Tab** 打开[全图传送](docs/screenshots/atlas-keyboard.jpg)。可点岛面、十个地标或“传送到任务附近”。遇到障碍会寻找附近可站立的位置。风环需要步行或飞行穿过，其余任务在到达后互动完成。

点击任务卡打开手册，查看各章目标、已完成事件，或暂停指引。从 **自由探索** 进入时也能在手册里开启指引。通关后天空渐暗，镜头拉远至[极光下的全岛](docs/screenshots/aurora.jpg)。点「继续探索」或按移动键即可提前回到原地。通关后按 **4** 可再次切到极光之夜。在**自由探索**中，点小地图，选择「南岸栈桥」可以随时回到飞艇旁，不影响章节存档。

每完成一步或穿过一道风环都会在当前浏览器本地保存进度。按 **Esc → 重新开始游戏**，或在通关后的第四章手册中重开，都会先显示[重开确认框](docs/screenshots/restart.jpg)。确认后从第一章花园起点重新出发，章节、风环进度和十个彩蛋全部清零，音量、画质和灵敏度保留。选择「回到花园」可保留进度。不同网址与离线文件的存档通常相互独立。浏览器禁用本地存储时，进度只保留到当前页面关闭。

## 彩蛋图鉴

右上角的星星记录十件收藏。点未发现条目旁的「看范围」在地图上圈出搜索区域，点金圈或「去附近」传送，再往前走几步寻找星光。发现后可点「重访」再玩。原有的风车、锦鲤、热气球、星轨和猫头鹰保留一次互动的玩法。

后五件收藏各有一项挑战。用画面上的按钮或数字键操作，按 **Esc** 可以退出，完成后才会计入收藏。

|收藏|互动|
|---|---|
|[矿镇的晨号](docs/screenshots/puzzle-bugle.jpg)|照着音谱吹奏，唤醒白鸽|
|矿洞里的星河|切换相互联动的晶石，让三颗同时发光|
|[父亲的底片](docs/screenshots/camera-sharp.jpg)|拉近或推远镜头，等取景框变绿再按快门|
|飞艇上的晚餐|照着食谱依次下锅|
|龙之巢的风向仪|指针进入绿色区域时按 **E** 或点「锁定风向」，连续校准两次|

## 剧情回顾

在标题页点 **剧情回顾**，可按 **E**、**空格**、**Enter** 或画面下方按钮翻看 13 段剧情。点顶部的 I 至 IV 可跳章。按 Esc 或看完结局返回标题。回顾不改变任务进度。

|章节|剧情画面|
|---|---|
|一 · 从天而降的少女|[矿镇上空的飞行石](docs/screenshots/story1-1.jpg)、[巴鲁父亲的照片](docs/screenshots/story1-2.jpg)、[矿井](docs/screenshots/story1-3.jpg)|
|二 · 要塞与风暴|[要塞](docs/screenshots/story2-1.jpg)、[指路的光](docs/screenshots/story2-2.jpg)、[龙之巢](docs/screenshots/story2-3.jpg)|
|三 · 云上的庭园|[穿过云墙](docs/screenshots/story3-1.jpg)、[园丁](docs/screenshots/story3-2.jpg)、[接过鲜花](docs/screenshots/story3-3.jpg)|
|四 · 最后的咒语|[中枢](docs/screenshots/story4-1.jpg)、[飞行石](docs/screenshots/story4-2.jpg)、[庭园升空](docs/screenshots/story4-3.jpg)、[告别](docs/screenshots/story4-4.jpg)|

回顾以文字概述希达与巴鲁的经历，搭配原创三维布景。

## 自由探索

从[全岛俯视图](docs/screenshots/above.jpg)能看到三层城墙、两道断开的引水渠和向东伸展的榕树。打开全图，选[西庭水院](docs/screenshots/west.jpg)或[东庭水院](docs/screenshots/east.jpg)即可到达池边。两院各有两座圆池、一座长池，南庭石路东侧另有一座弧廊圆池。长桥上方能看到[水鸟掠过](docs/screenshots/birds.jpg)，低云会间歇地穿过拱廊和树冠。

|操作|按键|
|---|---|
|查看操作指南、打开全图|左下角“如何控制”或 ?、左上角地图或 Tab|
|移动、加速、跳跃|WASD、Shift、Space|
|环视、切换第一人称或远距视角|按住鼠标拖动、C|
|切换飞行、上升、下降|F、Space、Q|
|与最近的地标互动|靠近后按 E，或点击出现的提示|
|清晨、午后、黄昏、星夜|1、2、3、4，或右下角图标|
|摄影、换镜、暂停镜头|P、左右方向键、Space|
|摄影构图|拖动调整角度，滚轮调整焦距|
|隐藏或恢复界面、保存无界面的 PNG|H、K。隐藏后也可点击画布恢复|
|静音、暂停或返回|M、Esc|

[触屏](docs/screenshots/mobile-world.jpg)提供左侧摇杆、拖动环视和右侧切换视角、飞行、升降按钮。画质、音量和灵敏度保存在浏览器本地。

- 沿花径向前，左侧有风铃花和日轮石像。穿过石门，走到拱桥中间俯瞰湖泊。过桥后左边是喷泉，右边是守望者。
- 直行进入穹顶大厅。与晶体互动后，退后几步，向侧面绕开基座，再从大厅北门走到树根。主路全程不需要飞行。
- 飞行时沿视线前进。绕到岛外可从下方观察拱廊、根系与三条瀑布。离开岛沿后会自动滑翔。飞离水面时水声逐渐消失，高空能听到轻风与鸟鸣。迷路可按 Esc 选择「回到花园」。
- 摄影模式会暂停移动，提供八条镜头路线。暂停镜头后水流与植被仍会运动。按 P 或 Esc 回到原位置。

## 工程和验证

- `src/world` 管理地形采样、碰撞登记、天空、昼夜、飞行镜头、湖面反射与瀑布。世界单位为米，Y 向上，北为 −Z。
- `src/buildings` 与 `src/nature` 负责城市、桥梁、室内、树木和草甸。静态建筑按区域合并，植物按距离选择细节。三个画质档位控制像素比、植物、阴影、粒子、云层和后处理。
- `src/story/Story.ts` 定义四章文案、动作和镜头。矿镇、矿井、飞艇和升空庭园在首次进入对应段落时生成，重播时复用。纪念照由浮岛实时渲染而成。
- `src/characters` 负责移动、守卫和碰撞。`src/audio` 用 Web Audio 合成环境声和互动音效，混合配乐与提示音。`src/ui` 与 `src/main.ts` 负责菜单、输入和资源释放。
- `src/quest` 管理章节进度、任务道具和路线光点。`src/ui/Cartography.ts` 绘制岛图，`src/ui/Atlas.ts` 负责地图定位、传送和手册。`src/world/Secrets.ts` 负责十个彩蛋，`src/world/Puzzles.ts` 和 `src/ui/PuzzleView.ts` 负责五项挑战。
- `python scripts/verify_quests.py --url dist/sky-city.html` 离线检查四章、续玩和十个彩蛋。`verify_atlas.py` 检查地图、重玩、操作指南和小屏布局，`verify_story.py` 检查剧情回顾。省略 `--url` 时连接本地开发服务。
- `node scripts/verify_route.mjs` 检查全程步行路线，`node scripts/verify_teleport.mjs` 检查传送落点，`node scripts/verify_launch.mjs` 检查滑翔机碰撞和跟拍构图，`node scripts/check_secrets.mjs` 检查彩蛋互动及保存。
- `node scripts/check_birds.mjs` 采样飞行路线。`node scripts/check_altitude.mjs` 检查飞行环境声，`python scripts/verify_finale.py` 检查离线通关、极光镜头及重新开始。`python scripts/verify_music.py --url dist/sky-city.html` 和 `python scripts/verify_narration.py --url dist/sky-city.html` 检查离线配乐、开场及任务字幕、提示音与语音禁用状态。
- 云素材已随项目提供。只有重新生成时才需要执行 `node scripts/clouds.mjs`。
- 开发服务运行期间，可用装有 Python Playwright 和 Edge 的 Windows 电脑执行 `python scripts/verify.py`。测试将浏览器截图和性能数字写入 `.qa/check`。需要开发版的只读帧统计，不能直接对生产预览执行。

[参考图索引](docs/reference/REFERENCE_INDEX.md) · [视觉方向](docs/design/VISUAL_DIRECTION.md) · [资产与来源](docs/reference/ASSETS.md) · [实测记录、截图和限制](docs/development/VALIDATION.md)

## 已知边界

可进入的主体建筑是中央穹顶大厅。外围塔楼以外观为主。地形、桥拱、柱廊、岩壁、树干和园丁手臂均设有碰撞，细枝、草叶及部分装饰仍可穿过。湖面支持贴水移动，未提供潜水模式。低画质用环境色替代实时倒影。触屏采用浏览器模拟检查横屏与竖屏布局。
