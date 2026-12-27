import code from "../../python/quantization.py?raw";
import { Quiz } from "../shared/Quiz";
import { show } from "../shared/show";
import { TopicPage } from "../shared/TopicPage";
import { QUESTIONS, ROUNDS } from "./content";
import { Fits } from "./Fits";
import { Squeeze } from "./Squeeze";

show(
  <TopicPage
    path="/quantization/"
    headline={
      <>
        Almost the same model, <mark>a quarter</mark> of the size
      </>
    }
    lead="Quantization stores the numbers of a model less exactly. That is how a large model fits on a laptop."
    sections={[
      {
        id: "what",
        label: "What it is",
        title: "What is quantization?",
        content: (
          <div className="text">
            <p>
              A model is a long list of numbers, such as 0.73812. Each one usually takes 16 bits.
              With <strong>quantization</strong> you round them, so that a few bits are enough:
              0.73812 becomes 0.74. It is like a photo with fewer colors. The file is much smaller,
              and you hardly see a difference.
            </p>
            <p>
              With 4 bits, a number can only have about 16 different values. That sounds terrible,
              but the model has billions of numbers, and the small mistakes mostly{" "}
              <strong>balance each other out</strong>. If you go too far, the quality suddenly
              drops.
            </p>
            <p>
              The size matters because the whole model has to fit into memory. Fewer bits mean a
              cheaper computer, and often a <strong>faster answer</strong>, because less data has to
              be moved for each token. The Llama model that I use on my laptop is quantized too.
            </p>
          </div>
        ),
      },
      { id: "play", label: "Play", title: "Squeeze a model until it breaks", content: <Squeeze /> },
      { id: "fits", label: "Size", title: "Does it fit?", content: <Fits /> },
      {
        id: "guess",
        label: "Guess",
        title: "What would you do?",
        content: <Quiz rounds={ROUNDS} />,
      },
    ]}
    questions={QUESTIONS}
    code={code}
  />,
);
