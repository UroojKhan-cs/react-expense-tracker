// src/ components/ TransactionItem.jsx

import React from "react";
import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

function TransactionItem({transaction}) {

    const {deleteTransaction} = useContext(ExpenseContext)


    return (
        <div className="flex justify-between items-center border p-4 rounded-xl shadow-sm bg-white">
            
            <div>
                <h4 className="font-bold text-lg">
                    {transaction.category}
                </h4>

                <p className="text-gray-600">
                    {transaction.note}
                </p>


                <small className="text-gray-400">
                    {transaction.date}
                </small>
                
                <p
                    className={`mt-2 font-semibold ${
                        transaction.type === "income"
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                >
                    {transaction.type} — Rs {transaction.amount}
                </p>
      </div>
        </div>
    )
}
export default TransactionItem