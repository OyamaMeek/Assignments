# 完成标准与检查

## 样式表硬性约束

- 只有外部样式表 `Html/css/style.css`；不含 `url(`、`@import`、`http`（`grep -nE "url\(|@import|https?://"` 无输出）。
- 注释标出标签选择器、类选择器、后代选择器、分组选择器。
- `.main-nav li` 计算值 `display: inline-block`，`.main-nav ul` 不是 flex；宽屏时导航项在同一行。
- `.card` 为 relative，`.stamp` 为 absolute。
- `img` 计算值 `max-width: 100%`，宽图缩放到父容器宽度且保持比例。
- `.large-text`、`.is-hidden`、`.input-success`、`.input-error`、`.msg-success`、`.msg-error` 生效。
- 浏览器解析的规则数等于去注释后 `{` 的数量（无被丢弃的规则）。
- 375px、471px、768px、1280px、1440px 视口均无横向滚动（`scrollWidth <= clientWidth`），且没有元素右边缘超出视口。
- 窄屏下 `.data-table` 不出现内部横向滚动（`.table-wrap` 的 scrollWidth 等于 clientWidth）。
- `.page-hero` 计算值 `overflow: hidden`；背景含 `radial-gradient`。
- `.card:hover` 的过渡属性包含 transform、border-color、background-color。

## 页面阶段

- 每页引用正确的样式表相对路径；离线双击打开显示正常；导航当前项标记正确。
- 语义结构含 header、nav（ul/li/a 链接 6 个根目录页面）、main、footer；页脚保留【姓名待填】【学号待填】【专业班级待填】。
- JS 只用 function 命名函数与 addEventListener("click", ...)；`grep -nE "=>|onclick"` 在 HTML 与 JS 中无输出。
- JS 遵守课程语法边界：`grep -nE "=>|onclick|forEach|\.filter\(|\.map\(|\.find\(|\blet\b|\bconst\b|\`|innerHTML|replaceChildren|classList|insertBefore"` 无输出；循环写成 `for (var i = 0; i < 数组.length; i++)`，DOM 只用 createElement、textContent、className、setAttribute、appendChild、removeChild 构建。
- 场景库连续点击不同按钮及同一按钮 3 次以上，`#scene-list` 子节点数始终等于当前匹配条数。

## 首页

- `{{REPORT_S3_NAME}}`、`{{REPORT_S3_DATA_1}}`、`{{REPORT_S3_DATA_2}}`、`{{REPORT_S3_ORG}}` 原样出现；来源外链原文为 `<a href="https://example.org/source-s3" target="_blank">{{REPORT_S3_ORG}}</a>`。
- `images/usage-growth.svg` 用 `<img>` 引用（HTML 中无 `<svg`），图内含两个数据占位符，`xmllint` 校验通过，浏览器加载 naturalWidth > 0。
- 点击字号按钮：`main` 增减 `large-text`，按钮文字与 `aria-pressed` 同步，正文与卡片文字计算字号变大；再次点击恢复。
- 375、768、1280px 视口无横向滚动。

## 学习场景库

- 导航当前项为“学习场景库”；无 `style=` 属性和 `on*` 属性。
- 6 个筛选按钮依次为 全部、编程调试、文献查证、概念自测、笔记整理、音频合成；点击后只有被点按钮带 `is-active` 且 `aria-pressed="true"`。
- 全部 8 条，四个分类各 2 条，音频合成 0 条：列表隐藏，`.empty-tip` 显示提示文字，条数文字显示 0。
- 前 4 条卡片链接依次为 pages/scene-code-debug、scene-lit-check、scene-concept-quiz、scene-note-struct；重点案例导览含这 4 个静态链接。
- 动态卡片 `.card` 为 relative、`.stamp` 为 absolute，角标不遮挡分类文字；大字模式下摘要、核验要点、筛选按钮、条数文字随 main 放大。
