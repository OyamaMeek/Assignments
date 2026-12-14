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

## 首页

- `{{REPORT_S3_NAME}}`、`{{REPORT_S3_DATA_1}}`、`{{REPORT_S3_DATA_2}}`、`{{REPORT_S3_ORG}}` 原样出现；来源外链原文为 `<a href="https://example.org/source-s3" target="_blank">{{REPORT_S3_ORG}}</a>`。
- `images/usage-growth.svg` 用 `<img>` 引用（HTML 中无 `<svg`），图内含两个数据占位符，`xmllint` 校验通过，浏览器加载 naturalWidth > 0。
- 点击字号按钮：`main` 增减 `large-text`，按钮文字与 `aria-pressed` 同步，正文与卡片文字计算字号变大；再次点击恢复。
- 375、768、1280px 视口无横向滚动。
