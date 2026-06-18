// src/components/Header.jsx

import React from "react";
import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

function Header() {

    const { income, expense, balance } = useContext(ExpenseContext)

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">


            <div className="bg-white p-5 rounded-xl shadow border-l-4 border-blue-500">
                <p className="text-gray-500">
                    Balance
                </p>
                <h2 className="text-2xl font-bold text-blue-600">{balance}</h2>
            </div>


            <div className="bg-white p-5 rounded-xl shadow border-l-4 border-green-500">
                <p className="text-gray-500">
                    Income
                </p>
                <h2 className="text-2xl font-bold text-green-600">{income}</h2>
            </div>
            

            <div className="bg-white p-5 rounded-xl shadow border-l-4 border-red-500">
                <p className="text-gray-500">
                    Expense
                </p>
                <h2 className="text-2xl font-bold text-red-600">{expense}</h2>
            </div>

        </div>
    )
}

export default Header
