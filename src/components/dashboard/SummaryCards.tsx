import { useFinance } from "@/context/FinanceContext";
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from "lucide-react";

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

interface CardProps {
  title: string;
  amount: number;
  icon: React.ReactNode;
  gradient: string;
  delay: string;
  trend?: string;
}

const SummaryCard = ({ title, amount, icon, gradient, delay, trend }: CardProps) => (
  <div
    className={`relative overflow-hidden rounded-2xl p-6 ${gradient} text-primary-foreground opacity-0 animate-fade-in transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg`}
    style={{ animationDelay: delay, animationFillMode: "forwards" }}
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium opacity-85">{title}</p>
        <p className="mt-2 text-3xl font-bold tracking-tight">{formatCurrency(amount)}</p>
        {trend && <p className="mt-1 text-xs font-medium opacity-75">{trend}</p>}
      </div>
      <div className="rounded-xl bg-primary-foreground/20 p-3 backdrop-blur-sm">{icon}</div>
    </div>
    <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-full bg-primary-foreground/10" />
    <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-primary-foreground/5" />
  </div>
);

const SummaryCards = () => {
  const { totalBalance, totalIncome, totalExpenses } = useFinance();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <SummaryCard
        title="Total Balance"
        amount={totalBalance}
        icon={<Wallet className="h-6 w-6" />}
        gradient="gradient-primary"
        delay="0s"
        trend="+12.5% from last month"
      />
      <SummaryCard
        title="Total Income"
        amount={totalIncome}
        icon={<TrendingUp className="h-6 w-6" />}
        gradient="gradient-income"
        delay="0.1s"
        trend={`${((totalIncome / (totalIncome + totalExpenses)) * 100).toFixed(1)}% of total flow`}
      />
      <SummaryCard
        title="Total Expenses"
        amount={totalExpenses}
        icon={<TrendingDown className="h-6 w-6" />}
        gradient="gradient-expense"
        delay="0.2s"
        trend={`${((totalExpenses / (totalIncome + totalExpenses)) * 100).toFixed(1)}% of total flow`}
      />
    </div>
  );
};

export default SummaryCards;
