import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router"

import { login } from "@/api/auth"
import { setToken } from "@/lib/token"

export function useLogin() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      const token = data.data?.token

      if (token) setToken(token)
      navigate({ to: "/" })
    },
  })
}
