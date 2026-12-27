# /// script
# dependencies = ["numpy", "onnxruntime", "tokenizers<1"]
# ///
"""Records the embeddings of words and sentences.

Needs the folder of the model bge-small-en-v1.5 with model.onnx and tokenizer.json:
uv run python/record/embeddings.py ../ask-your-documents/app/search/model
"""

import sys
from pathlib import Path

import numpy as np
import onnxruntime
from ask import save
from tokenizers import Tokenizer

GROUPS = {
    "Animals": "cat kitten dog puppy lion horse",
    "Food": "apple banana bread cheese pizza coffee",
    "Vehicles": "car bus train bicycle airplane boat",
    "Feelings": "happy joyful sad angry afraid proud",
    "Jobs": "doctor nurse teacher pilot farmer lawyer",
    "Cities": "Paris London Berlin Tokyo Delhi Hyderabad",
    "Computers": "computer laptop phone software internet robot",
}
SENTENCES = [
    "Every employee gets 29 days of paid holiday.",
    "The office is closed on public holidays.",
    "Please clean the coffee machine every week.",
    "Report a stolen laptop to the IT team immediately.",
    "New colleagues have a trial period of six months.",
    "You can work from home two days a week.",
]
QUESTIONS = [
    "How much annual leave do I have?",
    "Somebody took my computer",
    "Can I do my job remotely?",
    "Who cleans the kitchen equipment?",
]
PREFIX = "Represent this sentence for searching relevant passages: "


def embed(texts: list[str]) -> np.ndarray:
    folder = Path(sys.argv[1])
    tokenizer = Tokenizer.from_file(str(folder / "tokenizer.json"))
    tokenizer.enable_padding()
    model = onnxruntime.InferenceSession(folder / "model.onnx", providers=["CPUExecutionProvider"])
    encoded = tokenizer.encode_batch(texts)
    ids = np.array([item.ids for item in encoded], dtype=np.int64)
    mask = np.array([item.attention_mask for item in encoded], dtype=np.int64)
    inputs = {"input_ids": ids, "attention_mask": mask, "token_type_ids": np.zeros_like(ids)}
    vectors = model.run(None, inputs)[0][:, 0]
    return vectors / np.linalg.norm(vectors, axis=1, keepdims=True)


def make_map(vectors: np.ndarray) -> list[list[float]]:
    """Presses 384 numbers into two (PCA) and scales them to 0..1."""
    centered = vectors - vectors.mean(axis=0)
    directions = np.linalg.svd(centered, full_matrices=False)[2][:2]
    points = centered @ directions.T
    points = (points - points.min(axis=0)) / (points.max(axis=0) - points.min(axis=0))
    return separate(points).round(3).tolist()


def separate(points: np.ndarray, width: float = 0.095, height: float = 0.062) -> np.ndarray:
    """Moves labels apart that would cover each other. The order stays roughly the same."""
    for _ in range(400):
        for a in range(len(points)):
            for b in range(a):
                gap = points[a] - points[b]
                overlap = np.array([width, height]) - np.abs(gap)
                if (overlap > 0).all():
                    axis = int(overlap[1] / height < overlap[0] / width)
                    step = np.zeros(2)
                    step[axis] = overlap[axis] / 2 * (1 if gap[axis] >= 0 else -1)
                    points[a] += step
                    points[b] -= step
        points = points.clip(0, 1)
    return points


if __name__ == "__main__":
    words = [(word, group) for group, names in GROUPS.items() for word in names.split()]
    vectors = embed([word for word, _ in words])
    data = {
        "words": [
            {"text": word, "group": group, "place": place}
            for (word, group), place in zip(words, make_map(vectors), strict=True)
        ],
        "similarity": (vectors @ vectors.T).astype(float).round(3).tolist(),
        "example": vectors[0].astype(float).round(3).tolist(),
        "sentences": SENTENCES,
        "questions": [
            {"text": question, "scores": scores}
            for question, scores in zip(
                QUESTIONS,
                (embed([PREFIX + text for text in QUESTIONS]) @ embed(SENTENCES).T)
                .astype(float)
                .round(3)
                .tolist(),
                strict=True,
            )
        ],
    }
    save("embeddings", data)
