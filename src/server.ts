import { createApp } from "./app.js";
import logger from "./common/utils/logger.js";
import config from "./config/index.js";


async function startServer() {
    try {
        const app = await createApp();
        const PORT = config.port
        app.listen(PORT, () => {
            logger.info(`Server is running on http://localhost:${PORT}`);
            logger.info(`Health check at http://localhost:${PORT}/health`);
        });
    } catch (error) {
        logger.error("Failed to start server", error);
        process.exit(1);
    }
}
startServer();