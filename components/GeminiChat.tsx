
import React, { useState } from 'react';
import { getSmartProductAdvice } from '../geminiService';
import { MOCK_PRODUCTS } from '../constants';

const GeminiChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: '¡Hola! Soy Hachi, tu asistente inteligente. ¿Te ayudo a elegir algo hoy?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsLoading(true);

    const context = MOCK_PRODUCTS.map(p => `${p.name} ($${p.price})`).join(', ');
    const response = await getSmartProductAdvice(userMsg, context);
    
    setMessages(prev => [...prev, { role: 'bot', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-24 left-4 z-[40]">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-secondary text-primary w-12 h-12 rounded-full shadow-lg flex items-center justify-center border-2 border-primary animate-pulse"
        >
          <span className="material-symbols-outlined">auto_awesome</span>
        </button>
      ) : (
        <div className="w-80 bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-primary/20 flex flex-col overflow-hidden max-h-[400px]">
          <div className="bg-primary p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">auto_awesome</span>
              <span className="font-bold">Asistente Hachi</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="material-symbols-outlined">close</button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto space-y-3 hide-scrollbar min-h-[200px]">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-xs ${
                  m.role === 'user' 
                  ? 'bg-primary text-white rounded-tr-none' 
                  : 'bg-secondary/30 dark:bg-slate-700 text-slate-800 dark:text-white rounded-tl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && <div className="text-[10px] text-slate-400 italic px-2">Hachi está pensando...</div>}
          </div>

          <div className="p-3 border-t dark:border-slate-700 flex gap-2">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Pregunta algo..."
              className="flex-1 bg-slate-50 dark:bg-slate-900 border-none rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-primary"
            />
            <button 
              onClick={handleSend}
              className="bg-primary text-white p-2 rounded-xl"
            >
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GeminiChat;
