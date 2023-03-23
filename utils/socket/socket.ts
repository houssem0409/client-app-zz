import { io } from "socket.io-client";

const socket = io("http://192.168.0.161:5000/Client");

export default socket;
