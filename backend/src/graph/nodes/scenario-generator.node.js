import { z } from "zod";
import { getModel } from "../../config/llm.js";

const scenarioSchema = z.object({
    scenarios: z.array(
        z.object({
            title: z.string(),
            description: z.string(),
        })
    ),
});

export const scenarioGenerator = async (state) => {
    const llm = getModel();

    const structuredLLM = llm.withStructuredOutput(scenarioSchema);

    const response = await structuredLLM.invoke(`
You are a decision scenario generator.

Generate 3 realistic and meaningfully different scenarios
for the user's decision.

Decision:
${state.decision.input}

Context:
${state.decision.context ?? "No additional context"}

Goals:
${state.decision.goals.join(", ")}

Constraints:
${state.decision.constraints.join(", ")}

Domains:
${state.analysis.domains.join(", ")}

Required expertise:
${state.analysis.requiredExpertise.join(", ")}

Each scenario should represent a different possible course of action.
Do not evaluate or recommend a scenario yet.
Only generate the scenarios.
`);

    return {
        scenarios: response.scenarios,
    };
};