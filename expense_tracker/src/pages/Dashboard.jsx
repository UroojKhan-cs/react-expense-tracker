// src/ pages/ Dashboard.jsx

import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
import { ExpenseContext } from "../context/ExpenseContext"


function Dashboard() {

    const {user} = useContext(AuthContext)

    const {income, expense, balance} = useContext(ExpenseContext)

    return(
        <div className="space-y-6">

            <div className="bg-white p-4 rounded-xl shadow">
                <h1 className="text-xl font-bold">
                    Welcome
                </h1>
                <p className="text-gray-600">
                    Email: {user?.email}
                </p>
            </div>

            <div className="grid grid-cols-3 gap-4">

                <div className="bg-white p-5 rounded-xl border-l-4 border-blue-500 shadow hover:shadow-lg">
                    <h2 className="text-gray-500">Balance</h2>
                    <p className="text-2xl font-bold text-blue-600">{balance}</p>
                </div>

                <div className="bg-white p-5 rounded-xl border-l-4 border-green-500 shadow hover:shadow-lg">
                    <h2 className="text-gray-500">Income</h2>
                    <p className="text-2xl font-bold text-green-600">{income}</p>
                </div>

                <div className="bg-white p-5 rounded-xl border-l-4 border-red-500 shadow hover:shadow-lg">
                    <h2 className="text-gray-500">Expense</h2>
                    <p className="text-2xl font-bold text-red-600">{expense}</p>

                </div>
            </div>

            

        </div>
    )
}

export default Dashboard