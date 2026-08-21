import { Decision } from "../models/decision.model.js";

export const createDecision = async (data) => {
    const decision = await Decision.create({
        input: data.input,
        context: data.context,
        goals: data.goals,
        constraints: data.constraints,
    });

    return decision;
};