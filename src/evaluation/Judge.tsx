import { judged } from "./checks";

const agreed = judged.filter(({ isRight, saysRight }) => isRight === saysRight).length;

export function Judge() {
  return (
    <div className="card">
      <p>
        For a summary or an email there is no single right answer. Then you can ask a model to judge
        the answers. This is called <strong>LLM as a judge</strong>. But is the judge any good? Here
        it judges the groups from prompt B, so we can check it.
      </p>
      <p className="big score">
        {agreed} of {judged.length} judgements are right
      </p>
      <ul className="shared">
        {judged
          .filter(({ isRight, saysRight }) => !isRight || !saysRight)
          .map(({ message, answer, isRight, saysRight }) => (
            <li key={message}>
              “{message}” → <strong>{answer}</strong>. The judge says{" "}
              <strong>{saysRight ? "right" : "wrong"}</strong>.{" "}
              <span className={isRight === saysRight ? "good" : "bad"}>
                {isRight === saysRight ? "✓ Good catch!" : "✗ But the group was fine."}
              </span>
            </li>
          ))}
      </ul>
      <p className="hint">
        The judge found the one real mistake, but it also complained about three good answers. The
        same small model did both jobs here. So before you trust a judge, compare it with people,
        and use a stronger model than the one you test.
      </p>
    </div>
  );
}
