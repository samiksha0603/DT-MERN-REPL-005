import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:5000", 
});


export function parseJwt(token) {
  try {
    const payload = token.split(".")[1];
    const decoded = atob(payload.replace("-", "+").replace("_", "/"));
    return JSON.parse(decoded);
  } catch (e) {
    return null;
  }
}
