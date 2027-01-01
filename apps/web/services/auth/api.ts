import { getCsrfToken, server } from "@/lib/api-client"
import type {
  ForgotPasswordSchema,
  LoginSchema,
  RegisterSchema,
  ResetPasswordSchema,
} from "@/schemas/auth"
import { type AuthResponse, type CurrentUser } from "./types"

export const authAPI = {
  forgotPassword: async (data: ForgotPasswordSchema) => {
    await getCsrfToken()
    const response = await server.post<AuthResponse>(
      "/forgot-password",
      { email: data.email.toLowerCase() },
      { headers: { Accept: "application/json" } }
    )
    return response.data
  },
  resetPassword: async (data: ResetPasswordSchema & { token: string }) => {
    await getCsrfToken()
    const response = await server.post<AuthResponse>(
      "/reset-password",
      { ...data, email: data.email.toLowerCase() },
      { headers: { Accept: "application/json" } }
    )
    return response.data
  },
  getCurrentUser: async () => {
    const response = await server.get<{ data: CurrentUser }>("/api/v1/user", {
      headers: { Accept: "application/json" },
    })

    return response.data.data
  },
  registerUser: async (data: RegisterSchema) => {
    await getCsrfToken()

    const res = await server.post<AuthResponse>(
      "/register",
      { ...data, email: data.email.toLowerCase() },
      { headers: { Accept: "application/json" } }
    )

    return res.data
  },
  loginUser: async (data: LoginSchema) => {
    await getCsrfToken()

    const response = await server.post<AuthResponse>(
      "/login",
      { ...data, email: data.email.toLowerCase() },
      { headers: { Accept: "application/json" } }
    )

    return response.data
  },
  logoutUser: async () => {
    await getCsrfToken()

    const response = await server.post<AuthResponse>("/logout", undefined, {
      headers: { Accept: "application/json" },
    })

    return response.data
  },
  resendVerificationEmail: async () => {
    await getCsrfToken()

    const response = await server.post<AuthResponse>(
      "/email/verification-notification",
      undefined,
      { headers: { Accept: "application/json" } }
    )

    return response.data
  },
}
