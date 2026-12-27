"""Records the answers of two prompts to the same test cases: uv run python/record/evaluation.py"""

from ask import chat, save

LABELS = "delivery, refund, technical, other"
CASES = [
    ("Where is my parcel? It should have come on Monday.", "delivery"),
    ("I want my money back for the broken lamp.", "refund"),
    ("The app closes as soon as I open it.", "technical"),
    ("Do you also have shops in Berlin?", "other"),
    ("My parcel arrived at the wrong address.", "delivery"),
    ("I cannot log in, the page says error 500.", "technical"),
    ("You charged me twice. Please return one payment.", "refund"),
    ("Thank you, the chair is great!", "other"),
    ("Can you leave the package with my neighbour?", "delivery"),
    ("I sent the shoes back two weeks ago and still have no money.", "refund"),
    ("The tracking page does not load.", "technical"),
    ("Are you hiring at the moment?", "other"),
    ("My order never came. I don't want it any more, give me my money.", "refund"),
    ("The password reset email never arrives.", "technical"),
    ("Can I change the delivery date to Friday?", "delivery"),
    ("What are your opening hours at Christmas?", "other"),
]
PROMPTS = {
    "A": "What is this message about: {labels}?\n\nMessage: {message}",
    "B": """Sort a customer message into one group.

delivery: where, when or how a parcel arrives
refund: the customer wants money back
technical: the website, the app or an email does not work
other: everything else

Answer with one word: {labels}.

Message: {message}
Group:""",
}
JUDGE = """A customer message was sorted into one of these groups: {labels}.

Message: {message}
Group: {answer}

Is the group right? Answer only yes or no."""


def ask(prompt: str, **values: str) -> str:
    return chat([{"role": "user", "content": prompt.format(labels=LABELS, **values)}], length=60)


if __name__ == "__main__":
    cases = []
    for message, right in CASES:
        answers = {name: ask(prompt, message=message) for name, prompt in PROMPTS.items()}
        judge = ask(JUDGE, message=message, answer=answers["B"])
        cases.append({"message": message, "right": right, "answers": answers, "judge": judge})
        print(right, answers, judge, sep=" | ")
    save("evaluation", {"prompts": PROMPTS, "cases": cases})
