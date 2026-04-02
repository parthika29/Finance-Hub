import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { monthlyData } from "@/data/mockData";

const BalanceTrendChart = () => (
  <div className="glass-card rounded-2xl p-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
    <h3 className="mb-1 text-lg font-semibold text-foreground">Balance Trend</h3>
    <p className="mb-6 text-sm text-muted-foreground">Income vs Expenses over the last 6 months</p>
    <div className="h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={monthlyData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(152, 60%, 42%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(152, 60%, 42%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(0, 72%, 51%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(0, 72%, 51%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 15%, 90%)" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(0, 0%, 100%)",
              border: "1px solid hsl(220, 15%, 90%)",
              borderRadius: "12px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              padding: "12px 16px",
            }}
            formatter={(value: number) => [`₹${value.toLocaleString("en-IN")}`, ""]}
            labelStyle={{ fontWeight: 600, marginBottom: 4 }}
          />
          <Area type="monotone" dataKey="income" stroke="hsl(152, 60%, 42%)" strokeWidth={2.5} fill="url(#incomeGrad)" name="Income" />
          <Area type="monotone" dataKey="expenses" stroke="hsl(0, 72%, 51%)" strokeWidth={2.5} fill="url(#expenseGrad)" name="Expenses" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export default BalanceTrendChart;
