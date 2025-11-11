import AddTransactionForm from '../AddTransactionForm';

export default function AddTransactionFormExample() {
  return (
    <div className="p-8 bg-background">
      <AddTransactionForm onTransactionAdded={() => console.log('Transaction added callback')} />
    </div>
  );
}
