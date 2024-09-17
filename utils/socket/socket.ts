import { io } from "socket.io-client";

// const socket = io("http://192.168.1.211:5000/Client");

const socket = io("https://main-socket.pizzaie.com/Client");
// const socket = io("http://142.112.52.234:7005/Client");


export default socket;
