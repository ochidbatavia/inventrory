
import { GoogleGenAI } from "@google/genai";
import { ElectricalComponent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getLogisticsAdvice = async (inventory: ElectricalComponent[], query: string) => {
  try {
    const context = `You are the AI Logistics Assistant for DJAJA LISTRIK. 
    Current Inventory Data: ${JSON.stringify(inventory)}
    
    Guidelines:
    - Respond in Indonesian or English as requested.
    - Provide advice on restock levels, inventory optimization, and component compatibility.
    - Be precise and professional.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: context,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "Maaf, sistem AI sedang mengalami gangguan. Silakan coba sesaat lagi.";
  }
};
