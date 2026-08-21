import { z } from "zod";

export const createDecisionSchema = z.object({
    input: z
        .string()
        .trim()
        .min(10, "Decision must be at least 10 characters")
        .max(2000, "Decision must not exceed 2000 characters"),

    context: z
        .string()
        .trim()
        .max(5000, "Context must not exceed 5000 characters")
        .optional(),

    goals: z
        .array(
            z
                .string()
                .trim()
                .min(1)
                .max(500, "Each goal must not exceed 500 characters")
        )
        .max(10, "Maximum 10 goals allowed")
        .optional(),

    constraints: z
        .array(
            z
                .string()
                .trim()
                .min(1)
                .max(500, "Each constraint must not exceed 500 characters")
        )
        .max(10, "Maximum 10 constraints allowed")
        .optional(),
});