// src/ context/ ExpenseContext.jsx

import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";

export const ExpenseContext = createContext()

export function ExpenseProvider ({children}) {
    
    const {user} = useContext(AuthContext)

    const [transactions, setTransactions] = useState([])

    // load from local storage
    useEffect( () => {

        if(!user) return

        const saved = localStorage.getItem(`transactions_${user?.email}`)
       
        if(saved) {
            setTransactions(JSON.parse(saved))
        }
        else {
            setTransactions([])
        }
    }, [user])


    // save to local storage
    useEffect( () => {

        if(!user) return

        localStorage.setItem(`transactions_${user.email}`, JSON.stringify(transactions))
        
    }, [transactions, user])


    const addTransaction = (type,
        category,
        amount,
        note,
        date
    ) => {
        const newTransaction = {
            id: Date.now(),
            type,
            category,
            amount: Number(amount),
            note,
            date
        }

        setTransactions([...transactions, newTransaction])
    }


    const deleteTransaction = (id) => {
        setTransactions(transactions.filter( (transaction) => transaction.id !== id ))
    }


    // calculation
    const income = transactions.filter( (t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0) 

    const expense = transactions.filter( (t) => t.type === "expense")
    .reduce( (acc, t) => acc + t.amount, 0)


    const balance = income - expense

    const savings = income - expense

    return (
        <ExpenseContext.Provider value={{
            transactions,
            addTransaction,
            deleteTransaction,
            income,
            expense,
            balance,
            savings
        }}>
            {children}

        </ExpenseContext.Provider>
    )

}




