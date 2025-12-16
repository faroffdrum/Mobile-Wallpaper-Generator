import { GoogleGenAI } from "@google/genai";

// Ensure API Key is available
const apiKey = process.env.API_KEY;
if (!apiKey) {
  console.error("API_KEY is missing in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || '' });

export const generateWallpapers = async (prompt: string): Promise<string[]> => {
  try {
    // We use gemini-2.5-flash-image (Nano Banana) as it is more accessible and faster.
    // Since generateContent typically returns single outputs for images,
    // we run multiple requests in parallel to generate 4 variations.
    
    const generateOne = async (): Promise<string | null> => {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [{ text: `${prompt} . High quality, highly detailed, 8k resolution, cinematic lighting, mobile phone wallpaper aesthetic, vertical 9:16 aspect ratio` }]
          },
          config: {
            imageConfig: {
              aspectRatio: '9:16',
            },
          },
        });

        // Extract image from parts
        if (response.candidates?.[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData && part.inlineData.data) {
                    return `data:${part.inlineData.mimeType || 'image/jpeg'};base64,${part.inlineData.data}`;
                }
            }
        }
        return null;
      } catch (e: any) {
        console.warn("Single image generation failed:", e.message);
        return null;
      }
    };

    // Execute 4 parallel requests
    const promises = [generateOne(), generateOne(), generateOne(), generateOne()];
    const results = await Promise.all(promises);
    
    // Filter out failed generations
    const validImages = results.filter((img): img is string => img !== null);

    if (validImages.length === 0) {
      throw new Error("이미지를 생성할 수 없습니다. 잠시 후 다시 시도해주세요.");
    }

    return validImages;

  } catch (error: any) {
    console.error("Error generating wallpapers:", error);
    
    // Handle quota limits specifically
    if (error.status === 429 || error.message?.includes('429') || error.message?.includes('RESOURCE_EXHAUSTED')) {
        throw new Error("요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.");
    }
    
    throw error;
  }
};