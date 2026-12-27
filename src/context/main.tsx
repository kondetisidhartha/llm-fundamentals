import code from "../../python/context.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { useTokenizer } from "../tokens/useTokenizer";
import { QUESTIONS, ROUNDS } from "./content";
import { Conversation } from "./Conversation";
import { Cost } from "./Cost";
import { Solutions } from "./Solutions";

function ContextPage() {
  const { tokenizer } = useTokenizer("o200k_base");
  return (
    <TopicPage
      path="/context/"
      headline={
        <>
          A model only knows what it can <mark>see</mark> right now
        </>
      }
      lead="The context window is everything a model can look at for one answer. What is not in there does not exist for the model."
      sections={[
        {
          id: "what",
          label: "What it is",
          title: "What is a context window?",
          content: (
            <div className="text">
              <p>
                Think of a desk. The model can only work with the papers that are on it. The size of
                the desk is the <strong>context window</strong>, and it is measured in tokens. Your
                instructions, the conversation, documents and the answer all need a place on the
                same desk.
              </p>
              <p>
                A model also has <strong>no memory between two requests</strong>. When a chat seems
                to remember you, the app has sent all earlier messages again. If the conversation
                gets too long, something has to leave the desk, and usually these are the oldest
                messages.
              </p>
              <p>
                Some windows have room for whole books. But more is not always better: every token
                costs money and time, and the important sentence is easier to miss between a
                thousand others. <strong>Good apps choose what the model sees.</strong>
              </p>
            </div>
          ),
        },
        {
          id: "play",
          label: "Play",
          title: "Make the model forget",
          content: <Conversation tokenizer={tokenizer} />,
        },
        { id: "cost", label: "Cost", title: "Why long chats get expensive", content: <Cost /> },
        { id: "guess", label: "Guess", title: "True or not?", content: <Quiz rounds={ROUNDS} /> },
        {
          id: "solve",
          label: "Solve",
          title: "What to do when it is full",
          content: <Solutions />,
        },
      ]}
      questions={QUESTIONS}
      code={code}
    />
  );
}

show(<ContextPage />);
