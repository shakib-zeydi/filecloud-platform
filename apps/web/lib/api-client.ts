import axios from "axios"

export const server = axios.create({
  baseURL: process.env.NEXT_PUBLIC_SERVER_URL,
  withCredentials: true,
  withXSRFToken: true,
})

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
  withXSRFToken: true,
})

export const getCsrfToken = async () => await server.get("/sanctum/csrf-cookie")
