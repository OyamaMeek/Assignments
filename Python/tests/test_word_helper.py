import contextlib
import importlib.util
import io
import json
import os
import shutil
import subprocess
import sys
import unittest
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src" / "word_helper.py"
WORK = ROOT / ".work"


def right(question, answer):
    return answer


def wrong(question, answer):
    return "zzz"


def fresh_module(name):
    folder = WORK / name
    shutil.rmtree(folder, ignore_errors=True)
    folder.mkdir(parents=True)
    shutil.copy(SRC, folder / "word_helper.py")
    spec = importlib.util.spec_from_file_location("word_helper_" + name, folder / "word_helper.py")
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def run(module, replies):
    answers = {}
    for en, zh in module.DEFAULT_WORDS:
        answers[zh] = en
        answers[en] = zh
    queue = list(replies)
    asked = []

    def fake_input(prompt):
        print(prompt, end="")
        reply = queue.pop(0)
        if callable(reply):
            question = prompt.split("] ", 1)[1].rsplit(" > ", 1)[0]
            asked.append(question)
            reply = reply(question, answers[question])
        print(reply)
        return reply

    out = io.StringIO()
    with mock.patch("builtins.input", fake_input), contextlib.redirect_stdout(out):
        module.main()
    if queue:
        raise AssertionError(f"还有未使用的输入：{queue}\n{out.getvalue()}")
    return out.getvalue(), asked


def read_review(module, code="0621"):
    return json.loads((module.DATA_DIR / f"review_{code}.json").read_text(encoding="utf-8"))


def quiet(func, *args):
    with contextlib.redirect_stdout(io.StringIO()):
        return func(*args)


class WordHelperTest(unittest.TestCase):
    def setUp(self):
        self.m = fresh_module(self.id().rsplit(".", 1)[1])
        self.en_of = {zh: en for en, zh in self.m.DEFAULT_WORDS}

    def test_t01_code_input_and_vocab_creation(self):
        out, _ = run(self.m, ["621", "0a21", "０６２１", "0621", "0"])
        self.assertEqual(out.count("四个半角数字"), 3)
        lines = (self.m.DATA_DIR / "vocab_0621.txt").read_text(encoding="utf-8").splitlines()
        self.assertEqual(len(lines), 24)
        self.assertTrue(all(line.count("\t") == 1 for line in lines))
        self.assertIn("24", out)

    def test_t02_vocab_edits_kept_and_codes_independent(self):
        run(self.m, ["0621", "0"])
        path = self.m.DATA_DIR / "vocab_0621.txt"
        path.write_text(path.read_text(encoding="utf-8").replace("library\t图书馆", "library\t图书室"), encoding="utf-8")
        run(self.m, ["0621", "0"])
        self.assertEqual(quiet(self.m.load_vocab, "0621")["library"], "图书室")
        run(self.m, ["1234", "0"])
        self.assertEqual(quiet(self.m.load_vocab, "1234")["library"], "图书馆")

    def test_t03_strip_spaces_and_chinese_exact(self):
        padded = lambda q, a: "  " + a + "  "
        out, asked = run(self.m, ["0621", "1", "1", padded, "/q", "1", "2", right, "/q", "0"])
        self.assertEqual(out.count("本轮得分 1/1"), 2)
        review = read_review(self.m)
        self.assertEqual(review[self.en_of[asked[0]]], {"correct": 1, "total": 1, "wrong": False})
        self.assertEqual(review[asked[1]]["correct"], 1)

    # 练习 T03：在 ask_word 里让英文判分忽略大小写，完成后删除下一行
    @unittest.expectedFailure
    def test_t03_exercise_ignore_case(self):
        upper = lambda q, a: "  " + a.upper() + "  "
        out, _ = run(self.m, ["0621", "1", "1", upper, "/q", "0"])
        self.assertIn("本轮得分 1/1", out)

    def test_t04_invalid_input_and_quit_early(self):
        out, asked = run(self.m, ["0621", "9", "1", "3", "1", "", "   ", right, wrong, "/q", "0"])
        self.assertIn("无效选项", out)
        self.assertIn("本轮得分 1/2，正确率 50.0%", out)
        review = read_review(self.m)
        self.assertEqual(review[self.en_of[asked[0]]], {"correct": 1, "total": 1, "wrong": False})
        self.assertEqual(review[self.en_of[asked[1]]], {"correct": 0, "total": 1, "wrong": True})
        self.assertEqual(len(review), 2)

    def test_t05_no_answers_no_division_error(self):
        out, asked = run(self.m, ["0621", "2", "1", "1", "/q", "0"])
        self.assertIn("错题本是空的", out)
        self.assertIn("本轮尚未作答", out)
        self.assertEqual(asked, [])

    def test_t06_retry_only_wrong_words(self):
        _, first = run(self.m, ["0621", "1", "1", wrong, right, wrong, "/q", "0"])
        out, again = run(self.m, ["0621", "2", "1", right, right, "0"])
        self.assertIn("待重练 2", out)
        self.assertEqual(sorted(again), sorted([first[0], first[2]]))
        self.assertIn("本次错题已全部答对", out)
        self.assertIn("本轮得分 2/2", out)
        self.assertTrue(all(not r["wrong"] for r in read_review(self.m).values()))

    def test_t07_retry_keeps_unpassed_word_and_history(self):
        run(self.m, ["0621", "1", "1", wrong, wrong, "/q", "0"])
        out, asked = run(self.m, ["0621", "2", "1", right, wrong, wrong, "/q", "0"])
        self.assertEqual(asked[1], asked[2])
        self.assertIn("还剩 1 个", out)
        self.assertNotIn("全部答对", out)
        review = read_review(self.m)
        passed, left = self.en_of[asked[0]], self.en_of[asked[1]]
        self.assertEqual(review[passed], {"correct": 1, "total": 2, "wrong": False})
        self.assertEqual(review[left], {"correct": 0, "total": 3, "wrong": True})
        out, last = run(self.m, ["0621", "2", "1", right, "0"])
        self.assertEqual(last, [asked[1]])
        self.assertIn("本次错题已全部答对", out)
        self.assertEqual(read_review(self.m)[left], {"correct": 1, "total": 4, "wrong": False})
        self.assertEqual(self.m.get_level(read_review(self.m)[left]), 0)

    def test_t07_regular_right_answer_keeps_wrong_mark(self):
        review = {en: {"correct": 5, "total": 5, "wrong": False} for en, _ in self.m.DEFAULT_WORDS}
        review["loop"] = {"correct": 0, "total": 1, "wrong": True}
        (self.m.DATA_DIR / "review_0621.json").write_text(json.dumps(review), encoding="utf-8")
        _, asked = run(self.m, ["0621", "1", "2", right, "/q", "0"])
        self.assertEqual(asked, ["loop"])
        self.assertEqual(read_review(self.m)["loop"], {"correct": 1, "total": 2, "wrong": True})

    def test_t08_level_boundaries(self):
        records = [None, (0, 0), (2, 5), (3, 5), (7, 10), (4, 5), (5, 5)]
        levels = [self.m.get_level(r if r is None else {"correct": r[0], "total": r[1], "wrong": False}) for r in records]
        self.assertEqual(levels, [0, 0, 0, 1, 1, 2, 2])

    def test_t09_pick_words_by_level(self):
        vocab = quiet(self.m.load_vocab, "0621")
        words = list(vocab)
        review = {}
        for i, en in enumerate(words):
            counts = (0, 1) if i < 3 else (3, 5) if i < 7 else (5, 5)
            review[en] = {"correct": counts[0], "total": counts[1], "wrong": False}
        heads = set()
        for _ in range(100):
            picked = self.m.pick_words(vocab, review)
            self.assertEqual(len(set(picked)), 10)
            self.assertEqual(set(picked[:3]), set(words[:3]))
            self.assertEqual(set(picked[3:7]), set(words[3:7]))
            self.assertTrue(set(picked[7:]) <= set(words[7:]))
            heads.add(tuple(picked[:3]))
        self.assertGreater(len(heads), 1)
        review = {en: {"correct": 0, "total": 1, "wrong": False} for en in words[:12]}
        review.update({en: {"correct": 1, "total": 1, "wrong": False} for en in words[12:]})
        self.assertTrue(set(self.m.pick_words(vocab, review)) <= set(words[:12]))

    def test_t10_round_scores(self):
        out, _ = run(self.m, ["0621", "1", "1", right, wrong, "/q", "2", "1", right, "0"])
        self.assertIn("本轮得分 1/2，正确率 50.0%", out)
        self.assertIn("本轮得分 1/1，正确率 100.0%", out)

    # 练习 T10：在 main 里汇总本次启动的所有轮次，完成后删除下一行
    @unittest.expectedFailure
    def test_t10_exercise_session_total(self):
        out, _ = run(self.m, ["0621", "1", "1", right, wrong, "/q", "2", "1", right, "0"])
        self.assertIn("2/3", out)
        self.assertIn("66.7%", out)
        out, _ = run(self.m, ["0621", "0"])
        self.assertIn("尚未作答", out)

    def check_bad_file(self, name, content, reason):
        quiet(self.m.load_vocab, "0621")
        path = self.m.DATA_DIR / name
        if callable(content):
            content = content(path.read_text(encoding="utf-8"))
        path.write_text(content, encoding="utf-8")
        out, _ = run(self.m, ["0621"])
        self.assertIn(name, out)
        self.assertIn(reason, out)
        self.assertEqual(path.read_text(encoding="utf-8"), content)

    def test_t11_duplicate_english(self):
        self.check_bad_file("vocab_0621.txt", lambda t: t + "Library\t图书室\n", "重复")

    def test_t11_duplicate_chinese(self):
        self.check_bad_file("vocab_0621.txt", lambda t: t + "bookroom\t图书馆\n", "重复")

    def test_t11_missing_column(self):
        self.check_bad_file("vocab_0621.txt", lambda t: t + "\nmouse\n", "第 26 行")

    def test_t11_too_few_words(self):
        self.check_bad_file("vocab_0621.txt", lambda t: "".join(t.splitlines(True)[:19]), "19")

    def test_t11_broken_json(self):
        self.check_bad_file("review_0621.json", "{bad", "review_0621.json")

    def test_t11_correct_above_total(self):
        self.check_bad_file("review_0621.json", '{"loop": {"correct": 3, "total": 2, "wrong": true}}', "loop")

    def test_save_failure_stops_and_keeps_old_state(self):
        (self.m.DATA_DIR / "review_0621.json.tmp").mkdir()
        out, asked = run(self.m, ["0621", "1", "1", wrong, "0"])
        self.assertEqual(len(asked), 1)
        self.assertIn("review_0621.json", out)
        self.assertIn("本题结果未保存", out)
        self.assertIn("剩余错题 0 个", out)
        self.assertFalse((self.m.DATA_DIR / "review_0621.json").exists())

    def test_t12_run_from_other_directory(self):
        folder = self.m.DATA_DIR
        elsewhere = folder / "elsewhere"
        elsewhere.mkdir()
        env = dict(os.environ, PYTHONIOENCODING="utf-8")

        def launch(text):
            return subprocess.run([sys.executable, str(folder / "word_helper.py")], input=text, cwd=elsewhere,
                                  env=env, capture_output=True, encoding="utf-8", timeout=30)

        first = launch("0621\n1\n1\nzzz\n/q\n0\n")
        self.assertEqual(first.returncode, 0, first.stderr)
        self.assertTrue((folder / "vocab_0621.txt").exists())
        self.assertEqual(list(elsewhere.iterdir()), [])
        word = next(iter(read_review(self.m)))
        second = launch(f"0621\n2\n1\n{word}\n0\n")
        self.assertEqual(second.returncode, 0, second.stderr)
        self.assertIn("本次错题已全部答对", second.stdout)


if __name__ == "__main__":
    unittest.main()
