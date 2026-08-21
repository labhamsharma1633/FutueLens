import { createDecision } from "../services/decision.service.js";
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