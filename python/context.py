# /// script
# dependencies = ["tiktoken"]
# ///
"""Keeps a conversation small enough: uv run python/context.py"""

import tiktoken

tokenizer = tiktoken.get_encoding("o200k_base")


def count_tokens(message: dict) -> int:
    return len(tokenizer.encode(message["content"]))


def make_it_fit(messages: list[dict], limit: int) -> list[dict]:
    """Drops the oldest messages. The instructions at the start always stay."""
    instructions, *others = messages
    while len(others) > 1 and sum(map(count_tokens, [instructions, *others])) > limit:
        others.pop(0)
    return [instructions, *others]


messages = [
    {"role": "system", "content": "Important fact: the user has a nut allergy."},
    {"role": "user", "content": "I'm planning a dinner for six friends on Saturday."},
    {"role": "assistant", "content": "That sounds lovely. What kind of food do you like?"},
    {"role": "user", "content": "Something Italian. Which dessert should I make?"},
]

for message in make_it_fit(messages, limit=35):
    print(message["role"], "-", message["content"])
