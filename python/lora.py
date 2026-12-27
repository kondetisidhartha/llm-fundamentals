"""Adds a small adapter to a table: python3 python/lora.py"""

Table = list[list[float]]


def multiply(a: Table, b: Table) -> Table:
    return [[sum(x * y for x, y in zip(row, column)) for column in zip(*b)] for row in a]


def add(a: Table, b: Table) -> Table:
    return [[x + y for x, y in zip(*rows)] for rows in zip(a, b)]


def count(table: Table) -> int:
    return sum(map(len, table))


# The frozen model: 4 rows and 4 columns
model = [[1.0, 0.0, 0.0, 0.0], [0.0, 1.0, 0.0, 0.0], [0.0, 0.0, 1.0, 0.0], [0.0, 0.0, 0.0, 1.0]]

# The adapter with rank 1. Only these numbers are trained.
down = [[0.5], [0.0], [1.0], [0.0]]
up = [[0.2, 0.0, 0.4, 0.0]]

change = multiply(down, up)
print("numbers in the model:", count(model), "| in the adapter:", count(down) + count(up))
for row in add(model, change):
    print(row)

# The same for a real table
width, rank = 3072, 16
print(f"real table: {2 * width * rank / width**2:.1%} of the numbers")
