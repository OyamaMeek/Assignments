import json
import random
from pathlib import Path

DATA_DIR = Path(__file__).resolve().parent
QUIZ_SIZE = 10
DEFAULT_WORDS = [
    ("library", "图书馆"), ("campus", "校园"), ("classroom", "教室"), ("lecture", "讲座"),
    ("textbook", "教科书"), ("notebook", "笔记本"), ("homework", "家庭作业"), ("exam", "考试"),
    ("semester", "学期"), ("dictionary", "词典"), ("vocabulary", "词汇"), ("grammar", "语法"),
    ("keyboard", "键盘"), ("screen", "屏幕"), ("folder", "文件夹"), ("file", "文件"),
    ("program", "程序"), ("function", "函数"), ("variable", "变量"), ("loop", "循环"),
    ("list", "列表"), ("string", "字符串"), ("input", "输入"), ("output", "输出"),
]


def report(path, problem):
    print(f"文件 {path} 有误：{problem}")
    return None


def load_vocab(code):
    path = DATA_DIR / f"vocab_{code}.txt"
    try:
        if not path.exists():
            path.write_text("".join(f"{en}\t{zh}\n" for en, zh in DEFAULT_WORDS), encoding="utf-8")
            print(f"已生成词库 {path}")
        lines = path.read_text(encoding="utf-8").splitlines()
    except (OSError, UnicodeDecodeError) as err:
        return report(path, err)
    vocab = {}
    seen_en, seen_zh = set(), set()
    for num, line in enumerate(lines, 1):
        if not line.strip():
            continue
        parts = [part.strip() for part in line.split("\t")]
        if len(parts) != 2 or not parts[0] or not parts[1]:
            return report(path, f"第 {num} 行应为“英文<Tab>中文”")
        en, zh = parts
        if en.lower() in seen_en or zh in seen_zh:
            return report(path, f"第 {num} 行的 {en} / {zh} 与前面的词重复")
        vocab[en] = zh
        seen_en.add(en.lower())
        seen_zh.add(zh)
    if len(vocab) < 20:
        return report(path, f"只有 {len(vocab)} 个有效词，至少需要 20 个")
    return vocab


def load_review(code):
    path = DATA_DIR / f"review_{code}.json"
    if not path.exists():
        return {}
    try:
        review = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, UnicodeDecodeError, json.JSONDecodeError) as err:
        return report(path, err)
    if not isinstance(review, dict):
        return report(path, "内容应为以单词为键的字典")
    for word, rec in review.items():
        ok = isinstance(rec, dict) and type(rec.get("correct")) is int and type(rec.get("total")) is int
        if not ok or type(rec.get("wrong")) is not bool or not 0 <= rec["correct"] <= rec["total"]:
            return report(path, f"{word} 的记录不合法")
    return review


def save_review(code, review):
    path = DATA_DIR / f"review_{code}.json"
    temp = path.with_name(path.name + ".tmp")
    try:
        temp.write_text(json.dumps(review, ensure_ascii=False, indent=2), encoding="utf-8")
        temp.replace(path)
    except OSError as err:
        print(f"保存 {path} 失败：{err}\n本题结果未保存，已停止出题")
        return False
    return True


def get_level(rec):
    if rec is None or rec["total"] == 0:
        return 0
    rate = rec["correct"] / rec["total"]
    if rate < 0.6:
        return 0
    return 1 if rate < 0.8 else 2


def pick_words(vocab, review):
    groups = [[], [], []]
    for en in vocab:
        groups[get_level(review.get(en))].append(en)
    words = []
    for group in groups:
        random.shuffle(group)
        words += group
    return words[:QUIZ_SIZE]


def pending_words(vocab, review):
    words = [en for en in vocab if en in review and review[en]["wrong"]]
    random.shuffle(words)
    return words


def choose(prompt, options):
    choice = input(prompt).strip()
    while choice not in options:
        choice = input("无效选项，请重新输入 > ").strip()
    return choice


def ask_word(question, answer, label):
    reply = ""
    while reply == "":
        reply = input(f"{label} {question} > ").strip()
    if reply == "/q":
        return None
    return reply == answer


def record_answer(code, review, en, ok, retry):
    rec = dict(review.get(en, {"correct": 0, "total": 0, "wrong": False}))
    rec["total"] += 1
    if ok:
        rec["correct"] += 1
        if retry:
            rec["wrong"] = False
    else:
        rec["wrong"] = True
    updated = dict(review)
    updated[en] = rec
    if not save_review(code, updated):
        return False
    review[en] = rec
    return True


def practice(code, vocab, review, retry):
    direction = choose("1 中译英  2 英译中 > ", ["1", "2"])
    mode = "中译英" if direction == "1" else "英译中"
    words = pending_words(vocab, review) if retry else pick_words(vocab, review)
    score = total = 0
    stopped = False
    while words and not stopped:
        for en in words:
            question, answer = (vocab[en], en) if direction == "1" else (en, vocab[en])
            ok = ask_word(question, answer, f"第 {total + 1} 题 [{mode}]")
            if ok is None or not record_answer(code, review, en, ok, retry):
                stopped = True
                break
            total += 1
            if ok:
                score += 1
                print(f"回答正确，当前得分 {score}/{total}")
            else:
                print(f"回答错误，正确答案是 {answer}，当前得分 {score}/{total}")
        words = pending_words(vocab, review) if retry else []
    if retry:
        left = len(pending_words(vocab, review))
        print("本次错题已全部答对" if left == 0 else f"还剩 {left} 个错题待练")
    print("本轮尚未作答" if total == 0 else f"本轮得分 {score}/{total}，正确率 {score / total * 100:.1f}%")
    return score, total


def main():
    code = input("请输入学号后四位：").strip()
    while len(code) != 4 or not (code.isascii() and code.isdigit()):
        code = input("需要恰好四个半角数字，请重新输入：").strip()
    vocab = load_vocab(code)
    review = load_review(code) if vocab else None
    if review is None:
        return
    levels = [0, 0, 0]
    for en in vocab:
        levels[get_level(review.get(en))] += 1
    print(f"词库共 {len(vocab)} 个词，待重练 {len(pending_words(vocab, review))} 个")
    print(f"不熟 {levels[0]} 个，一般 {levels[1]} 个，熟练 {levels[2]} 个")
    while True:
        choice = choose("\n1 常规抽查  2 错题重练  0 退出 > ", ["1", "2", "0"])
        if choice == "0":
            break
        if choice == "2" and not pending_words(vocab, review):
            print("错题本是空的，先做一轮常规抽查吧")
            continue
        practice(code, vocab, review, choice == "2")
    print(f"剩余错题 {len(pending_words(vocab, review))} 个，再见")


if __name__ == "__main__":
    main()
