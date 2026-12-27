import code from "../../python/kv_cache.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { QUESTIONS, ROUNDS } from "./content";
import { Measured } from "./Measured";
import { Memory } from "./Memory";
import { Order } from "./Order";
import { Steps } from "./Steps";

show(
  <TopicPage
    path="/kv-cache/"
    headline={
      <>
        Don’t calculate it twice, <mark>remember</mark> it
      </>
    }
    lead="A model writes one token at a time. The KV cache makes sure that it does not read the whole text again for each of them."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "What is a KV cache?",
        content: (
          <div className="text">
            <p>
              For each new token, <a href="/attention/">attention</a> looks at all tokens before it.
              It needs their labels (<strong>keys</strong>) and what they pass on (
              <strong>values</strong>). These do not change any more, because a token only looks
              back. So the model saves them. K and V: this is the KV cache.
            </p>
            <p>
              It is like taking notes while you read a book. Without notes, you would start from
              page one for every new sentence you write. With notes, you only read the last sentence
              and look at your notes.
            </p>
            <p>
              This explains something you see in each chat: first you wait, then the words come
              quickly. While you wait, the model reads the whole prompt. After that,{" "}
              <strong>only one token per step is new</strong>. The price for this is memory.
            </p>
          </div>
        ),
      },
      { id: "play", label: "Play", title: "Write with and without notes", content: <Steps /> },
      {
        id: "measured",
        label: "Measured",
        title: "How much faster is it really?",
        content: <Measured />,
      },
      { id: "order", label: "Order", title: "Build a prompt for the cache", content: <Order /> },
      { id: "memory", label: "Memory", title: "What does it cost?", content: <Memory /> },
      {
        id: "guess",
        label: "Guess",
        title: "Why is it slow?",
        content: <Quiz rounds={ROUNDS} />,
      },
    ]}
    questions={QUESTIONS}
    code={code}
  />,
);
