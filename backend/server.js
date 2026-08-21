import express from "express";
import { env } from "./src/config/env.js";

const app = express();



app.get("/", (req, res) => {
    res.json({
        message: "FutureLens API is running"
    });
});

app.listen(env.PORT, () => {
    console.log(`Server running on http://localhost:${env.PORT}`);
});