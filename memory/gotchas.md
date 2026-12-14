# 注意事项

- 输入框默认样式使用 `input[type="text"]` 等属性选择器（优先级 0,1,1），校验状态类必须写成 `.form .input-error` 这类两个类的选择器才能覆盖，HTML 中表单需要 `class="form"`。
