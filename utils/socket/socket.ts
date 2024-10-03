import { io } from "socket.io-client";
import envconf from "../../envConf";

const socket = io(envconf?.SOCKET_URL);

export default socket;
