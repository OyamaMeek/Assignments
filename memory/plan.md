# 总体设计

《网页与网站开发基础》期末静态网站《智学有界：大学生生成式人工智能学习辅助与核验指南》，站点目录 `Html/`。

## 页面

- 根目录：index.html、scenes.html（分类筛选）、tools.html（对比表格与筛选）、verify.html（五步复选框自查进度）、workshop.html（多控件表单与校验）、about.html。
- pages/：scene-code-debug、scene-lit-check、scene-concept-quiz、scene-note-struct、tool-prompt-constraint、tool-privacy-safety、rule-service-labeling、rule-campus-academic（均为 .html，样式引用 `../css/style.css`）。

## 视觉方向：旗舰级 AI 产品官网暗色质感（基准：getdesign.md 的 Linear DESIGN.md，slug `linear.app`）

- 沿用 Linear：暗色表面梯度承担层级、1px 细边线、卡片顶部白色微高光、按钮 8px 圆角、卡片 12px 圆角、胶囊状态标签、显示字号负字距、眉题正字距、单一冷色强调色（#828FFF 系，仅用于焦点环、链接强调、冷光）。
- 用户明确要求、与 Linear 原文不同之处（以用户为准）：首屏冷光径向渐变 + 极细网格；银白渐变标题；主按钮纯白底黑字；状态胶囊三色（冷翡翠绿 可辅助 / 琥珀金 需核验 / 绯红 仅线索）。
- 表面：底板 #08090C → 卡片 #111318 → 悬停/高亮 #171A22 → 选中 #1D212B；边框 rgba(255,255,255,0.08)，加强 0.14；顶部高光 inset 0 1px 0 rgba(255,255,255,0.08)。
- 文字：标题 #F7F8F8，正文冷灰白 #C3C9D3，说明 #8A8F98。
- 语义色：可辅助 #4CC38A，需核验 #D7A54A，仅线索 #E5636A；各配 0.10 透明底与 0.28 透明细边。
- 字体：系统无衬线（SF Pro / PingFang SC / 微软雅黑），等宽 SF Mono；不加载在线字体。
- 交互：卡片悬停只上浮 2px、边框微亮、底色升到 #171A22；全站唯一自动动画是首屏刻度盘淡入。
- 图表：`--chart-*` 变量（透明底、网格、坐标轴、标签、5 个系列色、提示框），`.chart` 容器内 SVG 透明底。

## 样式表类名约定（`Html/css/style.css`）

- 框架：.container .site-header .header-inner .site-logo(.logo-name .logo-sub) nav.main-nav(ul > li > a.current) .font-toggle .site-footer
- 首页：.page-hero .hero-inner .hero-text .hero-kicker .hero-title .hero-lead .hero-actions .hero-stamp(.stamp-ring .stamp-inner .stamp-word)
- 通用：.section .section-title .section-intro .btn .btn-primary .btn-outline .panel mark
- 二级栏目页标题区：section.page-header > .container > p.breadcrumb + h1 + p.page-lead（通栏底线）
- 卡片：.card-list .card .card-category .card-title .card-verify(内含 strong 小标题) .card-link .stamp + .stamp-safe/.stamp-check/.stamp-clue
- 筛选：.filter-bar .filter-btn(.is-active) .result-count(内含 strong) .empty-tip
- 重点案例导览：ol.case-nav > li > a > span > .case-title + .case-desc（CSS 计数器编号，宽屏两列）
- 导航文字：首页、学习场景库、工具与边界、幻觉与核验、共学登记、关于本站（各页一致）
- 表格：.table-wrap .data-table .level-safe/.level-check/.level-clue
- 自查：.progress-text .progress .progress-bar .checklist .check-item(.is-done) .check-result
- 表单：form.form .form-group .form-label .required .option-group .form-hint .form-actions .form-result
- 文章：.breadcrumb .article .article-header .article-meta .callout .callout-warn .prompt-box .prompt-tag ol.step-list .compare .compare-good .compare-bad figure figcaption .related-links
- 图表：figure.chart（内含 svg，配色读取 `--chart-*` 变量）
- 首页展示区：.trend-layout（左图右数字，≤768px 单列）.trend-figure .stat-list .card .stat-value（strong，避开 `.card p` 的字号）.trend-source
- JS 状态类：.large-text（首页加在 main 上；`main.large-text` 另把 .hero-lead、卡片正文、figcaption 等 rem 字号改为 em 以便一起放大）、.is-hidden、.input-success/.input-error（输入框须位于 form.form 内）、.msg-success/.msg-error
