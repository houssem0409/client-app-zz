import socket from "./socket";

export function onSocketConnect() {
  console.log("yess");
  console.log(socket);
  
  socket.on("connect", () => {
    console.log("Socket Connected =======================>", socket.id);
  });
}

export function onSocketConnectionError() {
  socket.on("connect_error", () => {
    console.log("Socket connect_error");
    socket.connect();
  });
}

export function onSocketDisconnect() {
  socket.on("disconnect", (reason) => {
    console.log("Socket Disconnected", reason);
  });
}
