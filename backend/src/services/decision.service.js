import { Decision } from "../models/decision.model.js";
import { compiledDecisionGraph } from "../graph/decision.graph.js";

export const createDecision = async (data) => {
    const initialState = {
        decision: {
            input: data.input,
            context: data.context,
            goals: data.goals,
            constraints: data.constraints,
        },

        analysis: {
            domains: [],
            requiredExpertise: [],
        },

        scenarios: [],
        evaluation: null,
        finalInsight: null,
    };

    const result = await compiledDecisionGraph.invoke(initialState);

    const decision = await Decision.create({
        input: data.input,
        context: data.context,
        goals: data.goals,
        constraints: data.constraints,

        inferredDomains: result.analysis.domains,
        requiredExpertise: result.analysis.requiredExpertise,

        scenarios: result.scenarios,
        evaluation: result.evaluation,
        finalInsight: result.finalInsight,

        status: "completed",
    });

    return decision;
};