import { io } from "socket.io-client";

// const socket = io("http://192.168.1.96:5000/Client");

const socket = io("http://192.168.1.54:5000/Client");

export default socket;
