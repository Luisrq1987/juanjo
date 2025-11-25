import React, { useState } from 'react';
import { Question, QuestionType } from '../types';
import { CheckCircle, XCircle, RefreshCcw, HelpCircle } from 'lucide-react';

const questions: Question[] = [
  // Multiple Choice
  {
    id: 1,
    type: QuestionType.MULTIPLE_CHOICE,
    question: "¿Cuál es el principio fundamental de CLIL (AICLE)?",
    options: [
      "La traducción directa de textos literarios.",
      "El aprendizaje integrado de contenidos curriculares y lengua extranjera.",
      "La repetición memorística de vocabulario fuera de contexto.",
      "El uso exclusivo de la lengua materna en explicaciones complejas."
    ],
    correctAnswer: "El aprendizaje integrado de contenidos curriculares y lengua extranjera."
  },
  {
    id: 2,
    type: QuestionType.MULTIPLE_CHOICE,
    question: "En el Flipped Classroom (Aula Invertida), ¿qué sucede habitualmente en casa?",
    options: [
      "Se realizan los deberes y proyectos grupales.",
      "El alumnado accede a la instrucción directa (vídeos, lecturas) de forma autónoma.",
      "No se realiza ninguna actividad escolar.",
      "Se realizan exámenes escritos."
    ],
    correctAnswer: "El alumnado accede a la instrucción directa (vídeos, lecturas) de forma autónoma."
  },
  {
    id: 3,
    type: QuestionType.MULTIPLE_CHOICE,
    question: "¿Qué metodología se basa en coordinar el habla con la acción física?",
    options: ["TPR (Total Physical Response)", "Grammar-Translation", "Silent Way", "Suggestopedia"],
    correctAnswer: "TPR (Total Physical Response)"
  },
  // True / False
  {
    id: 4,
    type: QuestionType.TRUE_FALSE,
    question: "La Gamificación consiste únicamente en jugar a videojuegos en clase para entretener a los alumnos.",
    correctAnswer: false
  },
  {
    id: 5,
    type: QuestionType.TRUE_FALSE,
    question: "El Aprendizaje Basado en Proyectos (ABP) fomenta la autonomía y el trabajo colaborativo.",
    correctAnswer: true
  },
  // Matching (Relacionar)
  {
    id: 6,
    type: QuestionType.MATCHING,
    question: "Relaciona la metodología con su característica principal:",
    pairs: [
      { left: "Gamificación", right: "Uso de mecánicas de juego en contextos no lúdicos." },
      { left: "ABP", right: "Creación de un producto final para resolver un reto." }
    ]
  },
  {
    id: 7,
    type: QuestionType.MATCHING,
    question: "Relaciona el rol del docente con la metodología:",
    pairs: [
      { left: "Clase Magistral", right: "Transmisor principal de conocimiento." },
      { left: "Flipped Classroom", right: "Guía y facilitador durante el tiempo de aula." }
    ]
  },
  // Drag and Drop (Sorting)
  {
    id: 8,
    type: QuestionType.DRAG_DROP,
    question: "Clasifica las siguientes actividades según sean 'Receptivas' (Input) o 'Productivas' (Output):",
    categories: ["Receptivas", "Productivas"],
    items: [
      { id: "a1", content: "Leer un cómic", category: "Receptivas" },
      { id: "a2", content: "Escribir un email", category: "Productivas" },
      { id: "a3", content: "Escuchar un podcast", category: "Receptivas" },
      { id: "a4", content: "Realizar un role-play", category: "Productivas" }
    ]
  },
    {
    id: 9,
    type: QuestionType.DRAG_DROP,
    question: "Clasifica según si es una herramienta digital o una metodología:",
    categories: ["Herramienta", "Metodología"],
    items: [
      { id: "b1", content: "Kahoot", category: "Herramienta" },
      { id: "b2", content: "Aprendizaje Cooperativo", category: "Metodología" },
      { id: "b3", content: "Padlet", category: "Herramienta" },
      { id: "b4", content: "Task-Based Learning", category: "Metodología" }
    ]
  }
];

export const Quiz: React.FC = () => {
  const [currentAnswers, setCurrentAnswers] = useState<Record<number, any>>({});
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [showResults, setShowResults] = useState(false);

  // Handlers for inputs
  const handleMCQ = (qId: number, option: string) => {
    setCurrentAnswers(prev => ({ ...prev, [qId]: option }));
  };

  const handleTF = (qId: number, val: boolean) => {
    setCurrentAnswers(prev => ({ ...prev, [qId]: val }));
  };

  // Matching Logic (Simple selection flow)
  const [matchingSelections, setMatchingSelections] = useState<Record<number, {left: string | null, links: Record<string, string>}>>({});

  const handleMatchingClick = (qId: number, side: 'left' | 'right', value: string) => {
    const current = matchingSelections[qId] || { left: null, links: {} };
    
    if (side === 'left') {
      setMatchingSelections({ ...matchingSelections, [qId]: { ...current, left: value } });
    } else {
      if (current.left) {
        // Create link
        const newLinks = { ...current.links, [current.left]: value };
        setMatchingSelections({ ...matchingSelections, [qId]: { left: null, links: newLinks } });
        setCurrentAnswers(prev => ({ ...prev, [qId]: newLinks }));
      }
    }
  };

  const resetMatching = (qId: number) => {
    const newSel = { ...matchingSelections };
    delete newSel[qId];
    setMatchingSelections(newSel);
    const newAns = { ...currentAnswers };
    delete newAns[qId];
    setCurrentAnswers(newAns);
  }

  // Sorting Logic (Click to categorize)
  const handleSortClick = (qId: number, itemId: string, category: string) => {
    const current = currentAnswers[qId] || {};
    const updated = { ...current, [itemId]: category };
    setCurrentAnswers(prev => ({ ...prev, [qId]: updated }));
  };

  const checkAnswers = () => {
    const newResults: Record<number, boolean> = {};
    questions.forEach(q => {
      const userAns = currentAnswers[q.id];
      if (q.type === QuestionType.MULTIPLE_CHOICE || q.type === QuestionType.TRUE_FALSE) {
        newResults[q.id] = userAns === q.correctAnswer;
      } else if (q.type === QuestionType.MATCHING) {
        // Verify all pairs
        if (!userAns) { newResults[q.id] = false; return; }
        let allCorrect = true;
        q.pairs?.forEach(pair => {
          if (userAns[pair.left] !== pair.right) allCorrect = false;
        });
        if (Object.keys(userAns).length !== (q.pairs?.length || 0)) allCorrect = false;
        newResults[q.id] = allCorrect;
      } else if (q.type === QuestionType.DRAG_DROP) {
        if (!userAns) { newResults[q.id] = false; return; }
        let allCorrect = true;
        q.items?.forEach(item => {
          if (userAns[item.id] !== item.category) allCorrect = false;
        });
        // Check if all items are sorted
        if (Object.keys(userAns).length !== (q.items?.length || 0)) allCorrect = false;
        newResults[q.id] = allCorrect;
      }
    });
    setResults(newResults);
    setShowResults(true);
  };

  const resetQuiz = () => {
    setCurrentAnswers({});
    setMatchingSelections({});
    setResults({});
    setShowResults(false);
  };

  const score = Object.values(results).filter(Boolean).length;

  return (
    <div className="max-w-3xl mx-auto space-y-8 p-6 bg-white rounded-xl shadow-sm border border-slate-200">
      <div className="flex items-center justify-between border-b pb-4">
        <h2 className="text-2xl font-bold text-slate-800">Quiz de Autoevaluación</h2>
        {showResults && (
          <div className={`text-lg font-bold px-4 py-2 rounded-lg ${score >= 7 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
            Puntuación: {score} / {questions.length}
          </div>
        )}
      </div>

      <div className="space-y-8">
        {questions.map((q, idx) => (
          <div key={q.id} className="p-4 rounded-lg bg-slate-50 border border-slate-100">
            <div className="flex gap-3 mb-3">
              <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-indigo-600 text-white rounded-full font-bold text-sm">
                {idx + 1}
              </span>
              <div className="flex-grow">
                <p className="font-medium text-slate-900 text-lg">{q.question}</p>
              </div>
              {showResults && (
                <div className="flex-shrink-0">
                  {results[q.id] ? <CheckCircle className="text-green-500" /> : <XCircle className="text-red-500" />}
                </div>
              )}
            </div>

            {/* Render Question Types */}
            {q.type === QuestionType.MULTIPLE_CHOICE && (
              <div className="space-y-2 ml-11">
                {q.options?.map(opt => (
                  <label key={opt} className={`flex items-center p-3 rounded-lg border cursor-pointer transition-colors ${currentAnswers[q.id] === opt ? 'bg-indigo-50 border-indigo-300' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>
                    <input 
                      type="radio" 
                      name={`q-${q.id}`} 
                      className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                      onChange={() => handleMCQ(q.id, opt)}
                      checked={currentAnswers[q.id] === opt}
                      disabled={showResults}
                    />
                    <span className="ml-3 text-slate-700">{opt}</span>
                  </label>
                ))}
              </div>
            )}

            {q.type === QuestionType.TRUE_FALSE && (
              <div className="flex gap-4 ml-11">
                {[true, false].map(val => (
                  <button
                    key={String(val)}
                    onClick={() => handleTF(q.id, val)}
                    disabled={showResults}
                    className={`px-6 py-2 rounded-lg border font-medium transition-colors ${
                      currentAnswers[q.id] === val 
                        ? 'bg-indigo-600 text-white border-indigo-600' 
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {val ? "Verdadero" : "Falso"}
                  </button>
                ))}
              </div>
            )}

            {q.type === QuestionType.MATCHING && (
              <div className="ml-11">
                 <div className="text-sm text-slate-500 mb-2">Haz clic en un elemento de la izquierda y luego en su pareja de la derecha.</div>
                 <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-2">
                      {q.pairs?.map(p => {
                        const isSelected = matchingSelections[q.id]?.left === p.left;
                        const isLinked = matchingSelections[q.id]?.links[p.left];
                        return (
                          <button 
                            key={p.left}
                            disabled={showResults || !!isLinked}
                            onClick={() => handleMatchingClick(q.id, 'left', p.left)}
                            className={`w-full text-left p-3 rounded border text-sm ${
                              isLinked ? 'bg-green-50 border-green-200 text-green-800' :
                              isSelected ? 'bg-indigo-100 border-indigo-400' : 'bg-white border-slate-200'
                            }`}
                          >
                            {p.left} {isLinked && "✓"}
                          </button>
                        )
                      })}
                    </div>
                    <div className="space-y-2">
                      {q.pairs?.map(p => (
                         <button 
                         key={p.right}
                         disabled={showResults}
                         onClick={() => handleMatchingClick(q.id, 'right', p.right)}
                         className={`w-full text-left p-3 rounded border text-sm bg-white border-slate-200 hover:bg-slate-50`}
                       >
                         {p.right}
                       </button>
                      ))}
                    </div>
                 </div>
                 {!showResults && <button onClick={() => resetMatching(q.id)} className="text-xs text-red-500 mt-2 underline">Reiniciar uniones</button>}
              </div>
            )}

            {q.type === QuestionType.DRAG_DROP && (
               <div className="ml-11">
                 <div className="text-sm text-slate-500 mb-4">Haz clic en un ítem para moverlo a su categoría.</div>
                 <div className="flex gap-4 mb-6 flex-wrap">
                    {q.items?.map(item => {
                       const assigned = currentAnswers[q.id]?.[item.id];
                       if (assigned) return null; // Hide if sorted
                       return (
                         <div key={item.id} className="bg-white border border-slate-300 px-3 py-1 rounded shadow-sm text-sm font-medium">
                            {item.content}
                            <div className="flex gap-1 mt-1 justify-center">
                              {q.categories?.map(cat => (
                                <button key={cat} onClick={() => handleSortClick(q.id, item.id, cat)} className="text-[10px] bg-indigo-100 hover:bg-indigo-200 px-2 py-0.5 rounded text-indigo-700 disabled:opacity-50" disabled={showResults}>
                                  {cat}
                                </button>
                              ))}
                            </div>
                         </div>
                       )
                    })}
                    {q.items?.every(i => currentAnswers[q.id]?.[i.id]) && <div className="text-sm text-slate-400 italic">Todos los elementos clasificados.</div>}
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    {q.categories?.map(cat => (
                      <div key={cat} className="border-2 border-dashed border-slate-300 rounded-lg p-4 min-h-[100px] bg-slate-50/50">
                        <h4 className="font-bold text-slate-600 mb-2 text-center">{cat}</h4>
                        <div className="space-y-2">
                           {q.items?.filter(i => currentAnswers[q.id]?.[i.id] === cat).map(i => (
                             <div key={i.id} className="bg-white p-2 rounded shadow text-sm border-l-4 border-indigo-500 flex justify-between">
                               {i.content}
                               {!showResults && (
                                 <button onClick={() => {
                                   const curr = { ...currentAnswers[q.id] };
                                   delete curr[i.id];
                                   setCurrentAnswers(prev => ({...prev, [q.id]: curr}));
                                 }} className="text-xs text-red-400 hover:text-red-600 ml-2">x</button>
                               )}
                             </div>
                           ))}
                        </div>
                      </div>
                    ))}
                 </div>
               </div>
            )}
            
            {showResults && !results[q.id] && (
               <div className="ml-11 mt-4 p-3 bg-red-50 text-red-800 text-sm rounded border border-red-100 flex items-start gap-2">
                 <HelpCircle size={16} className="mt-0.5" />
                 <div>
                   <span className="font-bold">Respuesta correcta:</span> 
                   {q.type === QuestionType.MULTIPLE_CHOICE && ` ${q.correctAnswer}`}
                   {q.type === QuestionType.TRUE_FALSE && ` ${q.correctAnswer ? "Verdadero" : "Falso"}`}
                   {q.type === QuestionType.MATCHING && (
                     <ul className="list-disc ml-4 mt-1">
                       {q.pairs?.map(p => <li key={p.left}>{p.left} → {p.right}</li>)}
                     </ul>
                   )}
                   {q.type === QuestionType.DRAG_DROP && (
                      <ul className="list-disc ml-4 mt-1">
                      {q.items?.map(i => <li key={i.id}>{i.content} → {i.category}</li>)}
                    </ul>
                   )}
                 </div>
               </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-center pt-6 border-t">
        {!showResults ? (
          <button 
            onClick={checkAnswers}
            className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-lg hover:bg-indigo-700 transform transition hover:-translate-y-0.5"
          >
            Corregir Quiz
          </button>
        ) : (
          <button 
            onClick={resetQuiz}
            className="flex items-center gap-2 px-8 py-3 bg-slate-800 text-white font-bold rounded-lg shadow hover:bg-slate-900"
          >
            <RefreshCcw size={18} /> Intentar de nuevo
          </button>
        )}
      </div>
    </div>
  );
};