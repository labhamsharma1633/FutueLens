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

        memory: [],

        scenarios: [],
        evaluation: null,
        finalInsight: null,
        challenge: null,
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
        challenge: result.challenge,

        status: "completed",
    });

    return decision;
};

export const getDecisions = async () => {
    const decisions = await Decision.find()
        .sort({ createdAt: -1 });

    return decisions;
};

export const getDecisionById = async (id) => {
    const decision = await Decision.findById(id);

    return decision;
};