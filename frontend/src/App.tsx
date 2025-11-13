import { BrowserRouter, Route, Routes } from "react-router-dom"
import "./App.css"
import HomePage from "./pages/HomePage"
import Dashboard from "./pages/Dashboard"
import { AuthProvider } from "./auth/AuthProvider"
import ProtectedLayout from "./layout/ProtectedLayout"

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route element={<ProtectedLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
