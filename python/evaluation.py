"""Tests an app with examples: python3 python/evaluation.py"""

cases = [
    ("Where is my parcel?", "delivery"),
    ("I want my money back.", "refund"),
    ("The app closes at once.", "technical"),
    ("My parcel is late, give me my money back!", "refund"),
    ("Are you hiring?", "other"),
]


def sort_message(message: str) -> str:
    """The app that we test. Replace it with a call to a model."""
    words = {"parcel": "delivery", "money": "refund", "app": "technical"}
    return next((group for word, group in words.items() if word in message.lower()), "other")


def is_right(answer: str, right: str) -> bool:
    return answer.strip(" .").lower() == right


mistakes = [
    (message, right, answer)
    for message, right in cases
    if not is_right(answer := sort_message(message), right)
]

score = 1 - len(mistakes) / len(cases)
print(f"{score:.0%} right")
for message, right, answer in mistakes:
    print(f"{message} -> {answer}, but it should be {right}")

# In a project, stop the build when the result gets worse.
assert score >= 0.8, "Worse than before!"
