"""Compares meanings with cosine similarity: python3 python/embeddings.py"""

from math import hypot

# Tiny embeddings with three numbers: is it alive, is it a pet, can you drive it?
cat = [0.9, 0.8, 0.0]
dog = [0.9, 0.9, 0.0]
car = [0.0, 0.1, 0.9]


def cosine_similarity(a: list[float], b: list[float]) -> float:
    """1 means the same direction, 0 means nothing in common."""
    same_direction = sum(x * y for x, y in zip(a, b, strict=True))
    return same_direction / (hypot(*a) * hypot(*b))


print("cat and dog:", round(cosine_similarity(cat, dog), 2))
print("cat and car:", round(cosine_similarity(cat, car), 2))
