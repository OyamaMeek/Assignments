# 完成标准

## 背单词小助手

- `cd Python && python3 -m unittest -v tests.test_word_helper` 全部通过（两项练习测试显示 expected failure）。
- 源文件 100～200 行；从其他工作目录用管道输入实际运行，数据文件生成在脚本旁。

## 深空来信

- `cd Html && npm run build && npm run build:debug && node --test tests/` 全部通过（24 项）。
- `tests/choreography.test.mjs`：按真实模型顶点（`tests/helpers/voyager-geometry.mjs` 读取 `src/models/voyager.glb`）检查七种画面比例下全程不出框、全景占据主要视野、近景段机身实体覆盖率（按短边正方形计 0% > 3.5%、20% > 2.2%、35% > 1.5%）、不穿入土星、35%/55%/终点构图、开场衔接、±25° 绕看。
- `tests/site.test.mjs`：14 页 `file://` 打开无控制台错误、无失败请求、无远程请求，站内链接、锚点、资源均存在；375 宽无横向滚动；14 页页头使用同一个 `images/brand-mark.svg`（已加载、26–32px、与字标垂直居中、无多余子元素）；六个交互的计数、计算、校验边界、键盘操作；三维开场、暂停、滚动、拖动回弹、按钮绕看；减少动态；不支持 WebGL 2 的回退。
- 品牌标识改动后（用户要求视觉验证时）：`cd Html && node .work/brand-capture.mjs <前缀>` 生成 1/2/3 倍屏页头与 256px 放大图到 `.agent/visual/`，并打印按像素扫描的图形外框。
- 模型更新后重新运行 `npm run models`（gltf-validator 0 错误）和 `npm run cover`。
