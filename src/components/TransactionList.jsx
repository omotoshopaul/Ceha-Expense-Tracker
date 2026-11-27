import TransactionRow from './TransactionRow.jsx';

export default function TransactionList({ transactions, onEdit, onDelete }) {
  return (
    <div className="min-w-0 md:overflow-hidden md:rounded-3xl md:border md:border-white/10 md:bg-[#1c1c1c]/40">
      {/* Desktop column headers */}
      <div
        aria-hidden="true"
        className="hidden border-b border-white/10 bg-[#1c1c1c]/80 px-5 py-3.5 text-xs font-medium text-[#8f8f8f] md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1.2fr)_92px] md:items-center md:gap-4"
      >
        <span>Title</span>
        <span>Category</span>
        <span>Date</span>
        <span className="text-right">Amount</span>
        <span className="text-right">Actions</span>
      </div>

      <ul className="flex flex-col gap-3 md:gap-0">
        {transactions.map((tx) => (
          <TransactionRow
            key={tx.id}
            transaction={tx}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}
