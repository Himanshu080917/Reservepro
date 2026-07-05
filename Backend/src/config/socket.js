    const { Server } = require("socket.io");

let io;

function initSocket(server) {

    io = new Server(server, {
        cors: {
            origin: "*"
        }
    });

    io.on("connection", (socket) => {
        console.log(`Socket Connected : ${socket.id}`);

        socket.on("register", ({ userId }) => {
            if (userId) {
                socket.join(userId);
                console.log(`Socket ${socket.id} joined room ${userId}`);
            }
        });

        socket.on("disconnect", () => {
            console.log(`Socket Disconnected : ${socket.id}`);
        });
    });

}

function getIO() {
    return io;
}

module.exports = initSocket;
module.exports.getIO = getIO;