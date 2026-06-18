// src/ components/ TransactionForm.jsx

import React from "react";
import { useState, useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import { expenseCategories, incomeCategories } from "../data/categories";

function TransactionForm() {

    const {addTransaction} = useContext(ExpenseContext)

    const [type, setType] = useState("income")
    const [category, setCategory] = useState("Grocery")
    const [amount, setAmount] = useState("")
    const [note, setNote] = useState("")
    const [date, setDate] = useState("")

    const categories = 
        type === "income" ? incomeCategories : expenseCategories


    const handleSubmit = () => {
        if (!amount) return
        
        addTransaction(
            type,
            category,
            amount,
            note,
            date
        )

        setAmount("")
        setNote("")
        setDate("")
        setCategory("")

    }

    return (
        
        <div className="bg-white p-6 rounded-2xl shadow-lg space-y-4">

            <h2 className="text-xl font-bold text-gray-700">
                Add Transaction
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

                <select
                    className="border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
                    value={type}
                    onChange={ (e) => {
                        setType(e.target.value)
                        setCategory("")
                    }}
                >
                    <option value={"income"}>Income</option>
                    <option value={"expense"}>Expense</option>
                </select>

                <select 
                    className="border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">Select Category</option>
                    {categories.map((cat, i) => (
                        <option key={i} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
            </div>

             <input
                type="number"
                placeholder="Enter amount"
                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
            />

            <input
                type="text"
                placeholder="Add note"
                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
                value={note}
                onChange={(e) => setNote(e.target.value)}
            />

            <input
                type="date"
                className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-blue-400"
                value={date}
                onChange={(e) => setDate(e.target.value)}
            />

      
            <button
                onClick={handleSubmit}
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
                Add Transaction
            </button>

        </div>
    )
}

export default  TransactionForm