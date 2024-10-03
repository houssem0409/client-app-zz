import envconf from "../envConf";

console.log("envconf", envconf?.SERVER_URL);

export const API = envconf?.SERVER_URL;
