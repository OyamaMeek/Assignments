# 完成标准

- `cd Python && python3 -m unittest -v tests.test_word_helper` 全部通过（两项练习测试显示 expected failure）。
- 源文件行数在 100～200 行之间（`wc -l Python/src/word_helper.py`）。
- 从其他工作目录用管道输入实际启动脚本，数据文件生成在脚本旁，重启后可重练错词（T12）。
- 测试运行产生的数据只放在 `Python/.work/`，不进入 `Python/src/`。
