import MetricCard from '../MetricCard';

export default function MetricCardExample() {
  return (
    <div className="p-8 bg-background">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl">
        <MetricCard title="Total Income" value={5420.50} type="income" />
        <MetricCard title="Total Expenses" value={3280.75} type="expense" />
        <MetricCard title="Current Balance" value={2139.75} type="balance" />
      </div>
    </div>
  );
}
