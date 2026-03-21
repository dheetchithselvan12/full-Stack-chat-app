import {io} from "socket.io-client";

const SOCKET_URL =
    import.meta.env.VITE_SOCKET_URL ||
    (import.meta.env.MODE === "development" ? "http://localhost:5000" : undefined);

const socket = SOCKET_URL ? io(SOCKET_URL) : io();

export default socket;
