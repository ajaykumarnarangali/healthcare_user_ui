import { io, type Socket } from "socket.io-client";

export const socket: Socket = io(import.meta.env.VITE_SOCKET_URL, {
    path: "/ws/notifications",
    autoConnect: false,
    transports: ["websocket"]
});
