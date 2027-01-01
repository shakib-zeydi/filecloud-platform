import { mutationOptions, queryOptions } from "@tanstack/react-query"

import { authAPI } from "./api"

export const authQueries = {
  currentUser: () =>
    queryOptions({
      queryKey: ["auth", "current-user"],
      queryFn: authAPI.getCurrentUser,
      retry: false,
    }),
}

export const authMutations = {
  forgotPassword: () =>
    mutationOptions({
      mutationKey: ["auth", "forgot-password"],
      mutationFn: authAPI.forgotPassword,
    }),
  resetPassword: () =>
    mutationOptions({
      mutationKey: ["auth", "reset-password"],
      mutationFn: authAPI.resetPassword,
    }),
  resendVerificationEmail: () =>
    mutationOptions({
      mutationKey: ["auth", "resend-verification-email"],
      mutationFn: authAPI.resendVerificationEmail,
    }),
  logoutUser: () =>
    mutationOptions({
      mutationKey: ["auth", "logout"],
      mutationFn: authAPI.logoutUser,
    }),
  loginUser: () =>
    mutationOptions({
      mutationKey: ["auth", "login"],
      mutationFn: authAPI.loginUser,
    }),
  registerUser: () =>
    mutationOptions({
      mutationKey: ["auth", "register"],
      mutationFn: authAPI.registerUser,
    }),
}
