"""A router that chooses two of four experts: python3 python/experts.py"""

import math

experts = {
    "A": lambda x: x * 2,
    "B": lambda x: x + 10,
    "C": lambda x: -x,
    "D": lambda x: x * x,
}
# What the router has learned: points for each expert and kind of token
router = {
    "word": {"A": 2.0, "B": 1.0, "C": -1.0, "D": 0.0},
    "number": {"A": -1.0, "B": 0.5, "C": 0.0, "D": 3.0},
}


def run(kind: str, x: float, active: int = 2) -> float:
    points = router[kind]
    chosen = sorted(points, key=points.get, reverse=True)[:active]
    powers = {name: math.exp(points[name]) for name in chosen}
    shares = {name: power / sum(powers.values()) for name, power in powers.items()}
    print(kind, {name: f"{share:.0%}" for name, share in shares.items()})
    # Only the chosen experts calculate something. The others do nothing.
    return sum(share * experts[name](x) for name, share in shares.items())


print(round(run("word", 3.0), 2))
print(round(run("number", 3.0), 2))
