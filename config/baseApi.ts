// import {REACT_NATIVE_APP_URL} from "@env"
import { REACT_NATIVE_API, ENV_MODE ,API_URL } from "@env";
import Constants from "expo-constants";

console.log(REACT_NATIVE_API , API_URL , "tddt" , Constants.expoConfig?.extra?.SERVER_URL );

export const API = Constants.expoConfig?.extra?.SERVER_URL
