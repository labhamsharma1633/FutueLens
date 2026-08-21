import mongoose from "mongoose";

const decisionSchema = new mongoose.Schema(
    {
        input: {
            type: String,
            required: true,
            trim: true,
        },

        context: {
            type: String,
            default: "",
            trim: true,
        },

        goals: {
            type: [String],
            default: [],
        },

        constraints: {
            type: [String],
            default: [],
        },

        inferredDomains: {
            type: [String],
            default: [],
        },

        requiredExpertise: {
            type: [String],
            default: [],
        },

        status: {
            type: String,
            enum: [
                "pending",
                "analyzing",
                "simulating",
                "completed",
                "failed",
            ],
            default: "pending",
        },
    },
    {
        timestamps: true,
    }
);

export const Decision = mongoose.model("Decision", decisionSchema);