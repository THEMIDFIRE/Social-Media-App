import { SVGProps } from "react"

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number
}

export type RegisterPayload = {
  name: string
  username: string
  email: string
  dateOfBirth: string
  gender: "male" | "female"
  password: string
  rePassword: string
}

export type LoginPayload = {
  email: string
  password: string
}

export type ApiResponse<T = unknown> = {
  success?: boolean
  message: string
  data?: T
}
