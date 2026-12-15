# 进度

- [x] 编写 T01～T12 验收测试（`Python/tests/test_word_helper.py`），实现前全部失败
- [x] 编写 `Python/src/word_helper.py` 初稿，190 行
- [x] 编写 `Python/src/README.md`
- [x] 21 项测试通过，2 项练习测试为 expected failure；从其他目录管道输入实测通过
- [x] 记录 CHANGELOG、对话归档并提交推送

## 留给学生

- T03：`ask_word` 最后一行的比较改为忽略英文大小写，之后删除测试中的 `expectedFailure`，并更新 `src/README.md` 判分规则。
- T10：`main` 汇总 `practice` 返回的 `(score, total)`，退出时显示总成绩，未作答显示“尚未作答”；同样删除装饰器并更新 README。
- 报告、考核表、源码 ZIP 由学生本人完成（Plan 第 6、8 节）。

## 提示词 02～05 已回答（2026-12-15）

- 04 发现：输入流结束或 Ctrl+C 时 `input` 抛出 traceback（第 106、108、115、166、168 行），是否处理待学生决定。
- 05 未检查项：报告、AI 使用表、考核表、附件命名，需学生提供材料后再查。
- AI 使用表须填实际发送的原话，不能把 Plan 中未原样发送的提示词当作已发生的交互。
