import axios from "axios";
import { environment } from "@/core/config/environment";
import { registerHttpInterceptors } from "./httpInterceptors";

const _GIVE_UP_AFTER_MS = 20_000;

export const httpClient = axios.create({
  baseURL: environment.apiBaseUrl,
  timeout: _GIVE_UP_AFTER_MS,
  withCredentials: true,
});

registerHttpInterceptors(httpClient);
