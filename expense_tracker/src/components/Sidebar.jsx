// src/ components/ Sidebar.jsx

import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { useNavigate, Link } from "react-router-dom"

function Sidebar() {

    const {logout} = useContext(AuthContext)
    const navigate = useNavigate()


    return (
        <div className="w-64 bg-gray-900 text-white min-h-screen p-6 flex flex-col justify-between">

            <div>
                <h1 className="text-xl font-bold mb-6">
                    Finance App
                </h1>

                <ul className="space-y-4">
                    <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
                        <Link to="/dashboard">Dashboard</Link>
                    </li>

                    <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
                        <Link to="/transactions">Transactions</Link>
                    </li>

                    <li className="hover:bg-gray-700 p-2 rounded cursor-pointer">
                        <Link to="/reports">Reports</Link>
                    </li>
                </ul>

            </div>

            <button
                onClick={ () => {
                    logout();
                    navigate("/")
                }}
                className="bg-red-500 hover:bg-red-600 p-2 rounded"
            >
                Logout
            </button>

        </div>
    )
}

export default Sidebar