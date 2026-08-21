import { z } from "zod";
import { getModel } from "../../config/llm.js";

const expertiseSchema = z.object({
    requiredExpertise: z.array(z.string()),
});

export const expertiseAnalyzer = async (state) => {
    const llm = getModel();

    const structuredLLM = llm.withStructuredOutput(expertiseSchema);

    const response = await structuredLLM.invoke(`
You are an expertise analyzer for a decision-making system.

Given the decision domains and decision context, identify the
expertise required to properly evaluate the decision.

Decision:
${state.decision.input}

Context:
${state.decision.context ?? "No additional context"}

Domains:
${state.analysis.domains.join(", ")}

Return only the required expertise.
`);

    return {
        analysis: {
            ...state.analysis,
            requiredExpertise: response.requiredExpertise,
        },
    };
};