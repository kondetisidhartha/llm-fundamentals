"""Learns from votes what people like: python3 python/feedback.py"""

import math

# Each vote: the better answer first
votes = [
    ("Hi! It arrives tomorrow.", "Tomorrow."),
    ("Hi! Yes, we do.", "Yes, we do, because we always do that and have done it for years."),
    ("Hi! Please send me the number.", "Number?"),
    ("Sorry, that is not possible.", "No."),
]


def describe(answer: str) -> list[float]:
    """What the model can see: a greeting, an apology and the length."""
    return [float("Hi!" in answer), float("Sorry" in answer), len(answer) / 50]


def score(answer: str) -> float:
    return sum(w * x for w, x in zip(weights, describe(answer)))


weights = [0.0, 0.0, 0.0]
for _ in range(200):
    for better, worse in votes:
        chance = 1 / (1 + math.exp(score(worse) - score(better)))
        for index, (x, y) in enumerate(zip(describe(better), describe(worse))):
            weights[index] += 0.1 * (1 - chance) * (x - y)

print("greeting {:.1f}, apology {:.1f}, length {:.1f}".format(*weights))
for answer in ["Hi! It is on the way.", "On the way.", "Hi! Hi! Hi!"]:
    print(f"{score(answer):.1f}  {answer}")  # The last one is a trick, and it works quite well
