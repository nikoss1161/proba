import { GoogleGenAI, Modality, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateTryOnImage(
  shoeImageBase64: string,
  shoeImageMimeType: string,
  feetDescription: string,
  pantsDescription: string,
  poseDescription: string,
  hasTattoo: boolean,
  skinColorDescription: string,
  backgroundColor: string
): Promise<string> {
  const tattooPrompt = hasTattoo 
    ? "Ankle Tattoo: A small, commercially appropriate, and simple tattoo is visible on the model's ankle." 
    : "Ankle Tattoo: None.";

  const prompt = `
Task: Generate a photorealistic product image for an e-commerce website.
Action: Superimpose the provided shoe from the input image onto a model's foot. The result must look like a real, professional photograph.

**Photo Style:**
- Quality: Ultra-realistic, high-detail, professional studio quality.
- Focus: The shoe is the main subject. It must be in sharp focus.
- Framing: Extreme close-up on the shoe and foot, making the shoe the hero of the image.

**Scene & Model Details:**
- Model Foot Type: ${feetDescription}.
- Model Skin Tone: ${skinColorDescription}.
- Model Attire: The model is ${pantsDescription}.
- Pose: The foot and shoe should be in the following pose: ${poseDescription}.
- ${tattooPrompt}

**Background & Lighting:**
- Background: A clean, minimalist, solid ${backgroundColor} studio background.
- Lighting: Bright, professional, and even studio lighting that highlights the shoe's material and design without creating harsh shadows.

Strictly adhere to creating a commercially safe, SFW (safe for work) product advertisement photo. Do not generate any prohibited content.
  `.trim();


  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: shoeImageBase64,
              mimeType: shoeImageMimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });

    // 1. Check for blocked requests or empty candidates
    if (!response.candidates || response.candidates.length === 0) {
      if (response.promptFeedback?.blockReason) {
        throw new Error(`Request blocked due to ${response.promptFeedback.blockReason}. Please try a different image or prompt.`);
      }
      throw new Error("The model did not return any content. The request may have been blocked for an unspecified reason.");
    }
    
    const candidate = response.candidates[0];

    // 2. Look for an image in the response parts
    if (candidate.content?.parts) {
      for (const part of candidate.content.parts) {
        if (part.inlineData?.data) {
          const base64ImageBytes: string = part.inlineData.data;
          return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
        }
      }
    }

    // 3. If no image, check if there's a text response to use as an error message
    const textResponse = response.text.trim();
    if (textResponse) {
      throw new Error(`Model returned text instead of an image: "${textResponse}"`);
    }

    // 4. Fallback for other issues (e.g., unexpected finish reason)
    if (candidate.finishReason && candidate.finishReason !== 'STOP') {
        throw new Error(`Image generation failed with reason: ${candidate.finishReason}.`);
    }

    throw new Error("No image was generated. The model's response was empty.");

  } catch (error) {
    console.error("Error generating try-on image:", error);
    if (error instanceof Error) {
      // The error thrown inside the try block is already descriptive
      throw error;
    }
    throw new Error("An unexpected error occurred during image generation.");
  }
}