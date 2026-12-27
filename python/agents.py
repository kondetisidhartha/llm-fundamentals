"""The loop of an agent: python3 python/agents.py

The model here is a small function that always does the same, so you can run it without a key.
"""

import json


def find_order(number: str) -> dict:
    orders = {"1042": {"product": "desk lamp", "status": "arrives tomorrow"}}
    return orders.get(number, {"error": f"There is no order {number}."})


TOOLS = {"find_order": find_order}
NEEDS_APPROVAL = {"refund"}


def ask_model(messages: list[dict]) -> dict:
    """Replace this with a real model."""
    last = messages[-1]
    if last["role"] == "user":
        return {"role": "assistant", "tool": "find_order", "inputs": {"number": "1042"}}
    result = json.loads(last["content"])
    return {"role": "assistant", "content": f"Your {result['product']} {result['status']}."}


def run_tool(name: str, inputs: dict) -> dict:
    """The model only asks. This function decides what really happens."""
    if name in NEEDS_APPROVAL and input(f"Run {name} {inputs}? (yes/no) ") != "yes":
        return {"error": "A person said no."}
    if name not in TOOLS:
        return {"error": f"There is no tool {name}."}
    try:
        return TOOLS[name](**inputs)
    except TypeError as error:
        return {"error": f"Wrong inputs: {error}"}


def run_agent(task: str, max_rounds: int = 5) -> str:
    messages = [{"role": "user", "content": task}]
    for _ in range(max_rounds):
        message = ask_model(messages)
        messages.append(message)
        if "tool" not in message:
            return message["content"]
        result = run_tool(message["tool"], message["inputs"])
        print(message["tool"], message["inputs"], "->", result)
        messages.append({"role": "tool", "content": json.dumps(result)})
    return "Stopped: too many rounds."


print(run_agent("Where is my order 1042?"))
