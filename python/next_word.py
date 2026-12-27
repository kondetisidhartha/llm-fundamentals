"""Shows what temperature does: python3 python/next_word.py"""

import random

# What Llama 3.2 predicts after "The cat sat on the"
words = {"mat": 0.376, "windows": 0.172, "table": 0.057, "couch": 0.054, "floor": 0.045}


def apply_temperature(words: dict[str, float], temperature: float) -> dict[str, float]:
    changed = {word: share ** (1 / temperature) for word, share in words.items()}
    total = sum(changed.values())
    return {word: share / total for word, share in changed.items()}


for temperature in (0.2, 1, 2):
    shares = apply_temperature(words, temperature)
    chosen = random.choices(list(shares), weights=shares.values(), k=8)
    print(temperature, {word: round(share, 2) for word, share in shares.items()})
    print("   ", " ".join(chosen))
