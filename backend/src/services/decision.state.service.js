export const createDecisionState = (decision) => {
    return {
        decision: {
            input: decision.input,
            context: decision.context ?? null,
            goals: decision.goals ?? [],
            constraints: decision.constraints ?? [],
        },

        analysis: {
            domains: [],
            requiredExpertise: [],
        },

        scenarios: [],

        evaluation: null,

        finalInsight: null,
    };
};