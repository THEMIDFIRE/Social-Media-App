import type { ApiResponse, LoginPayload, RegisterPayload } from "@/types"

import { client } from "./client"

export const register = async (payload: RegisterPayload) => {
  const { data } = await client.post<ApiResponse>("/users/signup", payload)

  return data
}
export const login = async (payload: LoginPayload) => {
  const { data } = await client.post<ApiResponse>("/users/signin", payload)

  return data
}
