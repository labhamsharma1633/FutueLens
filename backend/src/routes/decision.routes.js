import express from "express";
import {
    createDecisionController,
    getAllDecisions,getDecision
} from "../controllers/decision.controller.js";

const decisionRouter = express.Router();

decisionRouter.post("/", createDecisionController);
decisionRouter.get("/", getAllDecisions);
decisionRouter.get("/:id", getDecision);

export default decisionRouter;