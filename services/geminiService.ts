import { GoogleGenAI, Type, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface ImagePayload {
    base64Data: string;
    mimeType: string;
}

export interface CategorizedImages {
    logos: ImagePayload[];
    colors: ImagePayload[];
    styles: ImagePayload[];
}

const moodboardSchema = {
    type: Type.OBJECT,
    properties: {
        strategy: {
            type: Type.OBJECT,
            properties: {
                creativeStrategy: { type: Type.STRING, description: 'A brief, actionable creative strategy for the social media visuals.' },
                colorPalette: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: 'A list of 4-6 hex color codes for the brand palette based on the reference images.'
                },
                toneOfVoice: { type: Type.STRING, description: 'Describe the brand\'s tone of voice in 2-3 words (e.g., "Playful & Energetic").' },
                typography: { type: Type.STRING, description: 'A brief description of the recommended typography style (e.g., "Modern Sans-serif", "Elegant Script").' }
            },
            required: ['creativeStrategy', 'colorPalette', 'toneOfVoice', 'typography']
        },
    },
    required: ['strategy']
};

export interface MoodboardData {
    strategy: {
        creativeStrategy: string;
        colorPalette: string[];
        toneOfVoice: string;
        typography: string;
    };
}

// Step 1: Generate the creative strategy as structured text
export async function generateMoodboardStrategy(
  images: CategorizedImages,
  industry: string,
  targetAudience: string,
  brandInfo: string
): Promise<MoodboardData> {
  try {
    const allImages = [...images.logos, ...images.colors, ...images.styles];
    const imageParts = allImages.map(img => ({
        inlineData: { data: img.base64Data, mimeType: img.mimeType }
    }));
    
    const promptObject = {
        task: "Analyze the provided brand information and visual assets to generate a concise, actionable creative strategy for social media.",
        brandDetails: {
            industry: industry,
            targetAudience: targetAudience,
            additionalInfo: brandInfo || 'None provided.'
        },
        assetSummary: {
            logos: `${images.logos.length} logo(s) provided.`,
            colors: `${images.colors.length} color reference(s) provided.`,
            styles: `${images.styles.length} style reference(s) provided.`
        },
        instructions: "Your output MUST be a valid JSON object that strictly follows the provided schema. Do not add any text or markdown formatting outside of the JSON object. The response should contain a single 'strategy' object with the following fields: 'creativeStrategy', 'colorPalette', 'toneOfVoice', and 'typography'."
    };

    const textPart = { text: JSON.stringify(promptObject) };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: { parts: [...imageParts, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: moodboardSchema,
      },
    });

    const jsonText = response.text.trim();
    return JSON.parse(jsonText);

  } catch (error) {
    console.error("Error calling Gemini API for strategy:", error);
    if (error instanceof SyntaxError) {
         throw new Error("The model returned an invalid strategy format. Please try again.");
    }
    throw new Error("Failed to generate moodboard strategy from Gemini API.");
  }
}

// Step 2: Generate the moodboard image using the strategy
export async function generateMoodboardImage(
    images: CategorizedImages,
    strategy: MoodboardData,
    industry: string,
    targetAudience: string
): Promise<string> {
    try {
        const allImages = [...images.logos, ...images.colors, ...images.styles];
        const imageParts = allImages.map(img => ({
            inlineData: { data: img.base64Data, mimeType: img.mimeType }
        }));

        const assetInstructions: { [key: string]: string } = {};
        if (images.logos.length > 0) {
            assetInstructions.logos = `Use the ${images.logos.length} provided logo image(s) as inspiration for branding elements.`;
        }
        if (images.colors.length > 0) {
            assetInstructions.colors = `Heavily influence the overall color scheme using the ${images.colors.length} provided color reference image(s), in addition to the specified hex codes.`;
        }
        if (images.styles.length > 0) {
            assetInstructions.styles = `The ${images.styles.length} provided style reference image(s) are the most important guide for the overall aesthetic. Match their photography style, texture, composition, and mood.`;
        }

        const promptObject = {
            task: "Generate a visually stunning and cohesive social media moodboard image containing finished design examples.",
            context: {
                brandIndustry: industry,
                targetAudience: targetAudience,
                brandToneOfVoice: strategy.strategy.toneOfVoice,
                creativeStrategy: strategy.strategy.creativeStrategy,
                brandTypography: strategy.strategy.typography
            },
            visualStyle: {
                colorPalette: strategy.strategy.colorPalette.join(', '),
                aesthetic: "The overall aesthetic should be based on the creative strategy and heavily influenced by the provided style reference images."
            },
            assetInstructions,
            moodboardComposition: {
                layout: "A professional, clean layout resembling a designer's presentation board.",
                content: {
                    postDesigns: "Include at least 3 distinct design concepts for square social media posts. These should look like finished designs, not abstract mockups.",
                    storyDesigns: "Include at least 2 distinct design concepts for vertical (9:16) social media stories.",
                    reelCovers: "Include at least 1 design concept for a vertical (9:16) social media reel cover."
                },
                rules: {
                    text: "Incorporate plausible placeholder text such as 'Headline Here' or short lorem ipsum. The text should fit naturally within the design, using the suggested typography style.",
                    logos: "Integrate a stylized, abstract version or motif inspired by the provided logos into the designs. Avoid direct, exact copies.",
                    output: "The final output must be a single, high-quality image that is purely visual and aspirational."
                }
            }
        };

        const prompt = JSON.stringify(promptObject);
        const textPart = { text: prompt };

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts: [...imageParts, textPart] },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
              const base64ImageBytes = part.inlineData.data;
              const mimeType = part.inlineData.mimeType;
              return `data:${mimeType};base64,${base64ImageBytes}`;
            }
        }

        throw new Error("No image was generated by the model. Please try again.");

    } catch (error) {
        console.error("Error calling Gemini API for image generation:", error);
        throw new Error("Failed to generate moodboard image from Gemini API.");
    }
}