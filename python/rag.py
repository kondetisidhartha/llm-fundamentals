"""RAG in a few lines: python3 python/rag.py

This search counts shared words, so it runs without a model. A real app compares embeddings.
"""

import re

passages = [
    "Every employee gets 29 days of paid holiday a year.",
    "You can work from home two days a week.",
    "Report lost devices to the IT team on the same day.",
]


def find_words(text: str) -> set[str]:
    return set(re.findall(r"[a-z]{4,}", text.lower()))


def search(question: str, count: int = 2) -> list[str]:
    def score(passage: str) -> int:
        return len(find_words(question) & find_words(passage))

    best = sorted(passages, key=score, reverse=True)[:count]
    return [passage for passage in best if score(passage)]


def make_prompt(question: str) -> str | None:
    found = search(question)
    if not found:
        return None  # Do not ask the model at all: it would only guess.
    numbered = "\n".join(f"[{number}] {text}" for number, text in enumerate(found, 1))
    return (
        "Answer only from the passages and name the number of the passage.\n"
        'If they do not contain the answer, say "I cannot find that."\n\n'
        f"Passages:\n{numbered}\n\nQuestion: {question}"
    )


print(make_prompt("How many days of holiday do I get?"))
print(make_prompt("Is there a gym?"))
