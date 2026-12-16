
import io from "socket.io-client";

export const SOCKET_URL =  "https://hiring-dev.internal.kloudspot.com";


export function createSocket(token){
    return io(SOCKET_URL, {
        auth:{token},
        transports: ["websocket", "polling"],
        reconnectionDelay: 1000,
    });
}