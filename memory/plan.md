# 总体设计

## 静态网站《智学有界：大学生生成式人工智能学习辅助与核验指南》

站点根目录 `Html/site/`，14 页：根目录 index、scenes、tools、verify、workshop、about；`pages/` 下 scene-code-debug、scene-lit-check、scene-concept-quiz、scene-note-struct、tool-prompt-constraint、tool-privacy-safety、rule-service-labeling、rule-campus-academic。

### 视觉方向（`css/style.css`）

- 墨蓝 `#14233C` 整屏首屏加方格稿纸纹；核验蓝 `#2554D8` 作操作色；荧光黄 `#FFD95A` 只用于案例数字底纹；状态色通过/存疑/错误。
- 标题宋体，正文系统黑体，数字 DIN Alternate / Bahnschrift；正文 17px（手机 16px），行高 1.8，行宽 38em。
- 全站缓动 `cubic-bezier(0.38, 0, 0, 1)`；只有首屏一组入场动效；悬停效果写在 `@media (hover: hover)`。

### 页面可用的类名约定

- 页头：`.site-header > .container.site-header__inner > .logo + nav.site-nav > ul > li > a`（当前页加 `aria-current="page"`），字号按钮 `.font-toggle`。
- 首屏：`.hero > .container.hero__inner`，内含 `.hero__title`（副标题 `.hero__subtitle`）、`.hero__lead`、`.hero__actions`、`.hero__visual`、`.hero__note`；内页横幅 `.page-banner`。
- 按钮链接：`.btn.btn--primary / --ghost / --outline`，竖线链接 `.link-line`。
- 区块：`.section`、`.section--mist`、`.section--ink`、`.section__head`、`.section__lead`；分章 `.chapter > .chapter__head(.chapter__no) + .chapter__body`。
- 数字与案例：`.stat-list > .stat(.stat__icon, .stat__num, .stat__unit, .stat__label, .stat__source)`；`.case-list > .case(.case__tag 角标, .case__num, .case__claim, .case__check)`；状态标签 `.tag.tag--ok/--warn/--err`。
- 筛选列表：`.filter-bar(.filter-bar__label, .chip.is-active 或 aria-pressed)`、`.result-count`、`.card-grid > .card(.card__badge 角标, .card__title, .card__meta, .card__desc, .card__link)`、`.empty-state`。
- 表格：`.table-wrap > table.data-table`，数字列 `td.num`，说明 `.table-note`。
- 自查：`.progress(.is-complete) > .progress__text + .progress__track > .progress__bar`（JS 写 width）；`ol.checklist > li.check-item(.is-done) > label > input[type=checkbox]`，说明 `.check-item__desc`。
- 表单：`.form > .field(.is-error/.is-success) > label + 控件 + .field__hint + .field__msg`；单选多选 `.choice-group`；`.form-actions`；整体结果 `.form-status.form-status--success/--error`。
- 子页正文：`.breadcrumb`、`.article > .prose + .article__aside`、`.article__meta`、`.prompt-box`、`.callout(--ok/--warn/--err) > .callout__title`、`.pager`。
- 页脚 `.site-footer`；JS 状态类：`main.text-large`（大字号，JS 在 `<main>` 上切换，只放大正文区字号变量）、`.is-hidden`（隐藏）、`.panel.is-open`。
- 页头 DOM 顺序：标志、`nav.site-nav`、`button.font-toggle`（文字“大字阅读 / 标准字号”）；860px 以下换成两行，导航排到第二行。
- 首页专用（第 16 节）：`.hero--proof` 首屏 5:7；`figure.proof > .paper.paper--ai / .paper--source(.paper__label, .paper__text, .paper__meta, .paper__key > mark + .paper__value) + .proof__link + figcaption.proof__note`，并排时两张纸用 subgrid 对齐第三行，720px 以下上下排列、批注线改竖线；`.growth-band` 数据通栏与 `figure.growth`；`.case--feature`、`.case__steps`、`.case__result`；`.card-grid--four`；`.news-list > .news-item`。
- 不用 CSS 容器查询：Chrome 在模拟减弱动效时，容器内元素的样式偶发完全不生效。

## 背单词小助手（`Python/`）

依据 `Python/Plan.md` 第 7 节提示词 01 交付含两项加分的可运行初稿：`Python/src/word_helper.py`（`load_vocab`、`load_review`/`save_review`、`get_level`/`pick_words`、`ask_word`、`practice`、`main`）、`Python/src/README.md`、`Python/tests/test_word_helper.py`。留给学生的两处练习（T03 大小写、T10 多轮汇总）用 `unittest.expectedFailure` 标出。
