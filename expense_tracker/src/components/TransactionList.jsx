// src/ components/ TransactionList.jsx

import React from "react";
import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import TransactionItem from "./TransactionItem";

function TransactionList() {

    const {transactions} = useContext(ExpenseContext)

    return (
        <div className="bg-white p-6 rounded-xl shadow">

            <h2 className="text-lg font-semibold mb-4">
                Transactions
            </h2>

            <div >
                {transactions.length === 0 ? (
                    <p className="text-gray-500">
                        No transaction yet
                    </p>
                ) : (
                    transactions.map( (t) => (
                        <TransactionItem
                            key={t.id}
                            transaction={t}
                        />
                    ))
                )}
            </div>
        </div>
    )
}

export default TransactionList