import { ExpenseItem } from "@/components/ExpenseItem";
import { Header } from "@/components/Header";

export default function Home() {
  return (
    <main>
      <Header />
      <ul>
        <ExpenseItem title="Petrol" amount={500} />
        <ExpenseItem title="Lunch" amount={350} />
      </ul>
    </main>
  );
}