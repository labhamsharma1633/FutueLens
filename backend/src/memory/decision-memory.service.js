import { Decision } from "../models/decision.model.js";

export const getRelevantDecisions = async (decision, limit = 5) => {
    const keywords = [
        decision.input,
        decision.context,
        ...(decision.goals || []),
        ...(decision.constraints || []),
    ]
        .filter(Boolean)
        .join(" ")
        .split(/\s+/)
        .filter((word) => word.length > 3);

    const uniqueKeywords = [...new Set(keywords)].slice(0, 20);

    if (uniqueKeywords.length === 0) {
        return [];
    }

    const regex = new RegExp(uniqueKeywords.join("|"), "i");

    const decisions = await Decision.find({
        status: "completed",
        $or: [
            { input: regex },
            { context: regex },
            { goals: regex },
            { constraints: regex },
            { inferredDomains: regex },
            { requiredExpertise: regex },
        ],
    })
        .sort({ createdAt: -1 })
        .limit(limit)
        .lean();

    return decisions;
};