"""Counts the numbers in Llama 3.2 (3B): python3 python/transformer.py"""

layers = 28
width = 3072  # Numbers for each token
heads = 24
shared_heads = 8  # Several heads share one key and value, which saves memory
head_size = 128
inner = 8192  # The feed-forward part is wider inside
vocabulary = 128_256

query_and_output = 2 * width * heads * head_size
key_and_value = 2 * width * shared_heads * head_size
attention = layers * (query_and_output + key_and_value)
feed_forward = layers * 3 * width * inner
embedding = vocabulary * width  # Used at the beginning and again at the end
norms = (2 * layers + 1) * width  # They keep the numbers in a good range

total = attention + feed_forward + embedding + norms
for name, count in {
    "attention": attention,
    "feed-forward": feed_forward,
    "embedding": embedding,
    "norms": norms,
}.items():
    print(f"{name:>12}: {count:>13,} ({count / total:.1%})")
print(f"{'total':>12}: {total:>13,}")
