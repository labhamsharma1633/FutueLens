import { compiledDecisionGraph } from "../src/graph/decision.graph.js";

const initialState = {
    decision: {
        input: "Should I open a second restaurant?",
        context: "My first restaurant is profitable.",
        goals: ["Increase revenue", "Keep financial risk low"],
        constraints: ["Limited capital"],
    },

    analysis: {
        domains: [],
        requiredExpertise: [],
    },

    scenarios: [],
    evaluation: null,
    finalInsight: null,
};

const result = await compiledDecisionGraph.invoke(initialState);

console.log("Graph result:");
console.dir(result, { depth: null });