import { invokeLLM } from "./_core/llm";
import { storagePut } from "./storage";

export interface ColorAnalysisResult {
  seasonalType: string;
  undertone: string;
  skinToneDescription: string;
  eyeColorDescription: string;
  hairColorDescription: string;
  primaryColors: Array<{ name: string; hex: string }>;
  neutralColors: Array<{ name: string; hex: string }>;
  colorsToAvoid: Array<{ name: string; hex: string; reason: string }>;
  recommendations: {
    clothing: string[];
    makeup: string[];
    hair: string[];
    jewelry: string[];
  };
}

/**
 * Analyze a photo and generate a personalized color analysis using AI
 */
export async function analyzePhotoForColors(
  imageUrl: string
): Promise<ColorAnalysisResult> {
  const systemPrompt = `You are an expert personal color analyst. Analyze the provided photo and determine:
1. The person's seasonal color type (Spring, Summer, Autumn, or Winter - and whether they're Light, Soft, Clear, Deep, Warm, or Cool)
2. Their skin undertone (warm, cool, or neutral)
3. Their eye color and characteristics
4. Their hair color and characteristics
5. A personalized color palette with 8 primary colors and 4 neutral colors (provide hex codes)
6. Colors they should avoid
7. Specific recommendations for clothing, makeup, hair, and jewelry

Respond in JSON format with the following structure:
{
  "seasonalType": "e.g., Warm Autumn",
  "undertone": "warm/cool/neutral",
  "skinToneDescription": "detailed description",
  "eyeColorDescription": "detailed description",
  "hairColorDescription": "detailed description",
  "primaryColors": [
    { "name": "color name", "hex": "#XXXXXX" }
  ],
  "neutralColors": [
    { "name": "color name", "hex": "#XXXXXX" }
  ],
  "colorsToAvoid": [
    { "name": "color name", "hex": "#XXXXXX", "reason": "why this color doesn't work" }
  ],
  "recommendations": {
    "clothing": ["recommendation 1", "recommendation 2", ...],
    "makeup": ["recommendation 1", "recommendation 2", ...],
    "hair": ["recommendation 1", "recommendation 2", ...],
    "jewelry": ["recommendation 1", "recommendation 2", ...]
  }
}`;

  try {
    const response = await invokeLLM({
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Please analyze this photo and provide a detailed personal color analysis.",
            },
            {
              type: "image_url",
              image_url: {
                url: imageUrl,
                detail: "high",
              },
            },
          ],
        },
      ],
    });

    // Extract JSON from the response
    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new Error("No response from LLM");
    }

    // Parse JSON from the response
    const contentStr = typeof content === "string" ? content : JSON.stringify(content);
    const jsonMatch = contentStr.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Could not extract JSON from LLM response");
    }

    const analysis: ColorAnalysisResult = JSON.parse(jsonMatch[0]);
    return analysis;
  } catch (error) {
    console.error("Error analyzing photo:", error);
    throw new Error("Failed to analyze photo. Please try again.");
  }
}

/**
 * Store the analysis result in the database
 */
export async function storeAnalysisResult(
  userId: number,
  analysis: ColorAnalysisResult,
  photoUrl: string
): Promise<string> {
  // TODO: Store in database
  // For now, just return a mock ID
  return `analysis_${Date.now()}`;
}


/**
 * Process uploaded file and return a URL for the stored image
 */
export async function processUploadedFile(
  file: File,
  userId: number
): Promise<string> {
  const buffer = await file.arrayBuffer();
  const key = `color-analysis/${userId}/${Date.now()}_${file.name}`;
  const result = await storagePut(key, Buffer.from(buffer), file.type);
  return result.url;
}
