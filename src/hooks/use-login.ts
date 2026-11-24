import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router"

import { login } from "@/api/auth"

export function useLogin() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: login,
    onSuccess: () => navigate({ to: "/" }),
  })
}
