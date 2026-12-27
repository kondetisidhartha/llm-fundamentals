"""Shows that a cache gives the same result with less work: python3 python/kv_cache.py"""

import math

calculated = 0


def make_key_and_value(token: str) -> tuple[list[float], list[float]]:
    """In a real model, this is the expensive part."""
    global calculated
    calculated += 1
    number = sum(map(ord, token))
    return [math.sin(number), math.cos(number)], [number % 7, number % 5]


def attend(query: list[float], keys: list[list[float]], values: list[list[float]]) -> list[float]:
    powers = [math.exp(sum(q * k for q, k in zip(query, key))) for key in keys]
    shares = [power / sum(powers) for power in powers]
    return [round(sum(s * v for s, v in zip(shares, column)), 4) for column in zip(*values)]


def run(tokens: list[str], has_cache: bool) -> list[list[float]]:
    results, cache = [], []
    for position in range(1, len(tokens) + 1):
        if has_cache:
            cache.append(make_key_and_value(tokens[position - 1]))
        else:
            cache = [make_key_and_value(token) for token in tokens[:position]]
        keys, values = zip(*cache)
        results.append(attend(keys[-1], keys, values))
    return results


text = "the cat sat on the mat and fell asleep".split()
slow = run(text, has_cache=False)
print("without cache:", calculated)
calculated = 0
fast = run(text, has_cache=True)
print("with cache:", calculated)
print("same result:", slow == fast)
