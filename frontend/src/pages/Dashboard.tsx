import { useAuth } from "../auth/useAuth"

function Dashboard() {
  const { account } = useAuth()
  console.log(account)
  return <>Hi there</>
}

export default Dashboard
