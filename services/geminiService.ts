import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getTravelInspiration(prompt: string): Promise<string> {
    try {
        const fullPrompt = `You are a travel expert. A user is looking for travel inspiration based on the following idea: "${prompt}". 
        
        Provide a short, exciting, and inspiring travel suggestion (around 3-4 sentences). 
        Focus on painting a vivid picture of the experience. Do not use markdown or formatting.`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: fullPrompt,
        });
        
        return response.text;
    } catch (error) {
        console.error("Error generating travel inspiration:", error);
        return "Sorry, I couldn't come up with an idea right now. Please try again later.";
    }
}
