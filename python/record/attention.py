# /// script
# dependencies = ["numpy", "onnx", "onnxruntime", "tokenizers<1"]
# ///
"""Records where a small model looks when it reads a sentence.

uv run python/record/attention.py ../ask-your-documents/app/search/model
"""

import sys
from pathlib import Path

import numpy as np
import onnx
import onnxruntime
from ask import save
from tokenizers import Tokenizer

SENTENCES = [
    "The bank of the river was muddy.",
    "She opened a bank account with her money.",
    "The animal did not cross the street because it was too tired.",
    "The animal did not cross the street because it was too wide.",
]
# (layer, head), counted from 0. I looked for heads with a pattern that is easy to see.
HEADS = {"related": (0, 4), "refers": (9, 9), "previous": (0, 2), "next": (1, 11)}


def load(folder: Path) -> tuple[onnxruntime.InferenceSession, list[str]]:
    """Makes the attention visible, which the model normally keeps to itself."""
    model = onnx.load(folder / "model.onnx")
    names = [node.output[0] for node in model.graph.node if node.op_type == "Softmax"]
    for name in names:
        model.graph.output.append(onnx.helper.make_tensor_value_info(name, onnx.TensorProto.FLOAT, None))
    session = onnxruntime.InferenceSession(model.SerializeToString(), providers=["CPUExecutionProvider"])
    return session, names


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    tokenizer = Tokenizer.from_file(str(folder / "tokenizer.json"))
    session, names = load(folder)
    sentences = []
    for sentence in SENTENCES:
        encoded = tokenizer.encode(sentence)
        ids = np.array([encoded.ids], dtype=np.int64)
        inputs = {"input_ids": ids, "attention_mask": np.ones_like(ids), "token_type_ids": np.zeros_like(ids)}
        layers = np.stack([layer[0] for layer in session.run(names, inputs)])
        weights = {name: layers[place] for name, place in HEADS.items()} | {"all": layers.mean(axis=(0, 1))}
        sentences.append(
            {"words": encoded.tokens, "weights": {k: v.astype(float).round(3).tolist() for k, v in weights.items()}}
        )
    save("attention", {"heads": HEADS, "sentences": sentences})
