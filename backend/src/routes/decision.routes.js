import express from "express";
import { createDecisionController } from "../controllers/decision.controller.js";

const decisionRouter = express.Router();

decisionRouter.post("/", createDecisionController);

export default decisionRouter;