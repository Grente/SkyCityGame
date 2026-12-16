# 资源清单

项目用「日轮、翼纹、风之心」构成原创视觉系统。三维模型及其动画在页面加载时由代码生成，环境声由 Web Audio 合成。应用不请求外部模型、声音或远程字体。

|资源|实现与来源|可替换项|
|---|---|---|
|地表、岩体、根须、浮石|src/world/World.ts 与 Island.ts，径向网格、顶点色、实例化石块及曲线|高细节风化岩壁|
|穹顶、窗饰、拱券、石雕、桥、喷泉及晶体|src/buildings 下的轮廓旋转、拼接面、拱形网格与程序纹理|室内浮雕、门厅家具|
|森林、树冠、草甸、花朵|src/nature 下的分枝曲面、程序绘制叶片、实例化植株及摆动着色器|近距离叶片和细枝|
|机械园丁|src/characters 下的分节曲面、铸铜材质、花草、关节组和递花动作。Traveler 只维护镜头、移动与碰撞|近景表面细节|
|四章剧情|src/story 下的矿镇、列车、飞行石、旧照片、矿井、飞艇、风暴、空中庭园和滑翔机。照片取自项目内的浮岛场景|镜头运动与字幕时长|
|天空、云海、鸟群|src/world/Atmosphere.ts、Birds.ts、Flights.ts 和 scripts/clouds.mjs，噪声密度场与光照预计算，生成 public/clouds 下 5 张 RGBA 图|可用更高采样率重算|
|水院与分层拱廊|src/world/Courts.ts、src/buildings/WaterGardens.ts 与 Terraces.ts，共享水池尺寸与位置，按弧线生成石阶和柱廊|池岸植物与石雕|
|湖面、水花、溪流和瀑布|src/world/Water.ts 的 GLSL、反射渲染目标、弯曲水幕及粒子|更精细的折射与水下植被|
|风、林叶、水流、鸟、脚步、钟声和机械低鸣|src/audio/Ambience.ts，噪声滤波、振荡器和包络|有授权的实地录音|
|背景音乐|《伴随着你》（久石让作曲）的钢琴与弦乐编配，用 scripts/render_theme.py 合成，存为 public/music/sky-theme.mp3|可替换为有授权的录音|
|开场和任务字幕|src/audio/narration.json 保存开场和 13 个任务的文字。游戏全程无语音|字幕文案与停留时间|
|飞艇和栈桥|src/story/Voyage.ts、src/quest/Props.ts、src/buildings/AirshipPier.ts 生成飞艇、木栈桥和登船跳板|泊位和升空路线|
|彩蛋收藏|src/world/Secrets.ts、Keepsakes.ts 和 Relics.ts 生成十件收藏及动画，老相机的取景画面来自游戏实时渲染|小物件、谱子与谜题|
|页面图标及徽记|src/ui/Interface.ts 及 public/mark.svg，手写 SVG|无|
|英文字体|@fontsource/cinzel 5.2.6，拉丁字重 500、600，[SIL OFL 1.1](../../public/licenses/Cinzel.txt)|中文采用本机字体|
|渲染引擎与附加组件|three 0.180.0，含 Reflector、EffectComposer、BufferGeometryUtils 等，[MIT](../../public/licenses/Three.txt)|无|

[本地参考图及官网资料](REFERENCE_INDEX.md)仅用于研究。没有把用户的参考图、电影原声录音、角色模型或游戏资源打包进 dist。当前没有外部 glTF 资产，因此未加载 GLTFLoader。

单页离线版只内嵌一段配乐。重新合成配乐需 Python、NumPy、SciPy 及带 libmp3lame 的 FFmpeg。
