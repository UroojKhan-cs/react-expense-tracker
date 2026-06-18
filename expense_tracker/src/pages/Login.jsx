// src/ pages /Login.jsx
import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {

    const {login, register} = useContext(AuthContext)
    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const handleLogin = () => {
        if(!email || !password) {
            alert("Email and password are required!")
            return
        }

        const ok = login(email, password)
        if(ok) navigate("/dashboard")
    }

    const handleRegister = () => {
        const ok = register(email, password)
        if(ok) {
            alert("Now login please!")
        }
    }

    return(
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-purple-200">

            <div className="bg-white p-8 w-[380px] rounded-2xl shadow-xl space-y-4">

                <h1  className="text-2xl font-bold text-center">
                    Login / Register
                </h1>

            <input
                type="text"
                className="w-full border p-3 rounded"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                className="w-full border p-3 rounded"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
            />

            <button
                onClick={handleLogin}
                className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
            >
                Login
            </button>

            <button 
                onClick={handleRegister}
                 className="w-full bg-green-600 text-white p-3 rounded hover:bg-green-700"
            >
                Register
            </button>
            </div>

        </div>
    )
}

export default Login