"""Rounds numbers to a few steps and back: python3 python/quantization.py"""

numbers = [0.738, -0.291, 0.004, 1.52, -1.13, 0.667]


def quantize(numbers: list[float], bits: int) -> tuple[list[int], float]:
    """Returns small whole numbers and one scale that belongs to all of them."""
    highest = 2 ** (bits - 1) - 1  # 127 for 8 bits, 7 for 4 bits
    scale = max(map(abs, numbers)) / highest
    return [round(number / scale) for number in numbers], scale


def restore(small: list[int], scale: float) -> list[float]:
    return [round(number * scale, 3) for number in small]


print("original:", numbers)
for bits in (8, 4, 2):
    small, scale = quantize(numbers, bits)
    restored = restore(small, scale)
    mistake = sum(abs(a - b) for a, b in zip(numbers, restored)) / len(numbers)
    print(f"{bits} bits: {small} -> {restored}, average mistake {mistake:.3f}")

for bits in (16, 8, 4):
    print(f"8 billion numbers with {bits} bits: {8e9 * bits / 8 / 1e9:.0f} GB")
