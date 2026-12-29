type Props = {
  title: string;
  amount: number;
};

export function ExpenseItem({ title, amount }: Props) {
  return (
    <li>
      <span>{title}</span> <strong>Rs {amount}</strong>
    </li>
  );
}