import { createContext } from "react"
import type { Session } from "@heroiclabs/nakama-js"

export interface AuthContextType {
  session: Session | null
  account: any | null
  login: (
    username: string,
    password: string,
    email?: string
  ) => Promise<boolean>
  signup: (
    username: string,
    password: string,
    email: string
  ) => Promise<boolean>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType | null>(null)
