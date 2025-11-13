import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../auth/useAuth"

function HomePage() {
  const [email, setEmail] = useState<string>("")
  const [username, setUsername] = useState<string>("")
  const [password, setPassword] = useState<string>("")

  const { login, signup } = useAuth()
  const navigate = useNavigate()

  async function handleLogin() {
    const success = await login(username, password, email)
    if (success) navigate("/dashboard")
  }

  async function handleSignup() {
    const success = await signup(username, password, email)
    if (success) navigate("/dashboard")
  }

  return (
    <div>
      <input
        placeholder="Email"
        type="text"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        placeholder="Username"
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin} disabled={!username || !password}>
        Log In
      </button>
      <button
        onClick={handleSignup}
        disabled={!email || !username || !password}
      >
        Sign Up
      </button>
    </div>
  )
}

export default HomePage
