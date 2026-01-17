import axios from "axios";

export const http = axios.create({
  timeout: 30_000,
  headers: {
    "Content-Type": "application/json",
  },
});
