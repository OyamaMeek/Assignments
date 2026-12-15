# 完成标准

## 静态网站《智学有界》

- 样式表检查：`cd Html && node .work/tools/check-style.mjs "$PWD/.work/fixture/index.html" "$PWD/site/css/style.css"` 退出码 0。覆盖：无在线资源；四类选择器注释；主导航 ul 不用 flex、li 为 inline-block 且同行；`.case` relative + `.case__tag` absolute；图片 `max-width: 100%` 且等比；`.is-hidden`、`.field.is-error/.is-success`、`html.text-large` 生效；1440 与 375 宽无横向滚动；无控制台错误；关键配色对比度 ≥ 4.5:1。
- 首页检查：`cd Html && node .work/tools/check-home.mjs "$PWD/site/index.html"` 退出码 0。覆盖：文件存在、占位与外链和 img 标签原样、无内联 svg、命名函数加 `addEventListener("click", …)`、四个结构标签、导航 6 项与当前项、首屏文字与主链接、两层纸页与 mark、深色数据通栏紧跟首屏、figcaption 含两期数据与来源、示意图加载、四栏目角标定位、规范动态倒序、字号切换与按钮文字；1440/1024/768/375 宽、标准与大字号下批注线不压字且接到两处 mark、无横向滚动；默认动画只播放一次、减弱动效时为终态、纸页文字不参与动画；无控制台错误。
- 样式表检查的大字号项已改为检查 `main.text-large`（夹具含 `<main>`）。
- 页面完成后：每页断网双击打开可显示，相对路径（根目录 `css/style.css`，`pages/` 下 `../css/style.css`）正确，导航当前页标记正确。
- 视觉截图只在用户明确要求时进行，记录放在 `Html/.agent/visual/`。

## 背单词小助手

- `cd Python && python3 -m unittest -v tests.test_word_helper` 全部通过（两项练习测试显示 expected failure）。
- 源文件 100～200 行；从其他工作目录用管道输入实际运行，数据文件生成在脚本旁。
