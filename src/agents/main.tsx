import code from "../../python/agents.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { PERMISSIONS, QUESTIONS, ROUNDS } from "./content";
import { Loop } from "./Loop";
import { Player } from "./Player";

show(
  <TopicPage
    path="/agents/"
    headline={
      <>
        The model decides, your code <mark>does it</mark>
      </>
    }
    lead="A model can only write text. With tools, this text can start real actions, and with a loop it becomes an agent."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "What are tools and agents?",
        content: (
          <>
            <div className="text">
              <p>
                A model cannot look into your database or send an email. But it can write: “please
                run find_order with number 1042”. A <strong>tool</strong> is an ordinary function
                that you describe to the model. The model asks for it,{" "}
                <strong>your program runs it</strong> and sends back the result.
              </p>
              <p>
                An <strong>agent</strong> repeats this in a loop. It looks at the result and decides
                what to do next, until the task is done. In a <strong>workflow</strong>, your code
                fixes the steps before. If you know the steps, a workflow is cheaper and easier to
                test.
              </p>
              <p>
                Every tool call is only a suggestion. The model can choose the wrong tool or invent
                an input, and it sounds sure anyway. So the program needs{" "}
                <strong>checks, limits and a person</strong> who confirms the important things.
              </p>
            </div>
            <Loop />
          </>
        ),
      },
      { id: "play", label: "Play", title: "Watch an agent work", content: <Player /> },
      {
        id: "allow",
        label: "Allow",
        title: "What may it do alone?",
        content: <Quiz rounds={PERMISSIONS} />,
      },
      {
        id: "guess",
        label: "Guess",
        title: "Workflow or agent?",
        content: <Quiz rounds={ROUNDS} />,
      },
    ]}
    project={{
      name: "AI Agent from Scratch",
      about: "an agent loop with tools in Python, without a framework.",
      url: "https://ai-agent-from-scratch-three.vercel.app",
    }}
    questions={QUESTIONS}
    code={code}
  />,
);
