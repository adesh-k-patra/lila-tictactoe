import { Session } from "@heroiclabs/nakama-js"
import { createClient } from "./utils/client"

const client = createClient()

export const api = {
  signup: async (
    username: string,
    password: string,
    email: string
  ): Promise<Session> => {
    return await client?.authenticateEmail(email, password, true, username)
  },

  login: async (
    username: string,
    password: string,
    email?: string
  ): Promise<Session> => {
    return await client?.authenticateEmail(
      email || "",
      password,
      false,
      username
    )
  },

  getAccount: async (session: Session): Promise<any> => {
    return await client?.getAccount(session)
  },
}
