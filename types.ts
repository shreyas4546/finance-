export interface Transaction {
  id: string;
  date: string;
  merchant: string;
  amount: number;
  category: 'Food' | 'Transport' | 'Shopping' | 'Utilities' | 'Entertainment' | 'Income' | 'Transfer';
  type: 'credit' | 'debit';
  currency: string;
}

export interface FinancialSummary {
  totalBalance: number;
  monthlySpend: number;
  topCategory: string;
  savingsRate: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isTyping?: boolean;
}

export interface Insight {
  title: string;
  description: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  relatedData?: string;
}