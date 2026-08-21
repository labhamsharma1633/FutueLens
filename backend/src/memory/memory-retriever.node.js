import { getRecentDecisions } from "../../memory/decision-memory.service.js";

export const memoryRetriever = async () => {
    const decisions = await getRecentDecisions(5);

    return {
        memory: decisions,
    };
};