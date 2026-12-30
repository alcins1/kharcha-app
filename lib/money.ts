export function showMoney(amount: number) {
  return `Rs ${amount.toLocaleString("en-PK")}`;
}

export function addUp(expenses: { amount: number }[]) {
  let total = 0;
  for (const expense of expenses) {
    total = total + expense.amount;
  }
  return total;
}
