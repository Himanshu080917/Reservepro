import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const savedUser = localStorage.getItem("user");

socket.on("connect", () => {
  if (savedUser) {
    try {
      const user = JSON.parse(savedUser);
      const userId = user._id || user.id || user.userId;

      if (userId) {
        socket.emit("register", { userId });
      }
    } catch (err) {
      console.error("Socket registration failed:", err);
    }
  }
});

export default socket;