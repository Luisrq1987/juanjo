import React, { useState } from 'react';
import { 
  BookOpen, Target, PenTool, Layers, Link as LinkIcon, 
  ClipboardCheck, MessageSquare, BrainCircuit, Bot, Sparkles
} from 'lucide-react';
import { NavItem, SectionId } from './types';
import { Quiz } from './components/Quiz';
import { Rubric } from './components/Rubric';
import { GeminiChat } from './components/GeminiChat';

const NAV_ITEMS: NavItem[] = [
  { id: 'intro', label: 'Introducción', icon: <BookOpen size={18} /> },
  { id: 'objectives', label: 'Objetivos', icon: <Target size={18} /> },
  { id: 'task', label: 'Tarea', icon: <PenTool size={18} /> },
  { id: 'process', label: 'Proceso', icon: <Layers size={18} /> },
  { id: 'resources', label: 'Recursos', icon: <LinkIcon size={18} /> },
  { id: 'evaluation', label: 'Evaluación', icon: <ClipboardCheck size={18} /> },
  { id: 'quiz', label: 'Quiz', icon: <BrainCircuit size={18} /> },
  { id: 'conclusion', label: 'Conclusión', icon: <MessageSquare size={18} /> },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SectionId>('intro');

  const renderContent = () => {
    switch (activeTab) {
      case 'intro':
        return (
          <div className="space-y-8 animate-fade-in">
            <header className="relative bg-gradient-to-br from-indigo-700 to-violet-600 p-10 rounded-3xl text-white shadow-xl overflow-hidden">
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border border-white/30">
                  <Sparkles size={16} className="text-yellow-300" /> WebQuest Oposiciones
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">Innovación Metodológica en Lengua Extranjera</h1>
                <p className="text-indigo-100 text-lg md:text-xl max-w-2xl">
                  Una experiencia interactiva para transformar el aula de Primaria utilizando metodologías activas y tecnología.
                </p>
              </div>
              {/* Background patterns */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/30 rounded-full translate-y-1/3 -translate-x-1/4 blur-2xl"></div>
            </header>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-2xl font-bold text-slate-800 mb-4 flex items-center gap-3">
                  <span className="flex items-center justify-center w-10 h-10 rounded-lg bg-orange-100 text-orange-600">
                    ⚠️
                  </span> 
                  El Problema Contextualizado
                </h2>
                <div className="prose prose-slate text-slate-600 leading-relaxed">
                  <p className="text-lg">
                    Has sido asignado recientemente al <strong>CEIP "Futuro Bilingüe"</strong>. A pesar de su trayectoria, el centro ha notado un descenso alarmante en la motivación del alumnado hacia la lengua extranjera (Inglés) en el segundo ciclo de Primaria.
                  </p>
                  <p>
                    Las familias reportan que sus hijos "se aburren" y perciben las clases como "demasiado gramaticales". El equipo directivo te ha convocado para liderar un <strong>plan de renovación metodológica urgente</strong>.
                  </p>
                  <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-5 rounded-r-lg">
                    <h3 className="font-bold text-blue-900 mb-1">Tu Misión:</h3>
                    <p className="text-blue-800 text-sm md:text-base">
                      Investigar metodologías punteras (CLIL, Gamificación, etc.) y diseñar una unidad didáctica que transforme la apatía en entusiasmo, usando herramientas digitales.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-b from-slate-50 to-white p-6 rounded-2xl border border-slate-200 h-fit">
                <div className="flex items-center gap-3 mb-4 text-indigo-700">
                  <Bot size={24} />
                  <h3 className="font-bold text-lg">Asistente IA</h3>
                </div>
                <p className="text-slate-600 text-sm mb-6">
                  ¿Dudas sobre metodologías? Nuestro asistente experto está entrenado para ayudarte.
                </p>
                <button 
                  onClick={() => setActiveTab('ai-assistant')} 
                  className="w-full py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 font-medium flex items-center justify-center gap-2"
                >
                  <Bot size={18} /> Consultar Asistente
                </button>
              </div>
            </div>
          </div>
        );

      case 'objectives':
        return (
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-200 space-y-8 animate-fade-in">
            <div className="border-b border-slate-100 pb-6">
              <h2 className="text-3xl font-bold text-slate-800">Objetivos de Aprendizaje</h2>
              <p className="text-slate-500 mt-2">Metas claras y medibles para esta WebQuest</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { text: "Analizar críticamente las ventajas y desafíos de metodologías activas (CLIL, ABP, Gamificación).", color: "bg-blue-100 text-blue-700" },
                { text: "Diseñar una propuesta didáctica integrando herramientas digitales y enfoque comunicativo.", color: "bg-green-100 text-green-700" },
                { text: "Justificar la selección metodológica basándose en la normativa vigente y principios pedagógicos.", color: "bg-purple-100 text-purple-700" },
                { text: "Colaborar eficazmente asumiendo roles para la creación de un producto educativo profesional.", color: "bg-orange-100 text-orange-700" }
              ].map((obj, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-slate-50 transition border border-transparent hover:border-slate-100">
                  <span className={`flex-shrink-0 w-12 h-12 rounded-2xl ${obj.color} flex items-center justify-center font-bold text-xl`}>
                    {i + 1}
                  </span>
                  <p className="text-slate-700 text-lg font-medium pt-1">{obj.text}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'task':
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
              <h2 className="text-3xl font-bold text-slate-800 mb-6">El Producto Final</h2>
              <div className="bg-indigo-50 rounded-2xl p-6 mb-8 flex items-start gap-4">
                <div className="p-3 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-200">
                  <PenTool size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-indigo-900 mb-2">Portfolio Digital de Innovación</h3>
                  <p className="text-indigo-800 leading-relaxed">
                    Vuestro equipo debe crear un Portfolio (PDF interactivo, Genially o Site) presentando la transformación de una unidad didáctica tradicional. Debe incluir justificación teórica, actividades rediseñadas y herramientas TIC.
                  </p>
                </div>
              </div>
              
              <h3 className="font-bold text-xl text-slate-800 mb-6 px-2">Roles del Equipo Cooperativo</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { title: "Investigador/a", icon: <BrainCircuit />, desc: "Fundamenta teóricamente las elecciones y asegura la coherencia curricular.", color: "from-orange-400 to-pink-500" },
                  { title: "Diseñador/a", icon: <Layers />, desc: "Estructura la secuencia de actividades asegurando que sean lúdicas.", color: "from-purple-400 to-indigo-500" },
                  { title: "Especialista TIC", icon: <PenTool />, desc: "Integra herramientas (Web 2.0 / IA) y cuida el diseño visual.", color: "from-cyan-400 to-blue-500" }
                ].map((role, i) => (
                  <div key={i} className="group relative overflow-hidden rounded-2xl bg-white border border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                    <div className={`h-2 w-full bg-gradient-to-r ${role.color}`}></div>
                    <div className="p-6">
                      <div className="mb-4 text-slate-700 group-hover:scale-110 transition-transform origin-left">{role.icon}</div>
                      <h4 className="font-bold text-lg text-slate-900 mb-2">{role.title}</h4>
                      <p className="text-slate-600 text-sm leading-relaxed">{role.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'process':
        return (
          <div className="bg-white p-8 lg:p-12 rounded-3xl shadow-sm border border-slate-200 animate-fade-in">
            <h2 className="text-3xl font-bold text-slate-800 mb-10 text-center">Hoja de Ruta</h2>
            <div className="relative">
              {/* Vertical line connecting steps */}
              <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-indigo-100 -translate-x-1/2 hidden md:block"></div>
              
              <div className="space-y-12">
                {[
                  { title: "1. Investigación", desc: "Crear tabla comparativa: CLIL, Flipped, Gamificación, TPR.", action: "Entregable: Tabla PDF" },
                  { title: "2. Diseño", desc: "Elegir unidad tradicional y rediseñarla con 2 metodologías nuevas.", action: "Usa la IA para ideas" },
                  { title: "3. Integración TIC", desc: "Seleccionar 3 herramientas digitales (Kahoot, Padlet...) y justificar.", action: "Criterio: Viabilidad" },
                  { title: "4. Creación", desc: "Ensamblar el Portfolio Digital y revisar rúbrica.", action: "Producto Final" }
                ].map((step, i) => (
                  <div key={i} className={`flex flex-col md:flex-row gap-8 md:gap-0 items-center ${i % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="flex-1 w-full md:w-1/2 md:px-8">
                       <div className={`p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition bg-white ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                          <h3 className="font-bold text-xl text-indigo-700 mb-2">{step.title}</h3>
                          <p className="text-slate-600 mb-3">{step.desc}</p>
                          <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-full">{step.action}</span>
                       </div>
                    </div>
                    
                    {/* Circle marker */}
                    <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full bg-indigo-600 border-4 border-white shadow-lg flex items-center justify-center -translate-x-1/2 z-10 text-white font-bold text-sm">
                      {i + 1}
                    </div>

                    <div className="flex-1 w-full md:w-1/2 md:px-8 hidden md:block"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'resources':
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-slate-800">Caja de Herramientas</h2>
              <button onClick={() => setActiveTab('ai-assistant')} className="text-sm font-bold text-indigo-600 hover:underline flex items-center gap-1">
                ¿Buscas algo más? <Bot size={16}/>
              </button>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Metodología CLIL", desc: "Recursos oficiales British Council.", type: "Teoría", icon: "🇬🇧" },
                { title: "Gamificación", desc: "Mecánicas de juego en Edutopia.", type: "Innovación", icon: "🎮" },
                { title: "TPR", desc: "Vídeos demostrativos para Primaria.", type: "Práctica", icon: "🤸" },
                { title: "Flipped Classroom", desc: "Guía para invertir tu clase.", type: "Estrategia", icon: "🔄" },
                { title: "Web 2.0", desc: "Tutoriales Kahoot y Genially.", type: "TIC", icon: "💻" },
                { title: "Prompts IA", desc: "Generación de materiales con IA.", type: "IA", icon: "🤖" }
              ].map((res, i) => (
                <div key={i} className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-md transition cursor-pointer flex flex-col h-full">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-4xl">{res.icon}</span>
                    <span className="text-xs font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-md group-hover:bg-indigo-100 group-hover:text-indigo-600 transition">{res.type}</span>
                  </div>
                  <h3 className="font-bold text-slate-800 text-lg mb-2 group-hover:text-indigo-700 transition">{res.title}</h3>
                  <p className="text-slate-500 text-sm mb-4 flex-grow">{res.desc}</p>
                  <div className="pt-4 border-t border-slate-50">
                     <span className="text-indigo-500 text-sm font-bold flex items-center gap-2 group-hover:gap-3 transition-all">
                       Acceder <LinkIcon size={14}/>
                     </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'evaluation':
        return (
          <div className="space-y-6 animate-fade-in">
             <div className="bg-indigo-900 text-white p-8 rounded-3xl shadow-lg mb-8">
               <h2 className="text-3xl font-bold mb-2">Rúbrica de Evaluación</h2>
               <p className="text-indigo-200 text-lg">La brújula para asegurar la excelencia en vuestro Portfolio.</p>
             </div>
             <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
               <Rubric />
             </div>
          </div>
        );

      case 'quiz':
        return <div className="animate-fade-in"><Quiz /></div>;

      case 'conclusion':
        return (
          <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>
              
              <h2 className="text-3xl font-bold text-slate-800 mb-8">Reflexión Final</h2>
              
              <div className="text-left text-slate-600 space-y-6 text-lg leading-relaxed max-w-2xl mx-auto">
                <p>
                  Al finalizar esta WebQuest, habréis experimentado cómo la <strong>innovación metodológica</strong> no es solo una exigencia burocrática, sino una herramienta real para transformar vidas en el aula.
                </p>
                <p>
                  Habéis pasado de un problema de desmotivación a una solución creativa. Esta capacidad de análisis y propuesta es lo que define a un maestro excelente.
                </p>
              </div>

              <div className="mt-12 p-8 bg-slate-50 rounded-2xl border border-slate-200 inline-block text-left w-full max-w-2xl">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <MessageSquare size={20} className="text-indigo-600"/> 
                  Debate Final
                </h3>
                <p className="italic text-slate-700 font-medium text-lg">
                  "¿Cómo equilibramos el uso de pantallas y tecnología (IA, Apps) con la necesidad de interacción humana real en la enseñanza de lenguas?"
                </p>
              </div>
            </div>
          </div>
        );
        
      case 'ai-assistant':
        return (
          <div className="space-y-6 animate-fade-in max-w-3xl mx-auto">
             <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-slate-800 mb-2">Asistente Pedagógico IA</h2>
                <p className="text-slate-500">Desarrollado con Gemini 2.5 Flash</p>
             </div>
            <GeminiChat />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/50 font-sans text-slate-900 flex flex-col">
      {/* Top Navigation Bar - Sticky */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between py-3 gap-4">
            
            {/* Logo Area */}
            <div className="flex items-center gap-3 self-start md:self-auto">
              <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200">
                <BrainCircuit size={24} />
              </div>
              <div>
                <span className="font-extrabold text-xl text-slate-800 tracking-tight block leading-none">EduQuest</span>
                <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Oposiciones Maestros</span>
              </div>
            </div>

            {/* Scrollable Tabs */}
            <nav className="w-full md:w-auto overflow-x-auto pb-1 md:pb-0 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
              <div className="flex items-center gap-1 md:gap-2 min-w-max">
                {NAV_ITEMS.map(item => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`
                        flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-300
                        ${isActive 
                          ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200 scale-105' 
                          : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'}
                      `}
                    >
                      {item.icon}
                      {item.label}
                    </button>
                  );
                })}
                
                <div className="w-px h-6 bg-slate-200 mx-2 hidden md:block"></div>
                
                <button
                  onClick={() => setActiveTab('ai-assistant')}
                  className={`
                    flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-bold transition-all duration-300
                    ${activeTab === 'ai-assistant'
                      ? 'bg-teal-600 text-white shadow-md shadow-teal-200'
                      : 'text-teal-600 bg-teal-50 hover:bg-teal-100'}
                  `}
                >
                  <Bot size={18} />
                  IA
                </button>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} EduQuest - Herramienta de Preparación para Oposiciones</p>
        </div>
      </footer>
    </div>
  );
};

export default App;