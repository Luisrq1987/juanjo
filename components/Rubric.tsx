import React from 'react';
import { RubricCriteria } from '../types';

const rubricData: RubricCriteria[] = [
  {
    criteria: "Contextualización del Problema",
    excellent: "Analiza el contexto escolar con profundidad, identificando barreras de aprendizaje específicas y proponiendo soluciones metodológicas totalmente ajustadas a la realidad descrita.",
    good: "Describe el contexto adecuadamente y propone soluciones pertinentes, aunque con menor nivel de detalle en la personalización para el alumnado específico.",
    sufficient: "Menciona el contexto pero la propuesta metodológica es genérica y poco adaptada a las necesidades concretas del problema planteado.",
    insufficient: "Ignora el contexto o la propuesta no tiene relación con el problema de motivación descrito."
  },
  {
    criteria: "Análisis Metodológico",
    excellent: "Justifica brillantemente la elección de metodologías (CLIL, Gamificación, etc.) con base teórica sólida y evidencia científica actual.",
    good: "Justifica correctamente las metodologías elegidas con referencias teóricas adecuadas.",
    sufficient: "Menciona metodologías actuales pero la justificación es superficial o basada en opiniones personales.",
    insufficient: "Confunde conceptos metodológicos o utiliza enfoques obsoletos sin justificación."
  },
  {
    criteria: "Colaboración y Roles",
    excellent: "Todos los roles (Investigador, Diseñador, Curador) están perfectamente integrados y la sinergia del equipo es evidente en la coherencia del producto final.",
    good: "Los roles están definidos y el trabajo muestra coordinación, aunque algunas secciones parecen trabajadas individualmente.",
    sufficient: "Hubo reparto de tareas pero poca integración final; el producto parece un 'collage' de partes separadas.",
    insufficient: "No hay evidencia de trabajo colaborativo o no se asumieron los roles asignados."
  },
  {
    criteria: "Diseño Visual y Digital",
    excellent: "El producto digital es visualmente impactante, accesible, intuitivo y maximiza la experiencia de usuario con recursos multimedia de alta calidad.",
    good: "El diseño es limpio, ordenado y funcional. Los recursos multimedia son adecuados.",
    sufficient: "El diseño es básico, con algunos problemas de legibilidad o navegación. Uso limitado de recursos digitales.",
    insufficient: "Presentación descuidada, desorganizada o con errores técnicos graves que impiden la comprensión."
  },
  {
    criteria: "Propuesta de Innovación",
    excellent: "La propuesta final es original, viable y altamente creativa, integrando IA o Web 2.0 de forma que transforma el aprendizaje.",
    good: "Propuesta sólida y viable que integra TIC correctamente.",
    sufficient: "Propuesta estándar que cumple los mínimos pero carece de originalidad o uso efectivo de TIC.",
    insufficient: "Propuesta irrealizable, copiada o sin valor innovador."
  }
];

export const Rubric: React.FC = () => {
  return (
    <div className="overflow-x-auto shadow-md rounded-lg border border-slate-200">
      <table className="w-full text-sm text-left text-slate-600">
        <thead className="text-xs text-slate-700 uppercase bg-slate-100 border-b border-slate-200">
          <tr>
            <th className="px-6 py-4 font-bold text-indigo-900 w-1/5">Criterio</th>
            <th className="px-6 py-4 font-bold text-green-700 w-1/5">Excelente (4 pts)</th>
            <th className="px-6 py-4 font-bold text-blue-700 w-1/5">Bueno (3 pts)</th>
            <th className="px-6 py-4 font-bold text-yellow-700 w-1/5">Suficiente (2 pts)</th>
            <th className="px-6 py-4 font-bold text-red-700 w-1/5">Insuficiente (1 pt)</th>
          </tr>
        </thead>
        <tbody>
          {rubricData.map((row, index) => (
            <tr key={index} className={`bg-white border-b hover:bg-slate-50 ${index === rubricData.length - 1 ? '' : 'border-slate-200'}`}>
              <td className="px-6 py-4 font-bold text-slate-900">{row.criteria}</td>
              <td className="px-6 py-4 align-top">{row.excellent}</td>
              <td className="px-6 py-4 align-top">{row.good}</td>
              <td className="px-6 py-4 align-top">{row.sufficient}</td>
              <td className="px-6 py-4 align-top">{row.insufficient}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};