import { Annotation } from "@langchain/langgraph";

export const DecisionState = Annotation.Root({

    decision: Annotation(),

    analysis: Annotation(),

    memory: Annotation({
        reducer: (_, next) => next,
        default: () => [],
    }),

    scenarios: Annotation(),

    evaluation: Annotation(),

    finalInsight: Annotation(),
    challenge: Annotation({
        reducer: (_, next) => next,
        default: () => null,
    }),

});