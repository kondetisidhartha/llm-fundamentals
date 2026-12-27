# /// script
# dependencies = ["tiktoken"]
# ///
"""Shows the tokens of a text: uv run python/tokens.py "Hello world" """

import sys

import tiktoken

tokenizer = tiktoken.get_encoding("o200k_base")  # Used by GPT-4o

text = " ".join(sys.argv[1:]) or "strawberry"
ids = tokenizer.encode(text)
pieces = [tokenizer.decode([token]) for token in ids]

print(ids)
print(pieces)
print(len(ids), "tokens")
