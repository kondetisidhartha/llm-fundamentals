"""Asks a model that runs on this computer with Ollama."""

import json
import math
import os
import urllib.request
from pathlib import Path

SERVER = os.environ.get("OLLAMA_URL", "http://127.0.0.1:11434")
MODEL = "llama3.2:3b"
SOURCE = Path(__file__).parents[2] / "src"


def post(path: str, data: dict) -> dict:
    data = {"model": MODEL, "stream": False} | data
    request = urllib.request.Request(f"{SERVER}/api/{path}", json.dumps(data).encode())
    with urllib.request.urlopen(request, timeout=120) as response:
        return json.load(response)


def next_words(text: str, count: int) -> list[list]:
    """The most likely next tokens with their probabilities."""
    options = {"num_predict": 1, "temperature": 0}
    data = {"prompt": text, "raw": True, "logprobs": True, "top_logprobs": count, "options": options}
    choices = post("generate", data)["logprobs"][0]["top_logprobs"]
    return [[item["token"], round(math.exp(item["logprob"]), 4)] for item in choices]


def chat(messages: list[dict], length: int = 160) -> str:
    options = {"num_predict": length, "temperature": 0, "seed": 1}
    return post("chat", {"messages": messages, "options": options})["message"]["content"].strip()


def answer_with_tools(messages: list[dict], tools: list[dict]) -> dict:
    """The next message of the model: either a text or calls of tools."""
    options = {"num_predict": 200, "temperature": 0, "seed": 1}
    return post("chat", {"messages": messages, "tools": tools, "options": options})["message"]


def save(topic: str, data: object) -> None:
    text = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    (SOURCE / topic / "recorded.json").write_text(text + "\n")
