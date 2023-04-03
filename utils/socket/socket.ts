import { io } from "socket.io-client";

const socket = io("http://192.168.1.9:5000/Client");

export default socket;
