# 《回声频段 // ECHO: FREQUENCY》Penpot 游戏 UI 设计规范指南

> 目标平台：PC / 主机 16:9 宽屏（`1920 × 1080`）  
> 题材与风格：二次元潮流 / 都市动作 RPG（强图形张力、-10° 斜切构图、高饱和撞色、复古 CRT × 街头涂鸦机能）  
> 适配工具：Penpot（含 Tokens / Components / Boards 完整搭建结构）

---

## 一、画布与安全区规范（Penpot Board Setup）

在 Penpot 中新建文件 **`ECHO: FREQUENCY · 都市潮流动作 RPG UI`**，建议按以下 3 个 Page 组织：
1. `00 · Design System & UI Kit`（色板 Token、字体层级、按钮四态、图标集、九宫格切片说明）
2. `01 · Core Screens · 1920×1080`（6 大核心游戏界面，横向间隔 `160px` 排布）
3. `02 · States & Overlays`（连携技弹窗、属性对比浮层、手柄/键鼠映射对照表）

### 16:9 安全区基准（1920 × 1080）
| 区域 | 尺寸与边距 | 用途说明 |
| --- | --- | --- |
| **动作安全区（Action Safe 95%）** | 左右 `48px`，上下 `28px` | HUD 贴边装饰条、版本水印、小地图外缘不可越过此线 |
| **标题/核心交互安全区（Title Safe 90%）** | 左右 `96px`，上下 `54px` | 所有主按钮、血条数字、技能键位、菜单导航栏必须落在此范围内 |
| **核心战斗视野保护区** | 中心 `1120 × 680` | 战斗 HUD 绝不可遮挡角色中心动作与受击前摇，所有常驻 HUD 收敛于四角 |

---

## 二、Color Tokens（Penpot Tokens 面板直接录入）

### 1. 基础画布与面板色（Surfaces）
| Token 名称 | Hex 色值 | 用途 |
| --- | --- | --- |
| `surface.void` | `#090A0F` | 弹窗底衬、深暗遮罩、全局暗底 |
| `surface.carbon` | `#12141B` | 标准信息面板、卡片主基底 |
| `surface.elevated` | `#1B1E29` | 悬停态卡片、次级属性模块 |
| `surface.paper` | `#F5F7FA` | 高反差涂鸦贴纸、高亮标签底色（搭配纯黑字） |
| `border.ink` | `#050608` | 2px 漫画硬描边与 `4px 4px 0` 硬阴影 |
| `border.subtle` | `rgba(255,255,255,0.12)` | 次级结构发丝线、网格刻度 |

### 2. 高饱和潮流撞色（Brand & Combat Semantics）
| Token 名称 | Hex 色值 | 语义与使用限制（严格控制占比 < 15%） |
| --- | --- | --- |
| `brand.volt` | `#D9FF00` | **电光柠黄**：主聚焦选中态、主行动 CTA、暴击/高连击评级 |
| `semantic.crimson` | `#FF2A4B` | **冲击朱红**：终结技爆发、Boss 失衡警示、低血警告、火属性 |
| `semantic.cyan` | `#00E5FF` | **声波电青**：能量槽、护盾值、扫描信息、冰属性 |
| `semantic.violet` | `#A855F7` | **霓虹紫**：A 级稀有度、异常积蓄状态 |
| `rarity.S` | `#FF9F1C` | **S 级限定金橙**：最高品质驱动盘 / 核心角色标签 |
| `rarity.A` | `#B16CEA` | **A 级紫**：常规高阶装备 |
| `rarity.B` | `#29B6F6` | **B 级青蓝**：基础过渡装备 |

---

## 三、Typography & Graphic Grammar（图形与排版语法）

### 1. 字阶规范（1920×1080 基准）
- **Display Hero（斜体超粗，大标题/连击评级）**：`72px–108px` / Weight `900` / Italic `-6°` / Tracking `-0.04em`
- **Screen Title（页面主标）**：`36px–44px` / Weight `800` / 全大写英文副标 `12px` Mono 伴随
- **Card Heading（模块与角色名）**：`22px–28px` / Weight `700`
- **HUD Metrics（血量 / 伤害 / 倒计时）**：`16px–32px` / `JetBrains Mono` / **必须开启等宽数字（Tabular Numerals）**，防止数值跳动时 UI 水平抖动
- **Body / 技能描述**：`14px–15px` / 行高 `1.6` / 主文本 `#F5F7FA`，次级文本 `#9BA3B8`

### 2. 辨识度图形法则（ZZZ × P5 潮流感秘诀）
1. **统一斜切角度**：所有主容器、进度条、按钮统一采用 **`-10°` 斜切**（或左上/右下 `14px` 切角），但内部正文和图标保持 `0°` 水平纠偏，兼顾张力与易读性。
2. **双层硬投影（Pop Offset Shadow）**：关键选中按钮采用 `4px 4px 0px #000000` 或 `5px 5px 0px #FF2A4B` 的错位叠层，避免过度使用模糊高斯阴影。
3. **纹理微肌理**：暗色大面积底板叠加 `3%–5%` 透明度的 **斜向警戒斑马纹（45°）** 或 **半色调波点（Halftone）**，立刻告别廉价纯黑。
4. **双输入映射规范**：所有交互触发按钮右侧附带统一的按键胶囊（PC 键鼠方框 `[E]` `[Q]` `[ESC]` vs 手柄彩色圆键 `(Y)` `(B)` `(LB)`）。

---

## 四、Penpot 6 大核心页面清单（与可交互 Demo 1:1 对应）

| 编号 | 画板名称 | 核心考察点（面试官关注重点） |
| --- | --- | --- |
| **01** | `01 · 主大厅（街区据点 Lobby）` | 品牌视觉定调、斜切入口卡片层级、日常状态栏（电量/等级/广播）、不遮挡据点主视觉 |
| **02** | `02 · 实机战斗 HUD（Combat）` | 四角信息收纳、3 人小队动态血条与切人、Boss 失衡值与连携技弹窗、动态 Combo 评级、受击反馈 |
| **03** | `03 · 特工养成（Agents）` | 破框大立绘构图、背后巨型潮流字体水印、属性雷达图、技能倍率与多标签切换 |
| **04** | `04 · 音轨驱动盘（Loadout）` | 中央 6 槽黑胶唱盘星环、稀有度筛选、装备词条实时对比（绿升红降）、2/4 件套装激活 |
| **05** | `05 · 都市委托地图（Missions）` | CRT 荧光街区节点地图、危险等级与推荐属性、难度切换、掉落预览与快速出击闭环 |
| **06** | `06 · UI Kit 与 UMG 工程规范` | 色板 Token、四态按钮组件、品质边框、双端按键图标库、UE5 九宫格切片与材质参数 |

---

## 五、如何快速将本套素材导入 Penpot
1. 打开你的 Penpot 工作区，新建文件并创建 `1920 × 1080` 画板。
2. 直接把 `projects/echo-frequency/assets/` 里的 5 张原创二次元高清图（`lobby-bg.jpg`、`combat-bg.jpg`、`agent-kira.jpg`、`agent-vex.jpg`、`agent-sora.jpg`）拖入 Penpot 的 `ASSETS` 面板。
3. 在 Penpot 的 `TOKENS` 面板按第二节色值建好 `brand.volt`、`semantic.crimson`、`semantic.cyan` 等 Color Tokens，所有组件均绑定 Token，即可实现一键全局换肤。
4. 参考浏览器中打开的 `projects/echo-frequency/index.html` 可交互原型的精确尺寸、间距和交互状态，在 Penpot 里沉淀你的母版组件库。
