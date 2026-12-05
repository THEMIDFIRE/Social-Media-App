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

export type ApiResponse = {
  success: boolean
  message: string
  errors?: string
  data?: Data
}

export type Data = {
  token: string
  tokenType: string
  expiresIn: string
  user: User
}

export type User = {
  id: string
  name: string
  username: string
  email: string
  photo: string
  cover: string
}
