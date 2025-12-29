import React, { useState, useEffect } from 'react';
import { generateTransactions } from './utils/mockData';
import { Transaction } from './types';
import { generateInitialInsights } from './services/geminiService';
import BalanceCard from './components/BalanceCard';
import TransactionList from './components/TransactionList';
import ChatInterface from './components/ChatInterface';
import { SpendingTrend, CategoryBreakdown } from './components/Charts';

// Views
type ViewState = 'LANDING' | 'DASHBOARD';

export default function App() {
  const [view, setView] = useState<ViewState>('LANDING');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState<string>("");

  const handleStartDemo = async () => {
    setIsLoading(true);
    // Simulate processing delay for realism
    setTimeout(async () => {
        const data = generateTransactions(50);
        setTransactions(data);
        setView('DASHBOARD');
        
        // Trigger background AI analysis
        const insight = await generateInitialInsights(data);
        setAiInsight(insight);
        
        setIsLoading(false);
    }, 1200);
  };

  if (view === 'LANDING') {
    return (
      <div className="min-h-screen bg-fintech-bg text-white relative overflow-hidden">
        {/* Ambient Background */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-600/10 rounded-full blur-[120px]"></div>
        </div>

        <nav className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg"></div>
                <span className="text-xl font-bold tracking-tight">Nova FinSight</span>
            </div>
            <div className="hidden md:flex gap-6 text-sm text-slate-400">
                <a href="#" className="hover:text-white transition-colors">Features</a>
                <a href="#" className="hover:text-white transition-colors">Security</a>
                <a href="#" className="hover:text-white transition-colors">About</a>
            </div>
            <button className="text-sm font-medium text-white bg-white/10 px-4 py-2 rounded-full hover:bg-white/20 transition-all border border-white/5">
                Login
            </button>
        </nav>

        <main className="relative z-10 max-w-7xl mx-auto px-6 mt-20 flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium uppercase tracking-wider">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    AI-Powered Finance
                </div>
                <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
                    Stop Guessing <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
                        Start Knowing.
                    </span>
                </h1>
                <p className="text-lg text-slate-400 max-w-lg leading-relaxed">
                    The first financial copilot that explains your spending in plain English. No complex charts, just clear answers.
                </p>
                <div className="flex gap-4 pt-4">
                    <button 
                        onClick={handleStartDemo}
                        disabled={isLoading}
                        className="bg-fintech-accent hover:bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold transition-all shadow-lg shadow-blue-500/25 flex items-center gap-2"
                    >
                        {isLoading ? (
                            <>Processing...</>
                        ) : (
                            <>
                                Try Live Demo
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </>
                        )}
                    </button>
                    <button className="px-8 py-4 rounded-xl font-semibold text-slate-300 hover:text-white transition-colors border border-slate-700 hover:border-slate-500">
                        Watch Video
                    </button>
                </div>
                <div className="pt-8 flex gap-8">
                    <div>
                        <p className="text-2xl font-bold text-white">20k+</p>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Users</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-white">$14M</p>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Tracked</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-white">4.9/5</p>
                        <p className="text-xs text-slate-500 uppercase tracking-wider">Rating</p>
                    </div>
                </div>
            </div>
            <div className="flex-1 w-full max-w-md md:max-w-full">
                {/* Visual Placeholder for Landing */}
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur-3xl opacity-20"></div>
                    <div className="bg-fintech-card border border-slate-800 rounded-2xl p-6 shadow-2xl relative">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center">
                                🤖
                            </div>
                            <div>
                                <p className="text-sm text-slate-400">Nova says:</p>
                                <p className="text-sm font-medium text-emerald-400">"You saved $120 on Uber this month!"</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className="h-2 bg-slate-800 rounded-full w-full overflow-hidden">
                                <div className="h-full bg-blue-500 w-3/4"></div>
                            </div>
                            <div className="h-2 bg-slate-800 rounded-full w-full overflow-hidden">
                                <div className="h-full bg-emerald-500 w-1/2"></div>
                            </div>
                            <div className="h-2 bg-slate-800 rounded-full w-full overflow-hidden">
                                <div className="h-full bg-purple-500 w-2/3"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
      </div>
    );
  }

  // Calculate totals
  const totalBalance = transactions.reduce((acc, t) => acc + (t.type === 'credit' ? t.amount : -t.amount), 2450); // Starting balance stub
  const monthlySpend = transactions.filter(t => t.type === 'debit').reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="min-h-screen bg-fintech-bg text-fintech-text flex">
      {/* Sidebar - Desktop */}
      <aside className="w-64 bg-fintech-bg border-r border-slate-800 hidden lg:flex flex-col fixed h-full z-20">
        <div className="p-6">
            <div className="flex items-center gap-2 mb-8">
                <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-md"></div>
                <span className="font-bold tracking-tight text-lg">Nova</span>
            </div>
            <nav className="space-y-2">
                <a href="#" className="flex items-center gap-3 px-4 py-3 bg-blue-600/10 text-blue-400 rounded-xl border border-blue-500/20">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
                    Dashboard
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 rounded-xl transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                    Analytics
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 rounded-xl transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    Settings
                </a>
            </nav>
        </div>
        <div className="mt-auto p-6 border-t border-slate-800">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-700 rounded-full flex items-center justify-center font-bold text-slate-300">
                    AD
                </div>
                <div>
                    <p className="text-sm font-medium text-white">Alex Doe</p>
                    <p className="text-xs text-slate-500">Free Plan</p>
                </div>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-4 lg:p-8 overflow-y-auto h-screen">
        <header className="flex justify-between items-center mb-8">
            <div>
                <h1 className="text-2xl font-bold text-white">Financial Overview</h1>
                <p className="text-slate-400 text-sm">Welcome back, Alex. Here's your financial health.</p>
            </div>
            <button className="lg:hidden text-white">Menu</button>
        </header>

        {/* Top Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-1 h-48">
                {/* 3D Element */}
                <BalanceCard balance={totalBalance} />
            </div>
            <div className="bg-fintech-card border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                    <p className="text-slate-400 text-xs uppercase tracking-wider font-medium">Monthly Spend</p>
                    <h3 className="text-3xl font-bold text-white mt-1">${monthlySpend.toLocaleString()}</h3>
                </div>
                <div className="mt-4">
                     <p className="text-xs text-slate-500 mb-2">Trend (Last 7 Days)</p>
                     <SpendingTrend transactions={transactions} />
                </div>
            </div>
            <div className="bg-fintech-card border border-slate-800 rounded-2xl p-6 relative overflow-hidden">
                <p className="text-slate-400 text-xs uppercase tracking-wider font-medium relative z-10">AI Alert</p>
                {aiInsight ? (
                     <div className="mt-4 relative z-10">
                        <p className="text-lg font-medium text-white leading-relaxed">
                            "{aiInsight}"
                        </p>
                        <div className="mt-4 flex items-center gap-2 text-emerald-400 text-sm font-medium cursor-pointer hover:underline">
                            Ask Copilot to explain <span className="text-lg">→</span>
                        </div>
                     </div>
                ) : (
                    <div className="flex items-center justify-center h-full">
                         <span className="text-slate-500 text-sm animate-pulse">Analyzing spending habits...</span>
                    </div>
                )}
                 {/* Decorative BG */}
                <div className="absolute right-0 bottom-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"></div>
            </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Col: Transactions & Charts */}
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-fintech-card border border-slate-800 rounded-2xl p-6">
                    <h3 className="text-lg font-bold text-white mb-4">Spending by Category</h3>
                    <div className="h-64 flex items-center justify-center">
                        <CategoryBreakdown transactions={transactions} />
                    </div>
                </div>
                <TransactionList transactions={transactions} />
            </div>

            {/* Right Col: Copilot */}
            <div className="lg:col-span-1">
                <ChatInterface transactions={transactions} />
            </div>
        </div>
      </main>
    </div>
  );
}