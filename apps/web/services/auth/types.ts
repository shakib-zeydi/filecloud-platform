export type AuthResponse = {
  success: boolean
  message: string
  data: null
}

export type CurrentUser = {
  name: string
  email: string
  email_verified_at: string | null
  quota_bytes: number
  quota_bytes_used: number
}
