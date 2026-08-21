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

        scenarios: {
            type: [
                {
                    title: String,
                    description: String,
                },
            ],
            default: [],
        },

        evaluation: {
            type: [
                {
                    scenarioTitle: String,
                    goalAlignment: Number,
                    riskLevel: Number,
                    feasibility: Number,
                    reasoning: String,
                },
            ],
            default: [],
        },

        finalInsight: {
            recommendation: {
                type: String,
                default: "",
            },
            reasoning: {
                type: String,
                default: "",
            },
            keyTradeoffs: {
                type: [String],
                default: [],
            },
            risks: {
                type: [String],
                default: [],
            },
            nextSteps: {
                type: [String],
                default: [],
            },
        },
        challenge: {
    counterArguments: {
        type: [String],
        default: [],
    },
    weakAssumptions: {
        type: [String],
        default: [],
    },
    overlookedRisks: {
        type: [String],
        default: [],
    },
    whatWouldChangeRecommendation: {
        type: [String],
        default: [],
    },
    verdict: {
        type: String,
        enum: [
            "recommendation_holds",
            "recommendation_needs_reconsideration",
        ],
        default: "recommendation_holds",
    },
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