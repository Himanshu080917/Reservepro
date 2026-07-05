require("dotenv").config();

const http = require("http");

const app = require("./app");

const connectDB = require("./config/db");
const connectRedis = require("./config/redis");
const initSocket = require("./config/socket");

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {

        // Database
        await connectDB();

        // Redis
        await connectRedis();
        require("./workers/booking.worker");

        // HTTP Server
        const server = http.createServer(app);

        // Socket.io
        initSocket(server);

        server.listen(PORT, () => {
            console.log(`🚀 Server running on port ${PORT}`);
        });

    } catch (error) {

        console.error(error);

        process.exit(1);

    }
}

startServer();