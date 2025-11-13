import { Outlet, Navigate } from "react-router-dom"
import { useAuth } from "../auth/useAuth"

export default function ProtectedLayout() {
  const { session } = useAuth()
  if (!session) return <Navigate to="/" replace />

  return <Outlet />
}
