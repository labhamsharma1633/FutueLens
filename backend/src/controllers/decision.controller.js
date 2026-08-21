import {
    createDecision,
    getDecisions,getDecisionById
} from "../services/decision.service.js";

import { createDecisionSchema } from "../utils/validation.js";

export const createDecisionController = async (req, res, next) => {
    try {
        const validatedData = createDecisionSchema.parse(req.body);

        const decision = await createDecision(validatedData);

        res.status(201).json({
            success: true,
            data: decision,
        });
    } catch (error) {
        next(error);
    }
};

export const getAllDecisions = async (req, res) => {
    const decisions = await getDecisions();

    res.status(200).json({
        success: true,
        data: decisions,
    });
};
export const getDecision = async (req, res, next) => {
    try {
        const decision = await getDecisionById(req.params.id);

        if (!decision) {
            return res.status(404).json({
                success: false,
                error: {
                    code: "DECISION_NOT_FOUND",
                    message: "Decision not found",
                },
            });
        }

        res.status(200).json({
            success: true,
            data: decision,
        });
    } catch (error) {
        next(error);
    }
};