
import { io, Socket } from "socket.io-client";
import { getToken } from "./auth";

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL!;

export const socket: Socket = io(SOCKET_URL, {
  transports: ["websocket"],
  autoConnect: false,
  auth: (callback) => {
    const token = getToken()
    callback({
        token,
    })
  }
});
