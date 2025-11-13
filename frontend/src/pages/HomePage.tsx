function HomePage() {
  function logIn() {}
  function signUp() {}
  return (
    <div>
      <input placeholder="Username" type="text" />
      <input placeholder="Password" type="password" />
      <button onClick={logIn}>Log In</button>
      <button onClick={signUp}>Sign Up</button>
    </div>
  )
}

export default HomePage
