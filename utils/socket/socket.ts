import { io } from "socket.io-client";

const socket = io("http://3.144.217.39:5000/Client");

export default socket;
