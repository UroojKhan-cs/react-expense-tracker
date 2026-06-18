// src/ context // AuthContext.jsx

import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext()

export function AuthProvider({children}) {

    const [user, setUser] = useState(null)

    useEffect(() => {
        const savedUser = localStorage.getItem("user")
        if (savedUser) {
            setUser(JSON.parse(savedUser))
        }
    }, [])


    const register = (email, password) => {

        if(!email || !password) {
            alert("Email and password are required!")
            return false
        }

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const exists = users.find((u) => u.email === email);

        if(exists) {
            alert("User already exist!")
            return false
        }

        const newUser = {email, password};

        users.push(newUser)
        localStorage.setItem("users", JSON.stringify(users))

        alert("Registered Successfully")
        return true
    }


    const login = (email, password) => {

        if(!email || !password) {
            alert("Email and password are required!")
            return false
        }

        const users = JSON.parse(localStorage.getItem("users")) || []

        const foundUser = users.find(
            u => u.email === email && u.password === password
        )

        if(foundUser) {
            setUser(foundUser)
            localStorage.setItem("user", JSON.stringify(foundUser))
            return true
        }

        alert("Invalid Credentials")
        return false
    }


    const logout = () => {
        setUser(null)
        localStorage.removeItem("user")
    }

    return (
        <AuthContext.Provider value={ {user, login, register, logout}}>
            {children}
        </AuthContext.Provider>
    )

}