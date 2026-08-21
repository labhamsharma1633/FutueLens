import { z } from "zod";
import { getModel } from "../../config/llm.js";

const evaluationSchema = z.object({
    evaluations: z.array(
        z.object({
            scenarioTitle: z.string(),
            goalAlignment: z.number().min(0).max(10),
            riskLevel: z.number().min(0).max(10),
            feasibility: z.number().min(0).max(10),
            reasoning: z.string(),
        })
    ),
});

export const scenarioEvaluator = async (state) => {
    const llm = getModel();

    const structuredLLM = llm.withStructuredOutput(evaluationSchema);

    const response = await structuredLLM.invoke(`
You are a decision scenario evaluator.

Evaluate each scenario against the user's actual goals and constraints.

Decision:
${state.decision.input}

Context:
${state.decision.context ?? "No additional context"}

Goals:
${state.decision.goals.join(", ")}

Constraints:
${state.decision.constraints.join(", ")}

Scenarios:
${state.scenarios
    .map(
        (scenario, index) =>
            `${index + 1}. ${scenario.title}\n${scenario.description}`
    )
    .join("\n\n")}

For every scenario:

- goalAlignment: How well does it support the user's goals? (0-10)
- riskLevel: How risky is it given the user's constraints? (0-10)
- feasibility: How realistically can the user execute it? (0-10)
- reasoning: Explain the evaluation briefly.

Do not choose a winner yet.
Evaluate every scenario independently.
`);

    return {
        evaluation: response.evaluations,
    };
};