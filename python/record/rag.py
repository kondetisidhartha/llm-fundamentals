# /// script
# dependencies = ["numpy", "onnxruntime", "tokenizers<1"]
# ///
"""Records a search in a small handbook and the answers with 0 to 3 passages.

uv run python/record/rag.py ../ask-your-documents/app/search/model
"""

from ask import chat, save
from embeddings import PREFIX, embed

PASSAGES = [
    "Holidays: Every employee gets 29 days of paid holiday a year. Up to 5 days can be moved to the next year, until 31 March.",
    "Working from home: You can work from home two days a week. Agree on the days with your team.",
    "Illness: Call your manager before 9:00 if you are ill. You need a doctor's note from the third day.",
    "Travel: Book trains in second class. For trips longer than 4 hours, first class is allowed.",
    "Equipment: Every new colleague gets a laptop and a headset. Report lost devices to the IT team on the same day.",
    "Training: Everyone has 1,200 euros a year for courses and books. Ask your manager before you book.",
    "Office: The door code changes on the first Monday of each month. You find the new one in the team calendar.",
    "Bikes: You can lease a bike through the company after the trial period of six months.",
]
QUESTIONS = [
    "How many days off do I get?",
    "I lost my notebook on the train. What now?",
    "Can I take first class to a meeting that is 5 hours away?",
    "I have been ill since yesterday. Do I need a doctor's note today?",
    "Is there a gym in the office?",
]
RULES = (
    "Answer in one short sentence and only from the passages. "
    'If they do not contain the answer, say "I cannot find that in the handbook."'
)


def answer(question: str, passages: list[str]) -> str:
    if not passages:
        rules = "You answer questions of employees about their company. Answer in one short sentence."
        return chat([{"role": "system", "content": rules}, {"role": "user", "content": question}])
    text = "\n".join(f"[{number}] {passage}" for number, passage in enumerate(passages, 1))
    content = f"Passages:\n{text}\n\nQuestion: {question}"
    return chat([{"role": "system", "content": RULES}, {"role": "user", "content": content}])


if __name__ == "__main__":
    scores = embed([PREFIX + question for question in QUESTIONS]) @ embed(PASSAGES).T
    questions = []
    for question, row in zip(QUESTIONS, scores, strict=True):
        best = [PASSAGES[index] for index in (-row).argsort()]
        answers = [answer(question, best[:count]) for count in range(4)]
        questions.append({"text": question, "scores": row.astype(float).round(3).tolist(), "answers": answers})
        print(question, [p[:9] for p in best[:3]], *answers, sep="\n  ")
    save("rag", {"rules": RULES, "passages": PASSAGES, "questions": questions})
