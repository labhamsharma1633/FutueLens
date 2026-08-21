import { StateGraph, START, END } from "@langchain/langgraph";

import { DecisionState } from "./state.js";

import { domainAnalyzer } from "./nodes/domain-analyzer.node.js";
import { expertiseAnalyzer } from "./nodes/expertise-analyzer.node.js";
import { scenarioGenerator } from "./nodes/scenario-generator.node.js";
import { scenarioEvaluator } from "./nodes/scenario-evaluator.node.js";
import { finalSynthesizer } from "./nodes/final-synthesizer.node.js";
export const decisionGraph = new StateGraph(DecisionState);

decisionGraph.addNode("domainAnalyzer", domainAnalyzer);
decisionGraph.addNode("expertiseAnalyzer", expertiseAnalyzer);
decisionGraph.addNode("scenarioGenerator", scenarioGenerator);
decisionGraph.addNode("scenarioEvaluator", scenarioEvaluator);

decisionGraph.addEdge(START, "domainAnalyzer");
decisionGraph.addEdge("domainAnalyzer", "expertiseAnalyzer");
decisionGraph.addEdge("expertiseAnalyzer", "scenarioGenerator");
decisionGraph.addEdge("scenarioGenerator", "scenarioEvaluator");
decisionGraph.addNode("finalSynthesizer", finalSynthesizer);
decisionGraph.addEdge("scenarioEvaluator", "finalSynthesizer");

decisionGraph.addEdge("finalSynthesizer", END);

export const compiledDecisionGraph = decisionGraph.compile();