
import { GoogleGenAI, Type } from "@google/genai";

// Always use process.env.API_KEY directly for initialization as per guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Gets smart product advice based on user query and current available products.
 * Uses gemini-3-flash-preview for general text tasks.
 */
export const getSmartProductAdvice = async (query: string, availableProducts: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is looking for advice on buying imported tech. 
      Context: ${availableProducts}
      Question: ${query}`,
      config: {
        systemInstruction: "Eres un experto en tecnología y gadgets de la tienda Hachidori. Ayuda al usuario a elegir basándote en los productos disponibles. Responde de forma amable, premium y concisa en español.",
        temperature: 0.7,
      },
    });
    // Accessing the .text property directly from the response.
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Lo siento, mi conexión con el servidor de inteligencia artificial se ha visto interrumpida. ¿En qué más puedo ayudarte?";
  }
};

/**
 * Uses LLM reasoning to summarize user search intent for e-commerce search assistance.
 */
export const searchProductsSmart = async (query: string) => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: `The user wants to find: ${query}. Return only a short, clear phrase summarizing their search intent.`,
            config: { systemInstruction: "Search assistant for an e-commerce store." }
        });
        return response.text;
    } catch (e) {
        return query;
    }
}
