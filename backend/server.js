import app from "./src/app.js";
import { env } from "./src/config/env.js";
import { connectDatabase } from "./src/config/database.js";

const startServer = async () => {
    await connectDatabase();

    const server = app.listen(env.PORT, () => {
        console.log(`Server running on http://localhost:${env.PORT}`);
    });

    return server;
};

startServer();