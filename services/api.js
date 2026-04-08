import axios from "axios";

export const api = axios.create({
  baseURL: "https://b2bapi.azzunique.cloud/api/v1",
  withCredentials: true,
});
