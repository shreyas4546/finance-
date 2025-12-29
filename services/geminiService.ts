import { GoogleGenAI } from "@google/genai";
import { Transaction } from "../types";

// NOTE: In a real production app, never expose API keys on the client side.
// This is for a hackathon demo environment where backend complexity is minimized.
const apiKey = process.env.API_KEY || ''; 

let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const analyzeFinances = async (transactions: Transaction[], userQuery: string): Promise<string> => {
  if (!ai) {
    return "API Key not configured. Please set the API_KEY environment variable.";
  }

  // Summarize data to save tokens and avoid noise
  const recentTx = transactions.slice(0, 20); // Top 20 recent
  const summary = transactions.reduce((acc, curr) => {
    if (curr.type === 'debit') {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
    }
    return acc;
  }, {} as Record<string, number>);

  const prompt = `
    You are Nova, an empathetic and sharp personal finance copilot.
    Target Audience: Students and first-job professionals (non-finance background).
    
    Data Context:
    - Recent Transactions (Last 20): ${JSON.stringify(recentTx)}
    - Total Spend by Category (All time): ${JSON.stringify(summary)}
    
    User Query: "${userQuery}"
    
    Instructions:
    1. Answer specifically based on the data provided.
    2. Be concise (max 3 sentences).
    3. Use plain English. No jargon.
    4. If spending is high in 'Food' or 'Entertainment', gently warn them but don't judge.
    5. Formatting: Use Markdown for emphasis (bolding key numbers).
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "I couldn't analyze that right now.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to the financial brain right now. Try again in a moment.";
  }
};

export const generateInitialInsights = async (transactions: Transaction[]): Promise<string> => {
    if (!ai) return "Demo Mode: Add API Key for AI Insights.";

    const summary = transactions.reduce((acc, curr) => {
        if (curr.type === 'debit') {
          acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
        }
        return acc;
      }, {} as Record<string, number>);

    const prompt = `
      Analyze this spending summary: ${JSON.stringify(summary)}.
      Identify the single biggest "money leak" for a student/young professional.
      Write a 1-sentence "Finance Alert" that is catchy and helpful.
      Example: "You've spent $400 on coffee this month—that's a round-trip ticket to Miami!"
    `;

    try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: prompt,
        });
        return response.text || "Spending analysis ready.";
      } catch (error) {
        return "Spending habits analyzed. Ready for questions.";
      }
}