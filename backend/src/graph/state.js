import { Annotation } from "@langchain/langgraph";

export const DecisionState = Annotation.Root({
    decision: Annotation(),
    analysis: Annotation(),
    scenarios: Annotation(),
    evaluation: Annotation(),
    finalInsight: Annotation(),
});