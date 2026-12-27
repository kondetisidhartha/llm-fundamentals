"""Trains a tiny model that guesses the next letter: python3 python/training.py"""

import math
import random

TEXT = "the cat sat on the mat. the dog sat on the sofa. "
LETTERS = sorted(set(TEXT))
LEARNING_RATE = 5

# One number for every pair: how well does this letter follow that one?
model = {a: dict.fromkeys(LETTERS, 0.0) for a in LETTERS}
pairs = list(zip(TEXT, TEXT[1:]))


def predict(letter: str) -> dict[str, float]:
    powers = {other: math.exp(score) for other, score in model[letter].items()}
    total = sum(powers.values())
    return {other: power / total for other, power in powers.items()}


for step in range(201):
    guesses = [(letter, right, predict(letter)) for letter, right in pairs]
    if step % 50 == 0:
        loss = -sum(math.log(guess[right]) for _, right, guess in guesses) / len(pairs)
        print(f"step {step}: loss {loss:.2f}")
    for letter, right, guess in guesses:
        for other, share in guess.items():
            mistake = share - (other == right)
            model[letter][other] -= LEARNING_RATE * mistake / len(pairs)

text = "t"
while len(text) < 40:
    guess = predict(text[-1])
    text += random.choices(list(guess), list(guess.values()))[0]
print(text)
