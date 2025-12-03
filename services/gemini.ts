import { GoogleGenAI, Type } from "@google/genai";
import { SimulationState, AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = "gemini-2.5-flash";

export const analyzeArchitecture = async (state: SimulationState): Promise<AnalysisResult> => {
  const prompt = `
    Analyze the following Adobe Experience Manager (AEM) architecture configuration as a Senior AEM Architect:
    
    Deployment Flavor: ${state.flavor}
    Implementation Scenario: ${state.scenario}
    Modules: ${state.modules.join(', ')}
    Content Capabilities: ${state.capabilities.join(', ')}
    Infrastructure Features: ${state.features.join(', ')}
    
    Provide a JSON response with scores (0-100) and specific technical insights.
    Consider the complexity of things like MSM (Multi Site Manager), Headless (GraphQL), and SPA Editor if selected.
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            architectureScore: { type: Type.NUMBER, description: "Overall rating of the stack logic" },
            scalability: { type: Type.NUMBER, description: "Ability to handle high traffic" },
            complexity: { type: Type.NUMBER, description: "Maintenance and setup difficulty" },
            modernity: { type: Type.NUMBER, description: "Alignment with modern web trends" },
            summary: { type: Type.STRING, description: "One paragraph summary of this setup." },
            recommendations: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 bullet points on how to optimize or what to watch out for."
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as AnalysisResult;
    }
    throw new Error("No response text");
  } catch (error) {
    console.error("Analysis failed", error);
    return {
      architectureScore: 50,
      scalability: 50,
      complexity: 50,
      modernity: 50,
      summary: "AI Service Unavailable. Please check API Key.",
      recommendations: ["Ensure API Key is valid"]
    };
  }
};

export const chatWithArchitect = async (history: {role: string, parts: {text: string}[]}[], userMessage: string, state: SimulationState) => {
    // Provide context about the current state in the system instruction or via a context message
    const systemContext = `You are an expert Adobe AEM Architect. The user is currently simulating the following stack:
    Flavor: ${state.flavor}
    Scenario: ${state.scenario}
    Modules: ${state.modules.join(', ')}
    Capabilities: ${state.capabilities.join(', ')}
    Features: ${state.features.join(', ')}
    
    Answer their questions specifically regarding this configuration. Be technical but accessible.`;

    const chat = ai.chats.create({
        model: MODEL_NAME,
        config: {
            systemInstruction: systemContext,
        },
        history: history
    });

    const result = await chat.sendMessage({ message: userMessage });
    return result.text;
};