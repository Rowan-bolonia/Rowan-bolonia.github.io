# 《回声频段 // ECHO: FREQUENCY》UE5 UMG 工程落地与切图规范

> 本文档面向 Unreal Engine 5（UMG + CommonUI）程序与技术美术协作，覆盖切图切片、九宫格规范、Shader 材质效果、双端输入路由与性能优化，可直接用于大厂游戏 UI 面试技术问答。

---

## 一、分辨率适配与 DPI 缩放曲线（DPI Scaling）

- **设计基准分辨率**：`1920 × 1080`（16:9，DPI Scale = `1.0`）
- **4K 适配（`3840 × 2160`）**：DPI Scale = `2.0`，所有核心边框切片与高频图标提供 `@2x` 源图或矢量 SDF 材质。
- **超宽屏（`21:9` / `3440 × 1440`）适配策略**：
  - 根容器使用 `SafeZone` + 居中最大内容宽度约束，战斗 HUD 四角锚点（`Anchors`）严格贴齐对应象限：
    - 角色血条组：Top-Left `(0, 0)`，Offset `(48, 32)`
    - Boss 血条与失衡条：Top-Center `(0.5, 0)`，Alignment `(0.5, 0)`
    - 连击评级与任务追踪：Top-Right `(1, 0)`，Offset `(-48, 32)`
    - 技能按键组：Bottom-Right `(1, 1)`，Offset `(-48, -36)`
  - 全屏底图（大厅/选关背景）采用 `ScaleBox (Scale to Fill)` 防止两侧露黑边。

---

## 二、九宫格切图（9-Slice）与纹理图集（Texture Atlas）规范

为降低显存与 DrawCall，本套 UI 的斜切与边框遵循 **“小图拉伸 + 材质程序化”** 原则，禁止整张大底板直接切死：

| 组件类型 | 切图方式 | 推荐源尺寸 | Margin（L/T/R/B） | 工程说明 |
| --- | --- | --- | --- | --- |
| 斜切主按钮 / 卡片底板 | Box / 9-Slice | `128 × 64` | `0.25 / 0.25 / 0.25 / 0.25` | 左上与右下切角固定不拉伸，中间纯色拉伸 |
| 装备品质发光边框 | Border（9-Slice） | `128 × 128` | `0.22 / 0.22 / 0.22 / 0.22` | 切白模灰度图，在 UMG 内通过 `ColorAndOpacity` 动态染色复用 S/A/B 品质 |
| 血条 / 失衡条底槽 | Horizontal 3-Slice | `128 × 24` | `0.15 / 0 / 0.15 / 0` | 进度填充改用 UI Material，而非 `ProgressBar` 默认裁剪，消除斜切边缘锯齿 |
| 半色调网点 / 斑马斜纹 | Tiled Pattern | `64 × 64`（无缝） | `Tiling: Both` | 单张 4KB 灰度贴图覆盖全站背景纹理，零显存负担 |
| 键鼠 / 手柄按键图标 | Sprite Sheet / RichText | `64 × 64 / 图标` | — | 打包为 `DT_InputIcons`（`UCommonInputBaseControllerData`），按输入设备自动替换 |

---

## 三、UE5 UI Material（Shader）核心实现思路

潮流二次元动作游戏 UI（如 ZZZ / P5）的质感 50% 来自轻量化 UI 材质，而非堆叠 PNG：

1. **抗锯齿斜切进度条材质（`M_UI_SkewBar`）**：
   - 使用 UV 坐标做 `U_skew = U + (V - 0.5) * ShearAmount`，配合 `smoothstep` 生成清晰抗锯齿斜边；
   - 增加双层延迟扣血参数（`CurrentPct` 实时降，`GhostPct` 延迟 0.35s 缓动追踪），呈现打击感极强的**白色/红色残影扣血条**。
2. **RetainerBox 潮流后处理（`M_UI_CRT_Glitch`）**：
   - 对主菜单与弹窗根容器包裹 `RetainerBox`，仅在切页瞬间（`0.18s`）驱动 `RGB Split`（微弱色差分离）与横向扫描线偏移，静止时将 `Render Phase` 降频或关闭更新以节省 GPU。
3. **环形充能终结技材质（`M_UI_RadialGauge`）**：
   - 用 `atan2` 角度遮罩驱动 `0–3000 dB` 充能环，满能量时叠加高频脉冲扫光（`Frac(Time * 1.4)`），提醒玩家释放终结技。

---

## 四、CommonUI 双端输入路由（PC 键鼠 × 主机手柄）

- 基于 UE5 **CommonUI** 插件构建 `UCommonActivatableWidgetStack` 页面栈：
  - `Layer.Game`：实机战斗 HUD（常驻底层，不可聚焦光标）
  - `Layer.Menu`：特工养成、音轨驱动盘、委托地图（进栈自动暂停或模糊后台并接管焦点）
  - `Layer.Modal`：连携技慢动作选择、二次确认弹窗（最高优先级）
- **输入自动切换**：监听 `OnInputMethodChanged`，当检测到手柄摇杆/按键事件时，全局 `CommonActionWidget` 自动将 `[E][Q][Space][ESC]` 切换为 `(X)(Y)(A)(B)` / `(LB)(RB)`，且列表焦点框（电光柠黄 `#D9FF00` 斜切外框）自动启用方向键导航。

---

## 五、动效节奏与性能红线（Optimization Checklist）

- **动效时长准则（凌厉干脆，拒绝拖泥带水）**：
  - 按钮 Hover / 选中反馈：`80–120 ms`，缓动曲线 `Ease Out Expo`
  - 页面主卡片交错滑入（Stagger）：`180–260 ms`，相邻项延迟 `30 ms`
  - 战斗连携技（Chain Attack）切入：`140 ms` 强斜切劈屏 + `0.15×` 时停缩放
- **UMG 性能红线**：
  1. 战斗 HUD 全界面严格控制在 **≤ 25 DrawCalls**（同材质文本与图标尽量同层合批，减少无意义的 `InvalidationBox` 嵌套）；
  2. 所有静态纯展示图标与文本默认勾选 `Visibility = Hit Test Invisible`，避免每帧无效射线检测；
  3. 列表（背包驱动盘、任务列表）统一使用 `TileView` / `ListView` 对象池复用，禁止在 `ScrollBox` 中一次性创建上百个子 Widget；
  4. 尽量使用 `RenderTransform`（Translation / Scale / Shear）做动效，严禁在 Tick 中频繁修改 `Slot` 尺寸触发布局重算（Layout Prepass）。
