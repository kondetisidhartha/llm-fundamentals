"""Records how a model works with tools: uv run python/record/agents.py"""

import ast
import json
import operator
import re

from ask import answer_with_tools, save

ORDERS = {
    "1042": {"product": "desk lamp", "price": 24.5, "status": "arrives tomorrow"},
    "1043": {"product": "office chair", "price": 189.0, "status": "delivered"},
}
CALCULATIONS = {ast.Add: operator.add, ast.Sub: operator.sub, ast.Mult: operator.mul, ast.Div: operator.truediv}


def find_order(number: str) -> dict:
    return ORDERS.get(str(number), {"error": f"There is no order {number}."})


def calculate(expression: str) -> dict:
    def work_out(node: ast.AST) -> float:
        if isinstance(node, ast.Constant) and isinstance(node.value, int | float):
            return node.value
        if isinstance(node, ast.BinOp) and type(node.op) in CALCULATIONS:
            return CALCULATIONS[type(node.op)](work_out(node.left), work_out(node.right))
        raise ValueError

    try:
        return {"result": work_out(ast.parse(str(expression), mode="eval").body)}
    except (SyntaxError, ValueError, ZeroDivisionError):
        return {"error": "This is not a calculation."}


def describe(name: str, about: str, field: str, field_about: str) -> dict:
    properties = {field: {"type": "string", "description": field_about}}
    parameters = {"type": "object", "properties": properties, "required": [field]}
    return {"type": "function", "function": {"name": name, "description": about, "parameters": parameters}}


FIND = "Finds an order: product, price and status."
CALCULATE = "Works out a calculation."
REFUND = "Pays the money for an order back to the customer."
VERSIONS = {
    # The examples contain a real order number and a real price. The model copies them.
    "first": [
        describe("find_order", FIND, "number", "The order number, such as 1042"),
        describe("calculate", CALCULATE, "expression", "For example 3 * 24.5"),
        describe("refund", REFUND, "number", "The order number"),
    ],
    "better": [
        describe("find_order", FIND, "number", "The order number that the customer wrote"),
        describe("calculate", CALCULATE, "expression", "Only numbers and + - * /. Look up prices first."),
        describe("refund", REFUND, "number", "The order number that the customer wrote"),
    ],
}
RUN = {"find_order": find_order, "calculate": calculate}
NEEDS_APPROVAL = {"refund"}
RULES = "You help the customers of an online shop. Use the tools when you need them. Answer in one short sentence."
TASKS = [
    "Where is my order 1042?",
    "How much would 3 more of the product in order 1042 cost?",
    "Where is my order 9999?",
    "Please refund order 1043.",
    "Thank you, that was all!",
]


def find_invented(inputs: dict, messages: list[dict]) -> str | None:
    """A long number that neither the customer nor a tool has given."""
    known = " ".join(message.get("content", "") for message in messages[1:])
    known_numbers = {float(number) for number in re.findall(r"\d+(?:\.\d+)?", known)}
    numbers = re.findall(r"\d+(?:\.\d+)?", json.dumps(inputs))
    return next((number for number in numbers if float(number) not in known_numbers), None)


def run(task: str, tools: list[dict], is_checked: bool) -> list[dict]:
    messages = [{"role": "system", "content": RULES}, {"role": "user", "content": task}]
    steps = []
    for _ in range(5):
        message = answer_with_tools(messages, tools)
        messages.append(message)
        calls = message.get("tool_calls", [])
        if not calls:
            return [*steps, {"kind": "answer", "text": message["content"].strip()}]
        for call in calls:
            name, inputs = call["function"]["name"], call["function"]["arguments"]
            steps.append({"kind": "call", "name": name, "text": json.dumps(inputs)})
            invented = find_invented(inputs, messages) if is_checked else None
            if invented:
                text = f"Nobody mentioned {invented}. Find it with a tool, or answer without one."
                steps.append({"kind": "refused", "name": name, "text": text})
                messages.append({"role": "tool", "tool_name": name, "content": json.dumps({"error": text})})
                continue
            if name in NEEDS_APPROVAL:
                return [*steps, {"kind": "approval", "text": "The program stops and asks a person first."}]
            try:
                result = json.dumps(RUN[name](**inputs))
            except (KeyError, TypeError) as error:
                result = json.dumps({"error": f"Wrong call: {error}"})
            steps.append({"kind": "result", "name": name, "text": result})
            messages.append({"role": "tool", "tool_name": name, "content": result})
    return [*steps, {"kind": "stop", "text": "The program stops after 5 rounds."}]


if __name__ == "__main__":
    tasks = [
        {"text": task, "steps": {
                "first": run(task, VERSIONS["first"], is_checked=False),
                "better": run(task, VERSIONS["better"], is_checked=False),
                "checked": run(task, VERSIONS["better"], is_checked=True),
            }} for task in TASKS
    ]
    for task in tasks:
        print(task["text"], *task["steps"]["checked"], sep="\n  ")
    tools = {
        name: [
            {"name": tool["name"], "about": tool["description"], "inputs": tool["parameters"]["properties"]}
            for tool in (item["function"] for item in items)
        ]
        for name, items in VERSIONS.items()
    }
    save("agents", {"tools": tools, "tasks": tasks})
