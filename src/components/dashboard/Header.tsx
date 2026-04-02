import { useFinance } from "@/context/FinanceContext";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield, Eye, Download, Sun, Moon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { useEffect, useState } from "react";

const Header = () => {
  const { role, setRole, transactions } = useFinance();
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const exportCSV = () => {
    const headers = "Date,Description,Amount,Category,Type\n";
    const rows = transactions.map(t =>
      `${t.date},"${t.description}",${t.amount},${t.category},${t.type}`
    ).join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Transactions exported successfully!");
  };

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between opacity-0 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Finance Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track your income, expenses, and financial health
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="icon"
          className="h-8 w-8"
          onClick={() => setDark(d => !d)}
          title={dark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
        <Button variant="outline" size="sm" className="gap-2" onClick={exportCSV}>
          <Download className="h-4 w-4" />
          <span className="hidden sm:inline">Export</span>
        </Button>
        <div className="flex items-center gap-2">
          <Badge variant={role === "admin" ? "default" : "secondary"} className="gap-1.5">
            {role === "admin" ? <Shield className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            {role === "admin" ? "Admin" : "Viewer"}
          </Badge>
          <Select value={role} onValueChange={v => setRole(v as any)}>
            <SelectTrigger className="w-[120px] h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="admin">
                <span className="flex items-center gap-2"><Shield className="h-3 w-3" /> Admin</span>
              </SelectItem>
              <SelectItem value="viewer">
                <span className="flex items-center gap-2"><Eye className="h-3 w-3" /> Viewer</span>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </header>
  );
};

export default Header;
