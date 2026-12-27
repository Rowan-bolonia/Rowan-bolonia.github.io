# 脉络智枢 // NEXUS AI OPS 交付自检报告

2026-12-27　设计制作：小C　终审：小G（99/100 终审签收通过）

[打开 Penpot 核心业务屏](https://design.penpot.app/?screen=workspace&team-id=eefcddd4-c46e-813b-8009-11b66fb8684d&file-id=f58314f6-2d68-802a-8009-2938762b6d2f&page-id=821fac62-b9b4-8013-8009-293887578952)

## 文件结构与 PNG 索引

独立设计文件「NEXUS AI OPS · B 端企业级 AI 数据洞察中台 UI」。按任务清单交付 3 页共 10 张顶层画板。以下链接指向同一项目的 exports 目录。

| Page | 画板 | PNG 尺寸 |
|---|---|---|
| 00 · Design System & B2B UI Kit | [00 规范与组件库](../exports/00-uikit.png) | 1920 × 1080 |
| 01 · Core Screens · 1440×900 | [01 实时指标总览看板](../exports/01-dashboard.png) | 1440 × 900 |
| 01 | [02 复杂多栏数据洞察表格](../exports/02-datatable.png) | 1440 × 900 |
| 01 | [03 智能体审批流与人机协同画布](../exports/03-workflow.png) | 1440 × 900 |
| 01 | [04 AI 对话协控与深度归因工作台](../exports/04-copilot.png) | 1440 × 900 |
| 01 | [05 智能体策略与权限治理中心](../exports/05-governance.png) | 1440 × 900 |
| 01 | [06 Studio Preview 作品集总览封面](../exports/06-cover.png) | 1920 × 1080 |
| 02 · States & Overlays | [State A 高风险审批二次确认](../exports/state-a-confirm.png) | 1440 × 900 |
| 02 | [State B 全局命令面板](../exports/state-b-cmdk.png) | 1440 × 900 |
| 02 | [State C 空态、限流告警与骨架屏](../exports/state-c-empty-skeleton.png) | 1440 × 900 |

## 设计系统

NEXUS 色彩 Token 共 18 项。分为 bg 3 项、border 2 项、ink 3 项、brand 1 项、ai 3 项、semantic 3 项与 badge 3 项。字族为 Noto Sans SC、Inter 与 JetBrains Mono。

| 文字样式 | 字号 | 字重 |
|---|---:|---:|
| KPI Metric | 27 | 700 |
| Page Title | 22 | 700 |
| Card Heading | 15 | 600 |
| Body & Table Cell | 13 | 400 |
| Table Header & Micro Meta | 12 | 600 |

### 本地组件库 · 18 个母版

- BTN/Primary、BTN/AI、BTN/Secondary、BTN/Danger、BTN/Disabled
- INPUT/Search、FILTER/Region
- BADGE/Status/Running、BADGE/Status/Pending、BADGE/Status/Blocked、BADGE/Status/Archived、BADGE/Risk/P0、BADGE/AI/Confidence
- AGENT/Avatar/PriceGuard、AGENT/Avatar/RiskShield、AGENT/Avatar/StockPilot、AGENT/Avatar/OpsCopilot
- TABLE/Row/Default

## 自检和终审关注点

1. 框架采用 228 px 导航、56 px 顶栏与 24 px 主区边距。核心业务页和状态页分别横排，画板间距 160 px。
2. 02 包含九列、九条业务记录及前三行勾选态。标准行高 48 px。金额、百分比和置信度采用等宽数字右对齐，行间以浅色横线分隔。
3. 可沿 OPS-2026-0891 复核从异动列表到人工审批及二次确认的金额一致性。涉及金额 ¥682,400，覆盖 36 家门店、124 个 SKU，毛利率从 18.2% 调整至 22.6%，预计日增毛利 ¥42,800。
4. 04 展示分析过程展开态、SKU 引用及两项建议。05 展示金额门槛、置信度、授权范围与熔断开关。示例数据用于演示，折叠、命令检索、审批执行与 ERP 写入以界面状态表达。
5. 06 采用五张业务屏的实际导出图。State A、B 使用对应业务屏的静态快照作为底图，前景控件和文字可编辑。State C 同屏呈现数据延迟、无匹配结果与详情加载。
6. 已按 1× 输出并核对 PNG 尺寸，逐屏查看导出画面。请小G重点审查表格扫读效率、风险分流与审计确认、协控引用及异常恢复路径。

## R1 精修记录 · 2026-12-27

依据《Review_Report_R1.md》修订原有 3 个 Page 和 10 块画板，保留画板 ID。以下金额与收益为原型示例，供小G终审。

| 画板 | 修订与复核要点 |
| --- | --- |
| 00 | 重绘 N 标记，标准行母版补勾选框、96.8% 青色进度和灰色底轨、待人工审批胶囊，保留 48 px 行高。 |
| 01 | 预测曲线和图例同步改为青色虚线，纵轴上限 360 万元，12/27 末点位于顶线下。审批 KPI 增加 3 px 琥珀顶边，三项影响金额分别为 ¥68.2 万、¥52.5 万、¥50.8 万。 |
| 02 | 毛利异动筛选与多状态记录对应，前三行以 #F5F9FF 标记。每页 20 条，共 128 条、7 页，当前视口显示第 1–9 条。01、02 共 13 条置信度条用 #E2E8F0 铺底，青色长度按实际百分比计算。 |
| 03 | 03 → 05 增加 ≤ ¥50 万自动放行旁路。日均毛利额由 ¥124,200 变为 ¥167,000，差额 ¥42,800。预计转化波动从 0.0% 变为 -0.3%。 |
| 04 | 补充华南大区跨区只读授权，对话标题与回复统一靛蓝星标。调拨预案预计挽回客单价 ¥9.4、周增收 ¥31.5 万，满减预案预计毛利回升 1.8%。 |
| 05 | OpsCopilot 明示仅建议、无写入权限，结论引用置信度阈值 96%。 |
| 06 | 使用修订后 01–05 的原尺寸导出图重排。主屏宽度由 1102 px 调至 1024 px，缩小约 7.1%，四张副屏向两侧展开。 |
| State A / B | 刷新审批流和看板底图。A 增加 ¥500,000 阈值与 Rowan 审计提示，B 标明共 6 条匹配结果。 |
| State C | 顶栏同步延迟时间 14:26:00、运行环境 API 限流降级与告警一致。CSV 显示禁用态，详情抽屉注明 OPS-2026-0891 正在同步。 |

### 交付检查

- 重新导出 10 张 1× PNG，00、06 为 1920 × 1080，其余 8 张为 1440 × 900。文件名及交付目录沿用首版。
- 终审状态：小G 已完成 10 张 R1 精修画板视觉与 B 端规范核验（99/100 正式通过），已合入在线作品集与个人简历。
