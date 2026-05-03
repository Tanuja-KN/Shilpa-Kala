/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function suggestProductCopy(base64Image: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            text: "You are a luxury handicraft curator. Analyze this artisan wood carving and provide a professional product title and a short 1-sentence poetic description that highlights the craftsmanship. Return purely in JSON format: { \"title\": \"...\", \"description\": \"...\" }",
          },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image.split(",")[1],
            },
          },
        ],
      },
    });

    const text = response.text || "{}";
    const cleanText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Gemini copy suggestion failed:", error);
    return { title: "Artisan Woodwork", description: "Handcrafted with precision and traditional skill." };
  }
}

export async function checkPhotoQuality(base64Image: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            text: "Analyze this product photo for lighting and composition. Is it professional enough for a global luxury catalog? Provide a quality score (0-100) and one tips for improvement if needed. Return JSON: { \"score\": 85, \"tip\": \"...\" }",
          },
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image.split(",")[1],
            },
          },
        ],
      },
    });

    const text = response.text || "{}";
    const cleanText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanText);
  } catch (error) {
    console.error("Gemini quality check failed:", error);
    return { score: 70, tip: "Try to take the photo in natural daylight." };
  }
}
