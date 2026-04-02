import { useFinance } from "@/context/FinanceContext";
import { categoryIcons, Category, categoryColors } from "@/data/mockData";
import { useMemo } from "react";
import { TrendingUp, TrendingDown, PieChart, Lightbulb, ArrowRight } from "lucide-react";

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const InsightsSection = () => {
  const { transactions, totalIncome, totalExpenses } = useFinance();

  const insights = useMemo(() => {
    // Highest spending category
    const expenseByCategory = new Map<Category, number>();
    transactions.filter(t => t.type === "expense").forEach(t => {
      expenseByCategory.set(t.category, (expenseByCategory.get(t.category) || 0) + t.amount);
    });
    const highestCategory = Array.from(expenseByCategory.entries()).sort((a, b) => b[1] - a[1])[0];

    // Monthly comparison (current vs previous)
    const now = new Date();
    const currentMonth = transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === now.getMonth() - 1 && d.getFullYear() === now.getFullYear();
    });
    const prevMonth = transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() === now.getMonth() - 2 && d.getFullYear() === now.getFullYear();
    });

    const currentExpense = currentMonth.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const prevExpense = prevMonth.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    const expenseChange = prevExpense > 0 ? ((currentExpense - prevExpense) / prevExpense) * 100 : 0;

    // Average transaction
    const avgTransaction = transactions.length > 0
      ? transactions.reduce((s, t) => s + t.amount, 0) / transactions.length
      : 0;

    // Savings rate
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

    return { highestCategory, expenseChange, currentExpense, prevExpense, avgTransaction, savingsRate };
  }, [transactions, totalIncome, totalExpenses]);

  const cards = [
    {
      title: "Highest Spending",
      value: insights.highestCategory ? `${categoryIcons[insights.highestCategory[0]]} ${insights.highestCategory[0]}` : "N/A",
      subtitle: insights.highestCategory ? formatCurrency(insights.highestCategory[1]) : "",
      icon: <PieChart className="h-5 w-5" />,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Monthly Change",
      value: `${insights.expenseChange >= 0 ? "+" : ""}${insights.expenseChange.toFixed(1)}%`,
      subtitle: "vs previous month",
      icon: insights.expenseChange >= 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />,
      color: insights.expenseChange >= 0 ? "text-expense" : "text-income",
      bgColor: insights.expenseChange >= 0 ? "bg-expense/10" : "bg-income/10",
    },
    {
      title: "Savings Rate",
      value: `${insights.savingsRate.toFixed(1)}%`,
      subtitle: "of total income saved",
      icon: <Lightbulb className="h-5 w-5" />,
      color: insights.savingsRate > 30 ? "text-income" : "text-warning",
      bgColor: insights.savingsRate > 30 ? "bg-income/10" : "bg-warning/10",
    },
    {
      title: "Avg Transaction",
      value: formatCurrency(insights.avgTransaction),
      subtitle: `across ${transactions.length} transactions`,
      icon: <ArrowRight className="h-5 w-5" />,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ];

  return (
    <div className="glass-card rounded-2xl p-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}>
      <h3 className="mb-1 text-lg font-semibold text-foreground">Insights</h3>
      <p className="mb-6 text-sm text-muted-foreground">Key observations from your financial data</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((card, i) => (
          <div
            key={card.title}
            className="group flex items-start gap-4 rounded-xl border border-border/50 p-4 transition-all duration-300 hover:border-border hover:shadow-sm"
          >
            <div className={`rounded-xl p-2.5 ${card.bgColor} ${card.color} transition-transform duration-300 group-hover:scale-110`}>
              {card.icon}
            </div>
            <div>
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{card.title}</p>
              <p className={`mt-1 text-lg font-bold ${card.color}`}>{card.value}</p>
              <p className="text-xs text-muted-foreground">{card.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsightsSection;
