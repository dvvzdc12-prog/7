import { useState } from "react"

function App() {

  const [email, setEmail] = useState("")

  const [password, setPassword] = useState("")

  const [message, setMessage] = useState("")

  const submit = async (e) => {
    e.preventDefault();

    const res = await fetch("https://reqres.in/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": "reqres-free-v1",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    })

    const data = await res.json()

    if (res.ok) {
      localStorage.setItem("token", data.token)

      setMessage("успешный вход")
    } else {
      setMessage("неверные данныее")
    }
  }

  return (
    <div>
      <h2>вход</h2>

      <form onSubmit={submit}>
        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />

        <input
          type="password"
          placeholder="ппароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />

        <button>войти</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  )
}

export default App
