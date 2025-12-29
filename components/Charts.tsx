import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Transaction } from '../types';
import { CATEGORY_COLORS } from '../constants';

interface ChartProps {
  transactions: Transaction[];
}

export const SpendingTrend: React.FC<ChartProps> = ({ transactions }) => {
  // Aggregate by date (last 7 data points)
  const data = React.useMemo(() => {
    const daily: Record<string, number> = {};
    const sorted = [...transactions].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    sorted.forEach(t => {
      if(t.type === 'debit') {
        daily[t.date] = (daily[t.date] || 0) + t.amount;
      }
    });

    return Object.entries(daily).map(([date, amount]) => ({
      date: new Date(date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      amount
    })).slice(-10); // Last 10 days active
  }, [transactions]);

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
          <XAxis 
            dataKey="date" 
            stroke="#64748B" 
            tick={{fontSize: 12}} 
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            hide 
          />
          <Tooltip 
            contentStyle={{ backgroundColor: '#151B2B', borderColor: '#334155', color: '#E2E8F0' }}
            itemStyle={{ color: '#E2E8F0' }}
            formatter={(value: number) => [`$${value.toFixed(2)}`, 'Spent']}
          />
          <Area 
            type="monotone" 
            dataKey="amount" 
            stroke="#3B82F6" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#colorAmount)" 
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const CategoryBreakdown: React.FC<ChartProps> = ({ transactions }) => {
  const data = React.useMemo(() => {
    const cats: Record<string, number> = {};
    transactions.forEach(t => {
      if(t.type === 'debit') {
        cats[t.category] = (cats[t.category] || 0) + t.amount;
      }
    });
    return Object.entries(cats).map(([name, value]) => ({ name, value }));
  }, [transactions]);

  return (
    <div className="h-64 w-full relative">
       <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name as keyof typeof CATEGORY_COLORS] || '#cbd5e1'} />
            ))}
          </Pie>
          <Tooltip 
             contentStyle={{ backgroundColor: '#151B2B', borderColor: '#334155', borderRadius: '8px' }}
             itemStyle={{ color: '#E2E8F0' }}
          />
        </PieChart>
      </ResponsiveContainer>
      {/* Center Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center">
            <span className="text-xs text-slate-500 block">Top Spend</span>
            <span className="text-sm font-bold text-slate-200">
                {data.sort((a,b) => b.value - a.value)[0]?.name}
            </span>
        </div>
      </div>
    </div>
  );
};