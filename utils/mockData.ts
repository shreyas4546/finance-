import { Transaction } from '../types';

const MERCHANTS = {
  Food: ['Uber Eats', 'Zomato', 'Starbucks', 'McDonalds', 'Local Cafe', 'Swiggy', 'Whole Foods'],
  Transport: ['Uber', 'Lyft', 'Shell Station', 'Metro Transit', 'Ola Cabs'],
  Shopping: ['Amazon', 'Nike', 'Apple Store', 'Zara', 'Flipkart'],
  Utilities: ['AT&T', 'Comcast', 'Electric Co', 'Water Dept', 'Jio Fiber'],
  Entertainment: ['Netflix', 'Spotify', 'Steam', 'Cinema City', 'PlayStation'],
  Income: ['Salary Deposit', 'Freelance Payment', 'Refund'],
  Transfer: ['Savings Transfer', 'Rent Payment']
};

export const generateTransactions = (count: number = 50): Transaction[] => {
  const transactions: Transaction[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const date = new Date(now);
    date.setDate(date.getDate() - Math.floor(Math.random() * 60)); // Past 60 days
    
    // Bias towards Food and Entertainment for target demographic (students/young pros)
    const categoryKeys = Object.keys(MERCHANTS).filter(k => k !== 'Income' && k !== 'Transfer');
    let category = categoryKeys[Math.floor(Math.random() * categoryKeys.length)] as Transaction['category'];
    
    // 40% chance of food
    if (Math.random() < 0.4) category = 'Food';

    const merchantList = MERCHANTS[category as keyof typeof MERCHANTS];
    const merchant = merchantList[Math.floor(Math.random() * merchantList.length)];
    
    let amount = 0;
    switch(category) {
      case 'Food': amount = Math.floor(Math.random() * 40) + 10; break;
      case 'Transport': amount = Math.floor(Math.random() * 30) + 5; break;
      case 'Shopping': amount = Math.floor(Math.random() * 150) + 20; break;
      case 'Utilities': amount = Math.floor(Math.random() * 100) + 50; break;
      case 'Entertainment': amount = Math.floor(Math.random() * 50) + 10; break;
    }

    transactions.push({
      id: `tx_${Math.random().toString(36).substr(2, 9)}`,
      date: date.toISOString().split('T')[0],
      merchant,
      amount,
      category,
      type: 'debit',
      currency: 'USD' // Using USD for global appeal, though context implies India adaptability
    });
  }

  // Add consistent Salary
  transactions.push({
    id: 'tx_sal_1',
    date: new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0],
    merchant: 'TechCorp Salary',
    amount: 3200,
    category: 'Income',
    type: 'credit',
    currency: 'USD'
  });

   // Add consistent Rent
   transactions.push({
    id: 'tx_rent_1',
    date: new Date(now.getFullYear(), now.getMonth(), 2).toISOString().split('T')[0],
    merchant: 'Property Mgmt',
    amount: 1100,
    category: 'Transfer',
    type: 'debit',
    currency: 'USD'
  });

  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};