import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const askPedagogicalAssistant = async (query: string): Promise<string> => {
  if (!apiKey) {
    return "Error: API Key no configurada. Por favor verifica tu entorno.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Eres un experto consultor pedagógico especializado en enseñanza de lenguas extranjeras y preparación de oposiciones para maestros. 
      Responde a la siguiente consulta de un profesor de manera breve, práctica y fundamentada en metodologías actuales (CLIL, TPR, etc.):
      
      Consulta: "${query}"`,
    });

    return response.text || "Lo siento, no pude generar una respuesta en este momento.";
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Hubo un error al conectar con el asistente pedagógico.";
  }
};