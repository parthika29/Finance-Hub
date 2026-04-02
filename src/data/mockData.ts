export type TransactionType = "income" | "expense";

export type Category =
  | "Salary"
  | "Freelance"
  | "Investment"
  | "Food & Dining"
  | "Shopping"
  | "Transportation"
  | "Entertainment"
  | "Bills & Utilities"
  | "Healthcare"
  | "Education"
  | "Travel"
  | "Other";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: Category;
  type: TransactionType;
}

export type Role = "admin" | "viewer";

export const categories: Category[] = [
  "Salary", "Freelance", "Investment", "Food & Dining", "Shopping",
  "Transportation", "Entertainment", "Bills & Utilities", "Healthcare",
  "Education", "Travel", "Other",
];

export const incomeCategories: Category[] = ["Salary", "Freelance", "Investment"];
export const expenseCategories: Category[] = categories.filter(c => !incomeCategories.includes(c));

export const categoryIcons: Record<Category, string> = {
  Salary: "💼", Freelance: "💻", Investment: "📈",
  "Food & Dining": "🍽️", Shopping: "🛍️", Transportation: "🚗",
  Entertainment: "🎬", "Bills & Utilities": "📄", Healthcare: "🏥",
  Education: "📚", Travel: "✈️", Other: "📦",
};

export const categoryColors: Record<Category, string> = {
  Salary: "hsl(230, 70%, 55%)", Freelance: "hsl(270, 55%, 55%)", Investment: "hsl(190, 70%, 45%)",
  "Food & Dining": "hsl(38, 92%, 50%)", Shopping: "hsl(340, 65%, 55%)", Transportation: "hsl(200, 60%, 50%)",
  Entertainment: "hsl(280, 55%, 55%)", "Bills & Utilities": "hsl(0, 72%, 51%)", Healthcare: "hsl(152, 60%, 42%)",
  Education: "hsl(210, 65%, 50%)", Travel: "hsl(170, 55%, 45%)", Other: "hsl(220, 10%, 50%)",
};

const generateId = () => Math.random().toString(36).substring(2, 10);

export const mockTransactions: Transaction[] = [
  { id: generateId(), date: "2025-03-28", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
  { id: generateId(), date: "2025-03-27", description: "Grocery Store", amount: 89.50, category: "Food & Dining", type: "expense" },
  { id: generateId(), date: "2025-03-26", description: "Freelance Project", amount: 1500, category: "Freelance", type: "income" },
  { id: generateId(), date: "2025-03-25", description: "Electric Bill", amount: 120, category: "Bills & Utilities", type: "expense" },
  { id: generateId(), date: "2025-03-24", description: "Online Shopping", amount: 245.99, category: "Shopping", type: "expense" },
  { id: generateId(), date: "2025-03-23", description: "Movie Tickets", amount: 32, category: "Entertainment", type: "expense" },
  { id: generateId(), date: "2025-03-22", description: "Gas Station", amount: 55, category: "Transportation", type: "expense" },
  { id: generateId(), date: "2025-03-21", description: "Stock Dividend", amount: 340, category: "Investment", type: "income" },
  { id: generateId(), date: "2025-03-20", description: "Restaurant Dinner", amount: 78.50, category: "Food & Dining", type: "expense" },
  { id: generateId(), date: "2025-03-19", description: "Online Course", amount: 49.99, category: "Education", type: "expense" },
  { id: generateId(), date: "2025-03-18", description: "Uber Ride", amount: 22.30, category: "Transportation", type: "expense" },
  { id: generateId(), date: "2025-03-17", description: "Gym Membership", amount: 45, category: "Healthcare", type: "expense" },
  { id: generateId(), date: "2025-03-15", description: "Freelance Design", amount: 800, category: "Freelance", type: "income" },
  { id: generateId(), date: "2025-03-14", description: "Internet Bill", amount: 65, category: "Bills & Utilities", type: "expense" },
  { id: generateId(), date: "2025-03-13", description: "Coffee Shop", amount: 12.50, category: "Food & Dining", type: "expense" },
  { id: generateId(), date: "2025-03-12", description: "Flight Tickets", amount: 380, category: "Travel", type: "expense" },
  { id: generateId(), date: "2025-03-10", description: "Book Purchase", amount: 29.99, category: "Education", type: "expense" },
  { id: generateId(), date: "2025-03-08", description: "Concert Tickets", amount: 95, category: "Entertainment", type: "expense" },
  { id: generateId(), date: "2025-03-05", description: "Freelance Writing", amount: 600, category: "Freelance", type: "income" },
  { id: generateId(), date: "2025-03-03", description: "Pharmacy", amount: 35.50, category: "Healthcare", type: "expense" },
  { id: generateId(), date: "2025-03-01", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
  { id: generateId(), date: "2025-02-28", description: "Water Bill", amount: 40, category: "Bills & Utilities", type: "expense" },
  { id: generateId(), date: "2025-02-25", description: "Clothing Store", amount: 189, category: "Shopping", type: "expense" },
  { id: generateId(), date: "2025-02-22", description: "Stock Dividend", amount: 280, category: "Investment", type: "income" },
  { id: generateId(), date: "2025-02-20", description: "Takeout Food", amount: 42, category: "Food & Dining", type: "expense" },
  { id: generateId(), date: "2025-02-18", description: "Streaming Service", amount: 15.99, category: "Entertainment", type: "expense" },
  { id: generateId(), date: "2025-02-15", description: "Car Insurance", amount: 150, category: "Transportation", type: "expense" },
  { id: generateId(), date: "2025-02-12", description: "Freelance Project", amount: 1200, category: "Freelance", type: "income" },
  { id: generateId(), date: "2025-02-10", description: "Dentist Visit", amount: 200, category: "Healthcare", type: "expense" },
  { id: generateId(), date: "2025-02-05", description: "Hotel Booking", amount: 320, category: "Travel", type: "expense" },
  { id: generateId(), date: "2025-02-01", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
  { id: generateId(), date: "2025-01-28", description: "Grocery Store", amount: 110, category: "Food & Dining", type: "expense" },
  { id: generateId(), date: "2025-01-25", description: "Phone Bill", amount: 80, category: "Bills & Utilities", type: "expense" },
  { id: generateId(), date: "2025-01-20", description: "Freelance Design", amount: 950, category: "Freelance", type: "income" },
  { id: generateId(), date: "2025-01-15", description: "Gym Equipment", amount: 130, category: "Healthcare", type: "expense" },
  { id: generateId(), date: "2025-01-10", description: "Stock Dividend", amount: 310, category: "Investment", type: "income" },
  { id: generateId(), date: "2025-01-05", description: "Electronics", amount: 450, category: "Shopping", type: "expense" },
  { id: generateId(), date: "2025-01-01", description: "Monthly Salary", amount: 5200, category: "Salary", type: "income" },
];

export const monthlyData = [
  { month: "Oct", income: 6100, expenses: 3200, balance: 2900 },
  { month: "Nov", income: 6800, expenses: 3500, balance: 3300 },
  { month: "Dec", income: 7200, expenses: 4100, balance: 3100 },
  { month: "Jan", income: 6460, expenses: 770, balance: 5690 },
  { month: "Feb", income: 6680, expenses: 957, balance: 5723 },
  { month: "Mar", income: 7640, expenses: 1345, balance: 6295 },
];
