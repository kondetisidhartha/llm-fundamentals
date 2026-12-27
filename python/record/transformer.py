# /// script
# dependencies = ["numpy", "onnx", "onnxruntime", "tokenizers<1"]
# ///
"""Records how the numbers of a word change from layer to layer.

uv run python/record/transformer.py ../ask-your-documents/app/search/model
"""

import sys
from pathlib import Path

import numpy as np
import onnx
import onnxruntime
from ask import save
from tokenizers import Tokenizer

WORD = "bank"
SENTENCES = [
    "The bank of the river was muddy.",
    "We sat on the bank and watched the boats.",
    "She opened a bank account with her money.",
    "The bank raised the interest on my loan.",
]


def compare(vectors: np.ndarray) -> list[list[float]]:
    vectors = vectors / np.linalg.norm(vectors, axis=1, keepdims=True)
    return (vectors @ vectors.T).astype(float).round(3).tolist()


if __name__ == "__main__":
    folder = Path(sys.argv[1])
    tokenizer = Tokenizer.from_file(str(folder / "tokenizer.json"))
    model = onnx.load(folder / "model.onnx")
    outputs = [name for node in model.graph.node for name in node.output]
    # The numbers at the start and after each of the 12 layers
    names = ["/embeddings/LayerNorm/Add_1_output_0"]
    names += [f"/encoder/layer.{number}/output/LayerNorm/Add_1_output_0" for number in range(11)]
    assert set(names) <= set(outputs), "This model has other names for its layers."
    for name in names:
        model.graph.output.append(onnx.helper.make_tensor_value_info(name, onnx.TensorProto.FLOAT, None))
    names.append("last_hidden_state")  # The model already returns the last layer
    session = onnxruntime.InferenceSession(model.SerializeToString(), providers=["CPUExecutionProvider"])
    vectors = []
    for sentence in SENTENCES:
        encoded = tokenizer.encode(sentence)
        ids = np.array([encoded.ids], dtype=np.int64)
        inputs = {"input_ids": ids, "attention_mask": np.ones_like(ids), "token_type_ids": np.zeros_like(ids)}
        place = encoded.tokens.index(WORD)
        vectors.append([layer[0, place] for layer in session.run(names, inputs)])
    layers = [compare(np.array(layer)) for layer in zip(*vectors, strict=True)]
    for layer in layers:
        print(layer[0][1:], layer[1][2:], layer[2][3:])
    save("transformer", {"word": WORD, "sentences": SENTENCES, "layers": layers})
