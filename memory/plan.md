# 总体设计

《网页与网站开发基础》期末静态网站《智学有界：大学生生成式人工智能学习辅助与核验指南》，站点目录 `Html/`。

## 页面

- 根目录：index.html、scenes.html（分类筛选）、tools.html（对比表格与筛选）、verify.html（五步复选框自查进度）、workshop.html（多控件表单与校验）、about.html。
- pages/：scene-code-debug、scene-lit-check、scene-concept-quiz、scene-note-struct、tool-prompt-constraint、tool-privacy-safety、rule-service-labeling、rule-campus-academic（均为 .html，样式引用 `../css/style.css`）。

## 视觉方向：作业本 + 核验印章

- 颜色：作业本底色 #F4F6F1，蓝黑墨水 #1E2B45，页边线 #D9867E，荧光笔 #F3E46A，绿 #2E7556（可辅助/成功），橙 #B4530F（需核验），红 #B23A2E（仅线索/错误）。
- 字体：标题宋体系统字体，正文黑体系统字体，代码等宽字体。
- 标志元素：首页与文章左侧红色双线页边线；卡片右上角圆形印章角标（position: relative + absolute）。

## 样式表类名约定（`Html/css/style.css`）

- 框架：.container .site-header .header-inner .site-logo(.logo-name .logo-sub) nav.main-nav(ul > li > a.current) .font-toggle .site-footer
- 首页：.page-hero .hero-inner .hero-text .hero-kicker .hero-title .hero-lead .hero-actions .hero-stamp(.stamp-ring .stamp-inner .stamp-word)
- 通用：.section .section-title .section-intro .btn .btn-primary .btn-outline .panel mark
- 卡片：.card-list .card .card-category .card-title .card-link .stamp + .stamp-safe/.stamp-check/.stamp-clue
- 筛选：.filter-bar .filter-btn(.is-active) .empty-tip
- 表格：.table-wrap .data-table .level-safe/.level-check/.level-clue
- 自查：.progress-text .progress .progress-bar .checklist .check-item(.is-done) .check-result
- 表单：form.form .form-group .form-label .required .option-group .form-hint .form-actions .form-result
- 文章：.breadcrumb .article .article-header .article-meta .callout .callout-warn .prompt-box .prompt-tag ol.step-list .compare .compare-good .compare-bad figure figcaption .related-links
- JS 状态类：.large-text（加在 html 上整体放大）、.is-hidden、.input-success/.input-error（输入框须位于 form.form 内）、.msg-success/.msg-error
