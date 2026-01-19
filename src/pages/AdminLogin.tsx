import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
    const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const handleLogin = (e: FormEvent) => {
    e.preventDefault()

    // simulasi credential
    if (username === "Masuk" && password === "Masuk123321") {
      localStorage.setItem("isAdmin", "true")
      navigate("/admin")
    } else {
      setError("Username atau password salah")
    }
  }

    return(
      <div className="min-h-screen flex items-center justify-center bg-gray-100 rounded-lg shadow-xl">
        <form onSubmit={handleLogin} className="bg-white p-6 w-80 rounded shadow space-y-4">
            <h1 className="text-xl font-bold text-center">Admin Kurnia Rental</h1>
            {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
            )}
            <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} className="border border-slate-300 p-2 w-full rounded-lg" />
            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="border border-slate-300 p-2 w-full rounded-lg" />
            <button className="w-full bg-blue-800 rounded-md font-semibold text-white py-2" type="submit">Login</button>
        </form>
      </div>
    )
}

export default AdminLogin