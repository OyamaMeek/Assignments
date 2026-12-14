# 完成标准与检查

## 样式表硬性约束

- 只有外部样式表 `Html/css/style.css`；不含 `url(`、`@import`、`http`（`grep -nE "url\(|@import|https?://"` 无输出）。
- 注释标出标签选择器、类选择器、后代选择器、分组选择器。
- `.main-nav li` 计算值 `display: inline-block`，`.main-nav ul` 不是 flex；宽屏时导航项在同一行。
- `.card` 为 relative，`.stamp` 为 absolute。
- `img` 计算值 `max-width: 100%`，宽图缩放到父容器宽度且保持比例。
- `.large-text`、`.is-hidden`、`.input-success`、`.input-error`、`.msg-success`、`.msg-error` 生效。
- 浏览器解析的规则数等于去注释后 `{` 的数量（无被丢弃的规则）。
- 471px 与 1280px 视口均无横向滚动。

## 页面阶段（待做）

- 每页引用正确的样式表相对路径；离线双击打开显示正常；导航当前项标记正确。
