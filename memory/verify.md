# 完成标准

## 静态网站《智学有界》

- 样式表检查：`cd Html && node .work/tools/check-style.mjs "$PWD/.work/fixture/index.html" "$PWD/site/css/style.css"` 退出码 0。覆盖：无在线资源；四类选择器注释；主导航 ul 不用 flex、li 为 inline-block 且同行；`.case` relative + `.case__tag` absolute；图片 `max-width: 100%` 且等比；`.is-hidden`、`.field.is-error/.is-success`、`html.text-large` 生效；1440 与 375 宽无横向滚动；无控制台错误；关键配色对比度 ≥ 4.5:1。
- 页面完成后：每页断网双击打开可显示，相对路径（根目录 `css/style.css`，`pages/` 下 `../css/style.css`）正确，导航当前页标记正确。
- 视觉截图只在用户明确要求时进行，记录放在 `Html/.agent/visual/`。

## 背单词小助手

- `cd Python && python3 -m unittest -v tests.test_word_helper` 全部通过（两项练习测试显示 expected failure）。
- 源文件 100～200 行；从其他工作目录用管道输入实际运行，数据文件生成在脚本旁。
