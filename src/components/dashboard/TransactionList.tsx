import { useFinance } from "@/context/FinanceContext";
import { categoryIcons } from "@/data/mockData";
import { Search, SlidersHorizontal, ArrowUpDown, Trash2, Plus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { categories } from "@/data/mockData";
import { useState } from "react";
import AddTransactionDialog from "./AddTransactionDialog";
import { Badge } from "@/components/ui/badge";

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(n);

const TransactionList = () => {
  const { filteredTransactions, filters, setFilters, role, deleteTransaction } = useFinance();
  const [showAdd, setShowAdd] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const toggleSort = () => {
    setFilters(f => ({
      ...f,
      sortOrder: f.sortOrder === "asc" ? "desc" : "asc",
    }));
  };

  return (
    <div className="glass-card rounded-2xl p-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Transactions</h3>
          <p className="text-sm text-muted-foreground">{filteredTransactions.length} transactions found</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="gap-2"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
          <Button variant="outline" size="sm" className="gap-2" onClick={toggleSort}>
            <ArrowUpDown className="h-4 w-4" />
            {filters.sortBy === "date" ? "Date" : "Amount"} {filters.sortOrder === "asc" ? "↑" : "↓"}
          </Button>
          {role === "admin" && (
            <Button size="sm" className="gap-2" onClick={() => setShowAdd(true)}>
              <Plus className="h-4 w-4" />
              Add
            </Button>
          )}
        </div>
      </div>

      {showFilters && (
        <div className="mt-4 flex flex-col gap-3 rounded-xl bg-muted/50 p-4 animate-slide-down sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              value={filters.search}
              onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
              className="pl-9 bg-card"
            />
          </div>
          <Select value={filters.type} onValueChange={v => setFilters(f => ({ ...f, type: v as any }))}>
            <SelectTrigger className="w-full sm:w-[140px] bg-card">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="income">Income</SelectItem>
              <SelectItem value="expense">Expense</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filters.category} onValueChange={v => setFilters(f => ({ ...f, category: v as any }))}>
            <SelectTrigger className="w-full sm:w-[180px] bg-card">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(c => (
                <SelectItem key={c} value={c}>{categoryIcons[c]} {c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={filters.sortBy} onValueChange={v => setFilters(f => ({ ...f, sortBy: v as any }))}>
            <SelectTrigger className="w-full sm:w-[130px] bg-card">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Date</SelectItem>
              <SelectItem value="amount">Amount</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      <div className="mt-4 space-y-1">
        {filteredTransactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
            <Search className="mb-3 h-10 w-10 opacity-40" />
            <p className="font-medium">No transactions found</p>
            <p className="text-sm">Try adjusting your filters</p>
          </div>
        ) : (
          filteredTransactions.map((t, i) => (
            <div
              key={t.id}
              className="group flex items-center gap-4 rounded-xl p-3 transition-all duration-200 hover:bg-muted/50"
              style={{ animationDelay: `${i * 0.03}s` }}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-muted text-lg">
                {categoryIcons[t.category]}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{t.description}</p>
                <div className="flex items-center gap-2">
                  <p className="text-xs text-muted-foreground">{new Date(t.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</p>
                  <Badge variant="outline" className="text-[10px] px-1.5 py-0">{t.category}</Badge>
                </div>
              </div>
              <div className="text-right flex items-center gap-2">
                <span className={`text-sm font-semibold ${t.type === "income" ? "text-income" : "text-expense"}`}>
                  {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                </span>
                {role === "admin" && (
                  <button
                    onClick={() => deleteTransaction(t.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
      <AddTransactionDialog open={showAdd} onOpenChange={setShowAdd} />
    </div>
  );
};

export default TransactionList;
