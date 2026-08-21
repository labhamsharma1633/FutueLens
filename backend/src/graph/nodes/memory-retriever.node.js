import { getRelevantDecisions } from "../../memory/decision-memory.service.js";

export const memoryRetriever = async (state) => {
    const decisions = await getRelevantDecisions(state.decision, 5);

    return {
        memory: decisions,
    };
};