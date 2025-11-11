export const getMockPrediction = () => {
  const currentBalance = Math.random() * 5000 + 2000;
  const predictedBalance = currentBalance + (Math.random() * 1000 - 300);
  const trend = predictedBalance > currentBalance ? 'up' : 'down';
  
  return {
    currentBalance: currentBalance.toFixed(2),
    predictedBalance: predictedBalance.toFixed(2),
    trend,
    confidence: (Math.random() * 20 + 75).toFixed(1),
    timeframe: '30 days',
  };
};

export const CATEGORIES = [
  'Salary',
  'Freelance',
  'Investment',
  'Food',
  'Transportation',
  'Entertainment',
  'Utilities',
  'Healthcare',
  'Shopping',
  'Other',
];
