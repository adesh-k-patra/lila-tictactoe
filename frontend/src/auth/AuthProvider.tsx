import { useEffect, useState } from "react"
import type { ReactNode } from "react"
import { Session } from "@heroiclabs/nakama-js"
import { AuthContext } from "./AuthContext"
import { api } from "../api"

type Props = {
  children: ReactNode
}

export function AuthProvider({ children }: Props) {
  const [account, setAccount] = useState<any | null>(null)

  const [session, setSession] = useState<Session | null>(() => {
    const stored = localStorage.getItem("nakama_session")
    if (!stored) return null

    try {
      const json = JSON.parse(stored)
      const restored = Session.restore(json.token, json.refresh_token)

      if (restored.isexpired(Date.now())) {
        localStorage.removeItem("nakama_session")
        return null
      }
      return restored
    } catch {
      return null
    }
  })

  useEffect(() => {
    if (!session) return
    ;(async () => {
      try {
        const account = await api.getAccount(session)
        if (account) setAccount(account)
      } catch (err) {
        console.error("Failed to fetch account:", err)
      }
    })()
  }, [session])

  function saveSession(sess: Session) {
    localStorage.setItem(
      "nakama_session",
      JSON.stringify({
        token: sess.token,
        refresh_token: sess.refresh_token,
      })
    )
  }

  async function login(username: string, password: string, email?: string) {
    const session = await api.login(username, password, email)
    if (session) {
      setSession(session)
      saveSession(session)
      return true
    }
    return false
  }

  async function signup(username: string, password: string, email: string) {
    const session = await api.signup(username, password, email)
    if (session) {
      setSession(session)
      saveSession(session)
      return true
    }
    return false
  }

  function logout() {
    localStorage.removeItem("nakama_session")
    setSession(null)
    setAccount(null)
  }

  return (
    <AuthContext.Provider value={{ session, account, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
