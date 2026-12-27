"""Records what the model predicts: uv run python/record/next_word.py"""

from ask import next_words, save

PROMPTS = [
    "The cat sat on the",
    "The capital of France is",
    "My favourite food is",
    "Good morning! How are",
    "I opened the box and found",
]
START = "The robot opened the door and"
STEPS, CHOICES = 5, 4


def record_story() -> dict[str, list]:
    """Every sentence that can be written by choosing one of the likely words in each step."""
    story, texts = {}, [START]
    for _ in range(STEPS):
        following = []
        for text in texts:
            story[text] = next_words(text, CHOICES)
            following += [text + token for token, _ in story[text]]
        texts = following
    return story


if __name__ == "__main__":
    predictions = [{"text": text, "words": next_words(text, 20)} for text in PROMPTS]
    save("next-word", {"predictions": predictions, "start": START, "story": record_story()})
