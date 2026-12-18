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

### 2026-12-16 深度完善新增检查

- `cd Html && npm run build && npm run build:debug && node --test tests/` 全部通过。
- 新增测试覆盖：共享状态跨页传递（年份→信号情景、行星→年表与航线图、片段→回信）；叙事路线上一步/下一步与进度；航线图选择探测器/行星/飞掠事件、缩放与复位、与列表筛选联动；寻找地球的点击判定与逐级提示、原图无标记；尺度体验的数值；查看器键盘操作与缩放；明信片 Canvas 导出得到非空 PNG；声音默认静音、开启后 AudioContext 运行；三维拆解热点点击后镜头移动与说明面板；减少动态与 WebGL 失败后的布局；隐藏字幕不可聚焦。
- 视觉检查（用户本轮要求检查全站视觉层次与移动端）：截图记录放 `.agent/visual/`。

### 2026-12-18 回信原生校验

- `cd Html && node --test tests/` 全部通过；回信测试覆盖：空表单提交被原生校验拦截（不触发 submit、焦点在署名、`validity.valueMissing`）；纯空格署名 `patternMismatch`；邮箱缺少域名点号 `patternMismatch`；原生通过后 JS 仍拦截错误组合与去空白后不足 15 字的正文；完整填写生成明信片；重置清空。

### 2026-12-18 关于本站

- `cd Html && node --test tests/` 全部通过；新增 about 测试覆盖：header/nav/main/footer 与 h1/h2/h3 层级；#idea 中两个 figure 用相对路径加载两张照片（naturalWidth > 0）、alt 非空且具体、有 figcaption；站内链接到两个详情页与四个栏目；站外链接到 nasa.gov 与 jpl.nasa.gov；站点地图三层嵌套 ul；两张表的 th 都有 scope；1440 宽图片区为两列 Grid、375 宽为单列；375 宽时素材宽表在 `.table-wrap` 内横向滚动且页面无横向滚动。
