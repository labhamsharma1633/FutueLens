import { z } from "zod";
import { getModel } from "../../config/llm.js";

const challengeSchema = z.object({
    counterArguments: z.array(z.string()),
    weakAssumptions: z.array(z.string()),
    overlookedRisks: z.array(z.string()),
    whatWouldChangeRecommendation: z.array(z.string()),
    verdict: z.enum([
        "recommendation_holds",
        "recommendation_needs_reconsideration",
    ]),
});

export const decisionChallenger = async (state) => {
    const llm = getModel();

    const structuredLLM = llm.withStructuredOutput(challengeSchema);

    const response = await structuredLLM.invoke(`
You are the "Break My Decision" analyst for FutureLens.

Your job is to aggressively challenge the current recommendation.

Do NOT create a new recommendation.
Do NOT simply agree with the existing recommendation.
Try to find realistic reasons why the recommendation could be wrong.

Current Decision:
${state.decision.input}

Context:
${state.decision.context ?? "No additional context"}

Goals:
${state.decision.goals.join(", ")}

Constraints:
${state.decision.constraints.join(", ")}

Current Recommendation:
${state.finalInsight?.recommendation ?? "No recommendation available"}

Recommendation Reasoning:
${state.finalInsight?.reasoning ?? "No reasoning available"}

Scenarios:
${state.scenarios
    .map(
        (scenario, index) =>
            `${index + 1}. ${scenario.title}\n${scenario.description}`
    )
    .join("\n\n")}

Evaluations:
${(state.evaluation ?? [])
    .map(
        (evaluation) =>
            `Scenario: ${evaluation.scenarioTitle}
Goal alignment: ${evaluation.goalAlignment}/10
Risk level: ${evaluation.riskLevel}/10
Feasibility: ${evaluation.feasibility}/10
Reasoning: ${evaluation.reasoning}`
    )
    .join("\n\n")}

Previous decisions:
${(state.memory ?? [])
    .map(
        (decision, index) =>
            `${index + 1}. ${decision.input}
Previous recommendation: ${
                decision.finalInsight?.recommendation ?? "Unknown"
            }`
    )
    .join("\n\n") || "No relevant previous decisions"}

Analyze:

1. counterArguments:
   Give strong arguments against the current recommendation.

2. weakAssumptions:
   Identify assumptions the recommendation depends on that may be wrong.

3. overlookedRisks:
   Identify important risks that may have been underestimated.

4. whatWouldChangeRecommendation:
   Identify concrete facts, metrics, or conditions that would make the
   current recommendation no longer appropriate.

5. verdict:
   Decide whether the recommendation currently holds up under scrutiny
   or should be reconsidered.

Be skeptical.
Do not invent facts.
Base your analysis only on the information provided.
Do not claim certainty about the future.
`);
    
    return {
        challenge: response,
    };
};