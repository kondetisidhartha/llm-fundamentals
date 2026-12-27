"""Measures how fast a model reads and writes: uv run python/record/kv_cache.py"""

import json
import urllib.request

from ask import MODEL, SERVER, post, save

SENTENCE = "The lamp in room {number} is on the table next to the window. "
FACTS = {
    "layers": "llama.block_count",
    "heads": "llama.attention.head_count",
    "cacheHeads": "llama.attention.head_count_kv",
    "headSize": "llama.attention.key_length",
    "width": "llama.embedding_length",
    "inner": "llama.feed_forward_length",
    "words": "llama.vocab_size",
    "parameters": "general.parameter_count",
}


def measure(prompt: str, length: int = 32) -> dict:
    options = {"num_predict": length, "temperature": 0, "num_ctx": 8192}
    data = post("generate", {"prompt": prompt, "raw": True, "options": options})
    return {
        "tokens": data["prompt_eval_count"],
        "read": round(data["prompt_eval_duration"] / 1e6),
        "perToken": round(data["eval_duration"] / 1e6 / data["eval_count"], 1),
    }


def make_text(name: str, sentences: int) -> str:
    """The name at the beginning makes sure that nothing is in the cache yet."""
    return f"{name}. " + "".join(SENTENCE.format(number=number) for number in range(sentences))


if __name__ == "__main__":
    measure("Warm up", 5)
    runs = []
    for sentences in (6, 30, 60, 120, 240):
        text = make_text(f"House {sentences}", sentences)
        first = measure(text + "Question: Where is the lamp? Answer:")
        again = measure(text + "Question: What is next to the window? Answer:")
        runs.append({"first": first, "again": again})
        print(first, again)

    request = urllib.request.Request(f"{SERVER}/api/show", json.dumps({"model": MODEL}).encode())
    with urllib.request.urlopen(request) as response:
        shown = json.load(response)
    with urllib.request.urlopen(f"{SERVER}/api/tags") as response:
        size = next(item["size"] for item in json.load(response)["models"] if item["name"] == MODEL)
    model = {name: shown["model_info"].get(key) for name, key in FACTS.items()}
    model |= {"quantization": shown["details"]["quantization_level"], "bytes": size}
    print(model)
    save("kv-cache", {"model": model, "runs": runs})
