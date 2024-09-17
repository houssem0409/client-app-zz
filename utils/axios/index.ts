import axios from "axios";

const api = axios.create({
  // baseURL: "http://192.168.1.211:3001",
  baseURL: "https://main-server.pizzaie.com",
  // baseURL: "http://142.112.52.234:6001",

});

const config = {
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 50000, // 50 seconds
};

export const getRequest = (url: string, configArg) =>
  api.get(url, {
    timeout: 50000,
    ...configArg,
  });

export const postRequest = (url: string, data: any, configArg: any) =>
  api.post(url, data, { ...config, ...configArg });

export const putRequest = (url: string, data: any) =>
  api.put(url, data, config);

export const deleteRequest = (url: string) =>
  api.delete(url, {
    timeout: 50000,
  });

export const patchRequest = (url: string, data: any, configArg?: any) =>
  api.patch(url, data, { ...config, ...configArg });
