"""Checks examples and writes them in the usual format: python3 python/fine_tuning.py"""

import json
import re

RULES = "You help the customers of an online shop. Be friendly and short."
examples = [
    ("Where is my parcel?", "Hi! Please send me your order number."),
    ("Can I send this back?", "No."),
    ("My number is 0170 5550199. Call me!", "Hi! We will call you today."),
    ("Do you ship to Spain?", "Hi! Yes, it takes about five days."),
    ("do you ship to spain?", "Hi! No, only to Germany."),
]


def find_problem(question: str, answer: str, seen: set[str]) -> str | None:
    if question.lower() in seen:
        return "the question is there twice"
    if re.search(r"\d[\d ]{6,}\d", question + answer):
        return "looks like a phone number"
    if not answer.startswith("Hi!"):
        return "wrong style"
    return None


seen: set[str] = set()
lines = []
for question, answer in examples:
    if problem := find_problem(question, answer, seen):
        print(f"Removed ({problem}): {question}")
        continue
    seen.add(question.lower())
    messages = [
        {"role": "system", "content": RULES},
        {"role": "user", "content": question},
        {"role": "assistant", "content": answer},
    ]
    lines.append(json.dumps({"messages": messages}))

# One example per line (JSONL). Many fine-tuning services expect this form.
print("\n".join(lines))
