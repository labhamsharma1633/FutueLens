import { z } from "zod";
import { getModel } from "../../config/llm.js";

const finalInsightSchema = z.object({
    recommendation: z.string(),
    reasoning: z.string(),
    keyTradeoffs: z.array(z.string()),
    risks: z.array(z.string()),
    nextSteps: z.array(z.string()),
});

export const finalSynthesizer = async (state) => {
    const llm = getModel();

    const structuredLLM = llm.withStructuredOutput(finalInsightSchema);

    const response = await structuredLLM.invoke(`
You are the final decision synthesizer for FutureLens.

Your job is to synthesize the decision analysis and help the user
understand the strongest option without pretending that the future
is certain.

Decision:
${state.decision.input}

Context:
${state.decision.context ?? "No additional context"}

Goals:
${state.decision.goals.join(", ")}

Constraints:
${state.decision.constraints.join(", ")}
Previous decisions:
${(state.memory ?? [])
    .map(
        (decision, index) =>
            `${index + 1}. Decision: ${decision.input}
Recommendation: ${decision.finalInsight?.recommendation ?? "No recommendation recorded"}
Reasoning: ${decision.finalInsight?.reasoning ?? "No reasoning recorded"}`
    )
    .join("\n\n") || "No previous decisions available"}

Scenarios:
${state.scenarios
    .map(
        (scenario, index) =>
            `${index + 1}. ${scenario.title}\n${scenario.description}`
    )
    .join("\n\n")}

Evaluations:
${state.evaluation
    .map(
        (evaluation) =>
            `Scenario: ${evaluation.scenarioTitle}
Goal alignment: ${evaluation.goalAlignment}/10
Risk level: ${evaluation.riskLevel}/10
Feasibility: ${evaluation.feasibility}/10
Reasoning: ${evaluation.reasoning}`
    )
    .join("\n\n")}
Previous decisions are historical context only.
Use them when they are relevant to the current decision.
Do not blindly repeat previous recommendations.
Do not assume the current situation is the same as a previous decision.
If previous decisions are not relevant, ignore them.

Provide:

1. recommendation:
   Identify the strongest option based on the user's goals,
   constraints, scenario evaluations, and tradeoffs.

2. reasoning:
   Explain why that option appears strongest.

3. keyTradeoffs:
   Identify the most important tradeoffs the user should understand.

4. risks:
   Identify the major risks that could change the recommendation.

5. nextSteps:
   Give practical steps the user could take before making the decision.

Do not claim certainty about the future.
Do not invent facts that are not present in the decision context.
`);

    return {
        finalInsight: response,
    };
};