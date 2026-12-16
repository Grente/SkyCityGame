# 实测与交付记录

2026 年 12 月 16 日，在本机使用 Python Playwright 驱动无头 Microsoft Edge 159.0.4402.55，WebGL 2 渲染器为 ANGLE / Intel UHD Graphics 630 / Direct3D 11。桌面分辨率 1280 × 720，设备像素比 1。项目安装依赖后在本地运行，另做了离线文件测试。

## 帧时间

每项在切换画质后等待 1.1 秒，丢弃第一个采样，统计接下来的 100 个渲染帧。平均 FPS 为帧数除以总时间。帧时间来自 requestAnimationFrame，绘制调用和三角形数取每次渲染的 renderer.info 中位数，包含该帧启用的阴影、反射和后处理。测试点为标题画面和角色静止在花园起点。数据不代表整条路线的最低帧率。这组数据采自水院版本，早于通关极光、高空音效、南岸栈桥和互动彩蛋调整。未单独测量极光时的帧率。

|场景|平均 FPS|帧时中位数 ms|帧时 P95 ms|绘制调用|三角形|
|---|---:|---:|---:|---:|---:|
|标题 · 中|30.3|35.0|53.8|150|619,568|
|自由探索花园 · 低|33.8|34.7|35.5|118|589,110|
|自由探索花园 · 中|22.1|51.8|68.6|160|726,659|
|自由探索花园 · 高|16.2|53.1|103.5|191|807,354|

[原始统计摘要](metrics.json) · [测试脚本](../../scripts/verify.py)。低档把绘图缓冲区缩至 80%，关闭多重采样、实时反射和全屏后处理。高档增加阴影、植被与高光采样，本机在高档会有帧时间波动。需要稳定流畅时推荐低档。

## 功能检查

|范围|实测结果|
|---|---|
|工程|TypeScript 类型检查和 Vite 生产构建通过。入口包含 Three.js，约 776 kB，gzip 约 241 kB，触发 Vite 的 500 kB 提醒。单页离线版约 3.25 MB，内嵌一段配乐，无语音资源。|
|启动|浏览器断网时分别从项目根目录及 dist 中的 index.html 打开，均自动转入 dist/sky-city.html，可点击“开始冒险”进入第一章，无控制台错误。|
|四章任务|[离线任务测试](quest-report.json)使用[浏览器脚本](../../scripts/verify_quests.py)检查远处按 E 不推进、地图传送、互动按钮和 E 交替推进、穿过三道风环、第一道后刷新续玩、通关后继续探索和收集十件彩蛋。第二章从南岸栈桥走到登船处按 E，另检查了晨号答错、取消重试、相机合焦和风向仪两次锁定。|
|全图与手册|[离线手册测试](atlas-report.json)覆盖操作指南、任务追踪开关、含东西两座水院与南岸栈桥的十处快速传送、彩蛋搜索区域、岛外落点拒绝、摄影返回、彩蛋重访、取消重开和确认重开。详见[测试脚本](../../scripts/verify_atlas.py)。|
|剧情回顾|[离线回顾测试](story-report.json)以 E 和点击交替走完 13 个节点，回到标题，再测试跳转四章和重新开始。详见[测试脚本](../../scripts/verify_story.py)。|
|本机直接运行|在浏览器离线模式用 file URL 打开 dist/sky-city.html，确认首页、移动视角、飞行、摄影、切镜、暂停、隐藏与恢复界面、回标题和时间选择可用。未出现外部网络请求或控制台错误。|
|花园至宫殿|选择自由探索，轻按空格能离地、回到路面。切到远距视角后沿中轴跑过石门、桥、守卫与大厅，按 E 检查石门、守卫及能量核心的不同反馈。|
|宫殿与树下|从出生点 z = 178 步行到核心前 z ≈ −26，退至 z ≈ −22，向右平移约 7 米绕过基座，经北门到达 z ≈ −74.4，确认生命树响应。|
|飞行与相机|实际起飞至约 44 米、前进、降落和重生。另一次从岛缘向外飞到 z ≈ 381，按 Q 下降到 y ≈ −247，能从云隙观察根系和岛底。|
|时间与摄影|四组环境预设和八个自动镜头均已切换、截帧。摄影期间角色坐标保持不变。暂停后用 K 触发 PNG 下载并检查文件大小。未逐帧审查每个镜头的完整循环。|
|极光与重新开始|[通关脚本](../../scripts/verify_finale.py)在桌面和模拟手机上检查夜色、跳过镜头、自动返回、重开取消和确认。预先收集十个彩蛋，重开后刷新仍为 0/10，首章重新激活，保留音乐音量和画质设置。|
|环境声|自动化检测音频上下文为运行中，输出节点有非零波形。声音使用距离和时间调制。没有进行扬声器听感评测。|
|配乐和字幕|[配乐测试](music-report.json)验证约 91.43 秒的循环音源、默认 20% 音量、提示音压低音乐、静音与保存。[无语音测试](narration-report.json)在保留旧版音量设置的情况下检查开场和第一章。只解码一段循环配乐，未触发语音合成或额外的媒体播放。另在四章任务中核对 13 个任务的字幕。|
|设置与生命周期|Esc 暂停、恢复、切换质量、返回花园和标题均已验证。主场景复用，关闭时释放纹理、渲染目标、阴影、几何、监听器与音频。未进行长时间显存压力测试。|
|小屏|模拟 390 × 844、320 × 568 和横屏 844 × 390 触屏，检查地图、传送和到达后的任务操作，另测 473 × 570 窄屏布局。未在实体手机上测帧率或多指手势。|

## 碰撞及运镜回归

在项目根目录通过 Node.js 24 运行以下脚本。移动脚本使用项目的控制器和实景，不需要浏览器。

|命令|本次检查|
|---|---|
|`node scripts/verify_route.mjs`|任务点分散至主路两侧后，键盘、摇杆和分级转向各以 10、30、60 fps 步行和冲刺，18 组均走完四章。模拟耗时 47.5 到 95.1 秒，不含玩家阅读和停留时间。未使用传送、飞行或跳跃。|
|`node scripts/verify_teleport.mjs`|459 个落点通过，包括七座水池和十处地标。两种视角下沿栈桥冲刺均停在末端护栏前，仍可登艇。第一人称和远距视角从东西水院传送点到池心的视线均未被碰撞体遮挡。360 个随机点击中有 128 个自动调整了落点。|
|`node scripts/check_secrets.mjs`|十个彩蛋的落点、步行接近、碰撞、互动、答错重试、退出、重复播放、收藏保存、重置后重新收集和本地存储不可用时的测试通过。|
|`node scripts/verify_movement.mjs`|10 组通过，包括低梁、贴墙斜飞、落地、倒悬岛底、动态岩块、远距镜头，以及冲刺穿越桥洞和水面净空。|
|`node scripts/check_buildings.mjs`|5 个桥洞可横穿，上升时受拱底阻挡。检查主路、核心两侧、拱门、外环引水道、塔尖和穹顶。487,428 个静态石构顶点在 4 厘米容差内由碰撞体或地面覆盖。顶点抽查无法证明所有面均完全密合。|
|`node scripts/check_guardian.mjs`|伸臂、收回、玩家挡在手前、重复触发和移开后恢复均通过。碰撞跟随肩、肘、手掌及花束移动。|
|`node scripts/check_altitude.mjs`|沿三条瀑布上升，流水声逐渐消失。在 175 米处检查风声与日夜鸟鸣，下降至水池和喷泉附近后水声恢复。|
|`node scripts/check_birds.mjs`|以每秒 20 次采样检查四群共 29 只鸟的飞行，200 秒内共 116,000 个位置。估算翼展包围球之间的最小净距为 0.53 米，与下方障碍的最小垂直净距为 1.54 米。|
|`node scripts/check_film.mjs`|按 8 条完整镜头周期采样 24,678 个位置。最小静态几何净距约 2.15 米。检查瀑布、生命树和园丁是否保持在指定镜头中心。|

相机检查基于静态三角面和采样位置，未逐像素判断透明材质。草叶、藤蔓、部分细枝和水雾保留可穿行效果。最终滑翔机逐渐隐入云层。

## 截图

|位置|画面|
|---|---|
|起始|[开场](../screenshots/title.jpg) · [竖屏](../screenshots/mobile.jpg) · [花园](../screenshots/garden.jpg)|
|水院与天空|[全岛俯视](../screenshots/above.jpg) · [西庭](../screenshots/west.jpg) · [东庭](../screenshots/east.jpg) · [西庭落点](../screenshots/visit-west.jpg) · [东庭落点](../screenshots/visit-east.jpg) · [桥上飞鸟](../screenshots/birds.jpg) · [音乐设置](../screenshots/settings.jpg) · [剧情字幕](../screenshots/chapter-2.jpg)|
|冒险|[小地图与任务](../screenshots/world-start.jpg) · [全图传送](../screenshots/atlas-keyboard.jpg) · [操作指南](../screenshots/desktop-help.jpg) · [南岸飞艇](../screenshots/chapter-2.jpg) · [风环](../screenshots/wind-gates.jpg) · [手机视图](../screenshots/mobile-world.jpg) · [矿镇的晨号](../screenshots/puzzle-bugle.jpg) · [老相机](../screenshots/camera-sharp.jpg) · [彩蛋图鉴，含剧透](../screenshots/atlas-collected.jpg)|
|结局|[通关极光](../screenshots/aurora.jpg) · [竖屏](../screenshots/aurora-mobile.jpg) · [重开确认](../screenshots/restart.jpg)|
|剧情|[旧照片](../screenshots/story1-2.jpg) · [矿井](../screenshots/story1-3.jpg) · [风暴](../screenshots/story2-3.jpg) · [园丁递花](../screenshots/story3-3.jpg) · [升空](../screenshots/story4-4.jpg)|
|隐身与触控|[地面远距](../screenshots/garden-far.jpg) · [飞行远距](../screenshots/flight-far.jpg) · [触屏剧情](../screenshots/story-mobile-start.jpg) · [竖屏园丁](../screenshots/story-mobile-guardian.jpg)|
|探索|[飞行](../screenshots/wings.jpg) · [桥上](../screenshots/bridge.jpg) · [核心](../screenshots/palace.jpg) · [树下互动](../screenshots/tree.jpg) · [岛底](../screenshots/beneath.jpg)|
|时间|[清晨](../screenshots/weather1.jpg) · [黄昏](../screenshots/weather3.jpg) · [星夜](../screenshots/weather4.jpg)|
|自动镜头|[环岛](../screenshots/film1.jpg) · [俯瞰](../screenshots/film2.jpg) · [穹顶](../screenshots/film3.jpg) · [瀑布](../screenshots/film4.jpg) · [生命之树](../screenshots/film5.jpg) · [守卫](../screenshots/film6.jpg) · [穿廊](../screenshots/film7.jpg) · [远景](../screenshots/film8.jpg)|

## 限制与尚未实现的细节

- 当前可进入的主要内景为中央穹顶大厅，晶体与座椅在同一空间。外围铜顶塔没有独立内景，尚未制作可登楼的二层走廊。
- 岛形和美术采用原创程序几何。近看部分树叶可见交错叶片，树干、穹顶、岩体和悬廊使用简化碰撞。极端镜头可能穿过枝叶、翼饰或凸出碎石。未覆盖全部飞行轨迹。
- 云层采用有自阴影的多层面片和天空着色器，穿行时近层渐隐。湖水用低频更新的平面反射，低画质和远距离用环境近似，水下表现较简单。植被和光束为风动与透光近似。
- 测试迭代中修正了角色背饰穿插、跳跃漏键、Esc 触发后立即关闭设置、晨昏雾过重和远处不必要的水面反射。
