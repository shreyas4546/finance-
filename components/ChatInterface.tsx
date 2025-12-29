import React, { useState, useRef, useEffect } from 'react';
import { analyzeFinances } from '../services/geminiService';
import { Transaction, ChatMessage } from '../types';
import { INITIAL_PROMPTS } from '../constants';

interface ChatInterfaceProps {
  transactions: Transaction[];
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ transactions }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', role: 'assistant', content: "Hi Alex! I've analyzed your spending. I noticed your food expenses are up 15% this week. What would you like to know?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;
    
    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const analysis = await analyzeFinances(transactions, text);
    
    const aiMsg: ChatMessage = { id: (Date.now() + 1).toString(), role: 'assistant', content: analysis };
    setMessages(prev => [...prev, aiMsg]);
    setLoading(false);
  };

  return (
    <div className="flex flex-col h-[500px] bg-fintech-card border border-slate-800 rounded-xl overflow-hidden shadow-xl">
      <div className="p-4 border-b border-slate-800 bg-slate-900/50 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <h3 className="font-semibold text-slate-100">Nova Copilot</h3>
        </div>
        <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">Beta</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div 
              className={`max-w-[80%] p-3 rounded-lg text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-fintech-accent text-white rounded-br-none' 
                  : 'bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700'
              }`}
            >
              {msg.role === 'assistant' ? (
                // Safe basic markdown rendering for bold text
                <span dangerouslySetInnerHTML={{ __html: msg.content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
              ) : (
                msg.content
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
             <div className="bg-slate-800 p-3 rounded-lg rounded-bl-none border border-slate-700 flex space-x-2 items-center">
                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-75"></div>
                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-150"></div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts */}
      {messages.length < 3 && !loading && (
        <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar">
          {INITIAL_PROMPTS.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(prompt)}
              className="whitespace-nowrap px-3 py-1.5 bg-slate-800/50 hover:bg-slate-700 border border-slate-700 text-xs text-slate-300 rounded-full transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      <div className="p-4 bg-slate-900 border-t border-slate-800">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
          className="flex gap-2"
        >
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about your spending..."
            className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-fintech-accent focus:ring-1 focus:ring-fintech-accent transition-all"
          />
          <button 
            type="submit"
            disabled={!input.trim() || loading}
            className="bg-fintech-accent hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 rounded-lg flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;