# 完成标准

## 背单词小助手

- `cd Python && python3 -m unittest -v tests.test_word_helper` 全部通过（两项练习测试显示 expected failure）。
- 源文件 100～200 行；从其他工作目录用管道输入实际运行，数据文件生成在脚本旁。

## 智学有界全站样式

- `bash Html/.work/check-style.sh` 全部通过：样式表无 `@import`、无 `http(s)` 资源；四类选择器注释齐全；Chrome 无头模式在 1440 宽与 375 宽（`narrow.html` 内 iframe）加载 `Html/.work/fixture.html`，核对 Apple 亮色色值、毛玻璃导航、纯文字品牌与无框字号切换、导航 `ul` 非 flex 且各 `li` 为 `inline-block` 同行、展示框与 Bento 卡片、标签定位与配色、渐变只用于红线标题、表格细横线、图片等比缩放、隐藏类、大字号类、校验类、24 组文字对比度 ≥ 4.5:1、375 宽无横向滚动。
- 画布核对：导航、标题、按钮、表格、表单状态的色值与尺寸和 `style.css` 一致。
