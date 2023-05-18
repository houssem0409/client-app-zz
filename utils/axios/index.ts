import axios from "axios";

const api = axios.create({
  baseURL: "http://3.144.217.39:3001",
    // baseURL: "http://192.168.1.175:3001",

});

const config = {
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000, // 5 seconds
};

export const getRequest = (url: string, configArg) =>
  api.get(url, {
    timeout: 5000,
    ...configArg,
  });

export const postRequest = (url: string, data: any, configArg: any) =>
  api.post(url, data, { ...config, ...configArg });

export const putRequest = (url: string, data: any) =>
  api.put(url, data, config);

export const deleteRequest = (url: string) =>
  api.delete(url, {
    timeout: 5000,
  });

export const patchRequest = (url: string, data: any, configArg?: any) =>
  api.patch(url, data, { ...config, ...configArg });
