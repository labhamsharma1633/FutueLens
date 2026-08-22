import express from "express";
import cors from "cors";

import healthRouter from "./routes/health.routes.js";
import decisionRouter from "./routes/decision.routes.js";

import {
    notFoundHandler,
    errorHandler,
} from "./middleware/error.middleware.js";

const app = express();

app.use(
    cors({
        origin: [
            "http://localhost:5173",
            "http://localhost:3000",
            "https://futue-lens.vercel.app",
            "https://future-lens.vercel.app",
            /https:\/\/.*\.vercel\.app$/,
        ],
        credentials: true,
    })
);

app.use(express.json());

app.use("/api/v1", healthRouter);

app.use("/api/v1/decisions", decisionRouter);

app.use(notFoundHandler);

app.use(errorHandler);

app.get("/", (req, res) => {
    res.json({
        message: "FutureLens API is running",
    });
});

export default app;