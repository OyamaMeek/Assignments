# 总体设计

依据 `Python/Plan.md`，按第 7 节提示词 01 交付含两项加分的可运行初稿。

- `Python/src/word_helper.py`：单文件命令行程序，100～200 行。
  - `load_vocab`：首次运行由内置 24 组词写出 `vocab_XXXX.txt`，之后从文件读取并校验。
  - `load_review` / `save_review`：`review_XXXX.json` 保存 `correct`、`total`、`wrong`，先写临时文件再替换。
  - `get_level` / `pick_words`：按历史正确率分三档（<60%、60%～80%、≥80%），先抽不熟的词。
  - `ask_word`：出题与判分；`practice`：一轮常规抽查或错题重练；`main`：学号、菜单、退出。
- `Python/src/README.md`：给老师的运行说明。
- `Python/tests/test_word_helper.py`：对应 Plan 5.2 的 T01～T12 验收测试。

## 留给学生的两处练习

- `ask_word` 的判分比较：初稿英文按原大小写比较（T03 练习）。
- `main` 退出时汇总多轮成绩：初稿只显示每轮成绩（T10 练习）。

对应测试用 `unittest.expectedFailure` 标出，完成练习后删除装饰器。
