# 注意事项

- 课程 JavaScript 只能用已学语法：`var` 声明、`function` 命名函数、`for (var i = 0; ...)` 循环、`if / else` 判断；DOM 用 createElement、textContent、className、setAttribute、appendChild 逐层构建，清空容器用 `while (firstChild) removeChild`。不用 let/const、箭头函数、模板字符串、forEach/filter/map/find、innerHTML、replaceChildren、classList、insertBefore、内联 onclick。
- 输入框默认样式使用 `input[type="text"]` 等属性选择器（优先级 0,1,1），校验状态类必须写成 `.form .input-error` 这类两个类的选择器才能覆盖，HTML 中表单需要 `class="form"`。
