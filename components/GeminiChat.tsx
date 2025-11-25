import React, { useState } from 'react';
import { askPedagogicalAssistant } from '../services/geminiService';
import { Bot, Send, Loader2 } from 'lucide-react';

export const GeminiChat: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResponse('');
    
    const answer = await askPedagogicalAssistant(query);
    
    setResponse(answer);
    setLoading(false);
  };

  return (
    <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 max-w-2xl mx-auto shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        <div className="bg-indigo-600 p-2 rounded-lg text-white">
          <Bot size={24} />
        </div>
        <div>
          <h3 className="font-bold text-indigo-900 text-lg">Consultor Pedagógico IA</h3>
          <p className="text-indigo-700 text-sm">Pregunta sobre metodologías, ejemplos de actividades o dudas teóricas.</p>
        </div>
      </div>

      <form onSubmit={handleAsk} className="relative mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ej: ¿Cómo evaluar una actividad de role-play en 4º de Primaria?"
          className="w-full p-4 pr-12 rounded-lg border border-indigo-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none shadow-sm"
        />
        <button 
          type="submit"
          disabled={loading || !query}
          className="absolute right-3 top-3 p-1.5 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 transition-colors"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
        </button>
      </form>

      {response && (
        <div className="bg-white p-5 rounded-lg border border-indigo-100 shadow-sm animate-fade-in">
          <h4 className="font-bold text-slate-700 mb-2 flex items-center gap-2">
            <Bot size={16} className="text-indigo-500" /> Respuesta:
          </h4>
          <div className="prose prose-sm text-slate-600 max-w-none whitespace-pre-wrap leading-relaxed">
            {response}
          </div>
        </div>
      )}
    </div>
  );
};