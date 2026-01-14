export const calculatePercentageDiff = (oldValue: number, newValue: number) => (
  ((newValue - oldValue) / oldValue) * 100).toFixed(0);
