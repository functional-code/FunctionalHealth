import { GoogleGenAI } from "@google/genai";

export async function analyzeImage(file, apiKey) {
  if (!apiKey) {
    throw new Error("Gemini API Key is required. Please set it in Settings.");
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    // Convert file to base64
    const base64Data = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(',')[1];
        resolve(base64String);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

    const prompt = `
You are an AI dermatology and general medical screening assistant for an educational project. 
Analyze the provided image. Identify any potential visible conditions, abnormalities, or points of interest.
Provide your analysis in a clear and structured manner.

Do not provide a definitive medical diagnosis.
Output your assessment in strictly valid JSON format with exactly five keys:
1. "condition": A short string naming the primary suspected condition or finding.
2. "risk_level": Must be exactly one of "Low", "Medium", or "High".
3. "observations": A brief explanation of what you see.
4. "recommendations": An array of short string recommendations (e.g., ["Keep area clean", "Monitor for changes"]).
5. "disclaimer": A strong reminder to see a doctor and that this is not a medical diagnosis.
`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
            prompt,
            {
                inlineData: {
                    data: base64Data,
                    mimeType: file.type
                }
            }
        ],
        config: {
            responseMimeType: "application/json",
        }
    });

    const text = response.text;
    return JSON.parse(text);
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to analyze image: " + error.message);
  }
}
