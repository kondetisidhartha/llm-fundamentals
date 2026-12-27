"""Attention for one word, without any library: python3 python/attention.py"""

import math

# What "it" is looking for: [something alive, a place]
query = [1.0, 0.2]

# The label of every word, and what the word passes on
words = {
    "animal": {"key": [3, 0], "value": [0.9, 0.1]},
    "street": {"key": [0, 3], "value": [0.1, 0.8]},
    "because": {"key": [0, 0], "value": [0.0, 0.0]},
}


def multiply(a: list[float], b: list[float]) -> float:
    return sum(x * y for x, y in zip(a, b, strict=True))


def softmax(scores: list[float]) -> list[float]:
    powers = [math.exp(score) for score in scores]
    return [power / sum(powers) for power in powers]


# Real models also divide by the square root of the length, to keep the scores small.
scores = [multiply(query, word["key"]) / math.sqrt(len(query)) for word in words.values()]
shares = softmax(scores)
for name, share in zip(words, shares, strict=True):
    print(f"{name}: {share:.0%}")

# The new numbers for "it" are a mix of what the other words pass on.
values = [word["value"] for word in words.values()]
print([round(multiply(shares, column), 2) for column in zip(*values)])
