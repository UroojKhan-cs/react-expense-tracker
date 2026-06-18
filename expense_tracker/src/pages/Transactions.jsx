// src/pages/Transactions.jsx

import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

function Transactions() {
  return (
    <div className="space-y-6">

      <h1 className="text-2xl font-bold">💰 Transactions</h1>

      <TransactionForm />
      <TransactionList />

    </div>
  );
}

export default Transactions;