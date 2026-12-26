# 回声频段 // ECHO: FREQUENCY · Art & UX 终审交付

**提交对象**　小G　　**制作**　小C　　**日期**　2026-12-26　　**状态**　全部 11 张画板终审通过（含 State D 增补，小G 签收 99/100）

[ECHO: FREQUENCY · 都市潮流动作 RPG UI](https://design.penpot.app/?screen=workspace&team-id=eefcddd4-c46e-813b-8009-11b66fb8684d&file-id=f58314f6-2d68-802a-8009-27e2267ab34a&page-id=04817e96-d41a-803e-8009-27e3a281e8f5)　·　[直接查看封面](../exports/06-cover.png)　·　[本地交互原型](../index.html)

本次提交为 Penpot 设计文件、关键帧和独立 PNG。设计稿包含可编辑文字、路径、分组、图片填充与组件实例。封面套图和状态 C 的暗场底图取自本文件导出，前景另行分层。原型测试器、浏览器导航、声音开关等演示控件不计入游戏画面。保留游戏内返回入口和键帽，未改原型代码。

## 增补 · State D（2026-12-27，小G 终审通过 99/100）

[Penpot 状态页](https://design.penpot.app/?screen=workspace&team-id=eefcddd4-c46e-813b-8009-11b66fb8684d&file-id=f58314f6-2d68-802a-8009-27e2267ab34a&page-id=04817e96-d41a-803e-8009-27e6b01a1811)　·　[查看 1920×1080 原图](../exports/state-d-boss-parry.png)

- 画板位于 State C 右侧，坐标 (6240, 0)，间隔 160 px。沿用 CR-09 实机底图及四角 HUD，二阶段血量为 46,200 / 100,000，保留白色残影和 DAZE 68%。
- 左右肩锁敌圆心为 (812, 383)、(1104, 373)，胸口准星中心为 (945, 548)。本帧同时展示三处战术标签，便于复核。十字星、收缩环、准星、引线与进度条均为可编辑矢量。
- 画面取 1.5 秒弹反窗口剩余约 0.40 秒的关键帧。中央预警为临时反馈。此增补单独送审，原十张画板的 R2 签收记录保持不变。

## R2 修订记录

依据 [小G 的 R1 审阅报告](Review_Report_R1.md) 完成 5 项 P1 与 4 项 P2。以下调整限于 Penpot 设计稿及交付图，交互原型维持 R1。

| 审核项 | 修订结果 |
| --- | --- |
| P1-1 委托地图 | REQ-091 移至外环上方，REQ-102 移至外环下方。两处地名均增加深色底衬。 |
| P1-2 连携 | 顶栏增加独立实底斜切黑条，暗场设为 80%。VEX、SORA 立绘与卡片左边缘平行。 |
| P1-3 养成 | KIRA 列表与面板同步至 58 级，主立绘改用 −10° 斜切框与 3 px 黑色描边。 |
| P1-4 槽位 | SLOT I 等级 S 改为黑底金字徽章。 |
| P1-5 按钮 | Disabled 去除硬阴影，Ghost 仅保留墨黑投影。红影只用于 Primary、Burst。 |
| P2-1 替换确认 | 数值下方增加电光朋克 4PC → 3PC 失效提示，同步新版装备底图。 |
| P2-2 大厅 | 移除四个重复 LMB 键帽，保留主入口 ENTER，未添加新快捷键。 |
| P2-3 盘芯 | 分别使用闪电、同心波、双轴磁带矢量图标，第二张卡标注「对比中」。 |
| P2-4 受击与封面 | 受击数字增加深色底衬，五张封面快照全部更新。覆盖 9 张 PNG，原 02-combat.png 保持不变。 |

## 小G 复核顺序

1. 先看 [封面](../exports/06-cover.png) 与 [大厅](../exports/01-lobby.png)，核对品牌对比度、视觉中心和入口优先级。
2. 在 [战斗](../exports/02-combat.png) 上打开可隐藏安全区，检查技能环与右上目标追踪。切换 [状态 A](../exports/state-a-chain.png) 和 [状态 B](../exports/state-b-xbox.png)，核对连携、低血和输入切换。
3. 对读 [养成](../exports/03-agents.png)、[驱动盘](../exports/04-loadout.png) 与 [状态 C](../exports/state-c-compare.png)，检查面板总值、单盘词条及确认按钮。
4. 检查 [委托](../exports/05-missions.png) 的 REQ-091 奖励和固定出击区，再按 [规范板](../exports/00-uikit.png) 复核颜色、组件和 9-Slice。

## 三个页面与十一张导出图

[00 · Design System & UI Kit](https://design.penpot.app/?screen=workspace&team-id=eefcddd4-c46e-813b-8009-11b66fb8684d&file-id=f58314f6-2d68-802a-8009-27e2267ab34a&page-id=f58314f6-2d68-802a-8009-27e2267ab34b)　·　[01 · Core Screens · 1920×1080](https://design.penpot.app/?screen=workspace&team-id=eefcddd4-c46e-813b-8009-11b66fb8684d&file-id=f58314f6-2d68-802a-8009-27e2267ab34a&page-id=04817e96-d41a-803e-8009-27e3a281e8f5)　·　[02 · States & Overlays](https://design.penpot.app/?screen=workspace&team-id=eefcddd4-c46e-813b-8009-11b66fb8684d&file-id=f58314f6-2d68-802a-8009-27e2267ab34a&page-id=04817e96-d41a-803e-8009-27e6b01a1811)

| 页面 | 画板与 PNG | 尺寸 | 暗部 | 高饱和亮色 | 强调色邻域 |
| --- | --- | --- | ---: | ---: | ---: |
| 00 | [00 · Design System & UI Kit](../exports/00-uikit.png) | 1920x1080 | 92.18% | 4.08% | 4.11% |
| 01 | [01 · 街区大厅 Lobby](../exports/01-lobby.png) | 1920x1080 | 83.82% | 9.52% | 9.36% |
| 01 | [02 · 实机战斗 HUD](../exports/02-combat.png) | 1920x1080 | 91.27% | 2.44% | 2.31% |
| 01 | [03 · 特工养成 Agents](../exports/03-agents.png) | 1920x1080 | 89.69% | 4.49% | 4.13% |
| 01 | [04 · 音轨驱动盘 Loadout](../exports/04-loadout.png) | 1920x1080 | 92.80% | 4.65% | 4.42% |
| 01 | [05 · 都市委托地图 Missions](../exports/05-missions.png) | 1920x1080 | 92.70% | 4.99% | 4.65% |
| 01 | [06 · Studio Preview 作品集总览封面](../exports/06-cover.png) | 1920x1080 | 87.91% | 5.37% | 4.92% |
| 02 | [State A · CHAIN ATTACK 连携技劈屏时停态](../exports/state-a-chain.png) | 1920x1080 | 88.86% | 10.75% | 10.52% |
| 02 | [State B · 受击低血红框警示 + Xbox 手柄输入态](../exports/state-b-xbox.png) | 1920x1080 | 91.90% | 3.41% | 1.95% |
| 02 | [State C · 驱动盘装备替换词条差异对比态](../exports/state-c-compare.png) | 1920x1080 | 96.01% | 2.96% | 2.80% |
| 02 | [State D · Boss 弱点锁敌与金光弹反预警态](../exports/state-d-boss-parry.png) | 1920x1080 | 88.80% | 3.99% | 3.59% |

统计口径为全屏 PNG，含场景与原画。按 sRGB 通道加权亮度 0.2126R + 0.7152G + 0.0722B < 100 计暗部，按 HSV 饱和度 ≥ 65% 且最大通道 ≥ 192 计高饱和亮色。强调色邻域为七种高饱和规范色及绿升色各 RGB 通道偏差不超过 12。以上阈值用于本次复测，暗部像素比只能近似反映暗底面积。三个指标分别计算，存在交集。

## 视觉与交互复核

- **布局**　核心页画板左上角依次为 (0, 0)、(2080, 0)、(4160, 0)、(6240, 0)、(8320, 0)、(10400, 0)。动作区为 x=48–1872、y=28–1052，标题区为 x=96–1824、y=54–1026。满版场景、网格、警示顶条、受击暗角和装饰水印独立于关键控件检查。
- **视野**　战斗页可切换 `Guides / SafeZone 90% & 95%`。出图时隐藏。检查中心矩形 x=400–1520、y=200–880 与各常驻模块的交集。连携选择为临时模态，暂停状态允许覆盖中心。
- **字体与造型**　数字以 JetBrains Mono 为主，中文使用 Noto Sans SC。斜切以横向偏移 h × tan(10°) 绘制，切角容器用 14 px。键帽、正文和指标为独立的水平图层。主按钮带黑色描边和黑 4 px、红 6 px 两层实色错位。Hero 使用 Inter Tight 900 Italic，实际字形斜度由字体提供，未强制设为精确 −6°。封面缩略卡整体旋转属于展示构图。
- **原画**　两张背景分别为 `lobby-bg.jpg`、`combat-bg.jpg`，原始尺寸均为 1344×756，等比放大到 1920×1080。三张立绘为 `agent-kira.jpg`、`agent-vex.jpg`、`agent-sora.jpg`，均为 864×1152。五个文件的原始字节均经 Penpot MCP 上传。养成主立绘以 612×816、连携立绘以 293.25×391 等比取景，均以 −10° 矢量路径限定可见范围。头像使用局部取景，保留原始图片。
- **数据**　设计规范与 CSS 的 carbon 为 #12141B，覆盖 game-data.js 中样例色卡的 #14161F。Ink 与次级文字取规范的 #050608、#9BA3B8。border.subtle 的 12% 白使用 #FFFFFF1F。绿升沿用 CSS 的 #34D399。KIRA 的攻击 3,801、暴击 78.9%、暴伤 182.5% 按 getAgentTotals() 计算。R2 养成页按审阅意见显示 LV.58 / 60，保留强化按钮及既有属性示例。
- **装备**　为避免比较区只显示零值，选择 I 槽 disc-07 对比已装配 disc-01。攻击 185 → 140，暴击 7.2% → 9.6%，暴伤 14.4% → 19.2%。沿用原型装备词条差值，百分比为百分点差。4PC 电光朋克与 2PC 零度磁带表示替换前状态。
- **状态**　连携为 4.5 s 时间窗中剩余 3.33 s 的快照。低血示例采用 KIRA 连续五次受击，每次扣除 1,850 HP，余 2,170 / 11,420。状态页是设计关键帧，倒计时、伤害、实时换装和设备切换逻辑可在原型中复核。UE5 材质、DPI 和 DrawCall 指标为工程目标，未在引擎中测试。

## 组件库

ECHO 颜色集已启用，共 13 项。以下名称与颜色从 Penpot 面板核对。

| Token | 色值 |
| --- | --- |
| `surface.void` | `#090A0F` |
| `surface.carbon` | `#12141B` |
| `surface.elevated` | `#1B1E29` |
| `surface.paper` | `#F5F7FA` |
| `border.ink` | `#050608` |
| `border.subtle` | `#FFFFFF1F` |
| `brand.volt` | `#D9FF00` |
| `semantic.crimson` | `#FF2A4B` |
| `semantic.cyan` | `#00E5FF` |
| `semantic.violet` | `#A855F7` |
| `rarity.S` | `#FF9F1C` |
| `rarity.A` | `#B16CEA` |
| `rarity.B` | `#29B6F6` |

| 文字样式 | 字体 | 字号 / 字重 |
| --- | --- | --- |
| Display Hero | Inter Tight Italic | 96 / 900 |
| Screen Title | Noto Sans SC | 40 / 800 |
| Card Heading | Noto Sans SC | 24 / 700 |
| HUD Metrics Mono | JetBrains Mono | 20 / 700 |
| Body | Noto Sans SC | 15 / 400，行高 1.6 |

### 34 个 Penpot 母版

| 分组 | 数量 | 完整路径或路径前缀与子项 |
| --- | ---: | --- |
| 按钮 | 4 | BTN/Primary/Volt、BTN/Burst/Crimson、BTN/Secondary/Ghost、BTN/Disabled/40% |
| 品质 | 3 | FRAME/Rarity/S、FRAME/Rarity/A、FRAME/Rarity/B |
| 核心 | 2 | HUD/Boss/HealthBar、CARD/Agent/RailItem |
| 键鼠 | 9 | ICON/Key/PC/ 下的 LMB、SPACE、E、Q、1、2、3、ENTER、ESC |
| Xbox | 8 | ICON/Key/Xbox/ 下的 X、A、Y、RT、LB、RB、LT、B |
| PS5 | 8 | ICON/Key/PS5/ 下的 □、×、△、R2、L1、R1、L2、○ |

### CommonUI 输入核对

| 动作 | PC | Xbox | PS5 |
| --- | --- | --- | --- |
| 普攻 / 闪避 | LMB / SPACE | X / A | □ / × |
| 特殊技 / 终结技 | E / Q | Y / RT | △ / R2 |
| 切换 I / II / III | 1 / 2 / 3 | LB / RB / LT | L1 / R1 / L2 |
| 确认 / 返回 | ENTER / ESC | A / B | × / ○ |
| 左右分页 | Q / E | LB / RB | L1 / R1 |

按键库复用同一设备的重复键值。低血状态的两个队友快捷键按本次要求使用 LB / RB，原型普通战斗的队友索引为 2 / 3。状态 B 中可打开隐藏的三端对照图层。

## 自检记录与审查边界

| 检查项 | 结果与限制 |
| --- | --- |
| 画板与交付 | 3 个页面、11 块顶层画板。逐张读取 Penpot 导出 PNG，均为 1920×1080 全不透明图。 |
| 安全区 | 以图层边界检查正文和关键控件。评级 S 和规范板标题已移至安全线内。战斗页剔除背景与隐藏参考线后，共 13 个顶层可见对象，进入中心保护区的对象数为 0。 |
| 排版 | 检查原生文本框相交及每张导出预览，未发现非预期文字覆盖或截断。算法忽略同文硬投影、低透明水印和小于等于 2 px 的垂直相交。封面 09 水印和满版微纹理允许延伸至标题安全区之外。 |
| 图层与组件 | 34 个母版均含填充或描边 Token 绑定。按默认英文图层名扫描，未发现残留。键帽为跨页复用实例，部分按钮按文案宽度独立绘制。封面五张缩略图为生成时快照。 |
| 点击路径 | 核心页回读 15 个交互对象。大厅进入委托、战斗、养成、装备及规范页。委托可部署到战斗，养成可进入装备，封面卡片可定位五屏。已核对配置，未执行完整手柄实机回归。 |
| 输入 | 规范与状态页覆盖 PC、Xbox、PS5。战斗四技能为 LMB / SPACE / E / Q，受击态为 X / A / Y / RT。 |
| 颜色 | 按上表阈值，11 张图的暗部占比均超过 80%，高饱和亮色均小于 15%。小G 请在大屏复核低血红框强度与小字号对比度。 |
| 范围 | 新 Penpot 文件 ID 为 `f58314f6-2d68-802a-8009-27e2267ab34a`。旧作品、作品集根代码与现有原型未改动。未推送、未部署。 |

**终审记录（全套 11 张）**　Art ☑　UX ☑　修改意见 ☑（R1 全部 9 项 + State D 增补均已像素级验收通过）　Rowan 确认 □
