import { FinanceProvider } from "@/context/FinanceContext";
import Header from "@/components/dashboard/Header";
import SummaryCards from "@/components/dashboard/SummaryCards";
import BalanceTrendChart from "@/components/dashboard/BalanceTrendChart";
import SpendingBreakdown from "@/components/dashboard/SpendingBreakdown";
import TransactionList from "@/components/dashboard/TransactionList";
import InsightsSection from "@/components/dashboard/InsightsSection";

const Index = () => (
  <FinanceProvider>
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Header />
        <div className="mt-6 space-y-6">
          <SummaryCards />
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <BalanceTrendChart />
            </div>
            <div className="lg:col-span-2">
              <SpendingBreakdown />
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <TransactionList />
            </div>
            <div className="lg:col-span-2">
              <InsightsSection />
            </div>
          </div>
        </div>
        <footer className="mt-8 pb-6 text-center text-xs text-muted-foreground">
          Finance Dashboard — Built with React, Tailwind CSS & Recharts
        </footer>
      </div>
    </div>
  </FinanceProvider>
);

export default Index;
