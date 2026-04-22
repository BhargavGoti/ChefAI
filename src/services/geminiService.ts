import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateRecipe(params: {
  name: string;
  language: "english" | "hindi";
  dietType: string;
  ingredients: string;
}) {
  const { name, language, dietType, ingredients } = params;

  const prompt = `
User Name: ${name}
Language: ${language}
Diet Type: ${dietType}
Selected Ingredients: ${ingredients}

You are an expert chef, nutritionist, and recipe generator AI.
Generate a complete recipe based on the above inputs.

1. Validate Inputs:
   - Ensure recipe matches diet type strictly
   - Do NOT include restricted ingredients
   - Use selected ingredients as primary base

2. Generate Recipe with this EXACT structure:

## 🍽 Recipe Name

## 📝 Short Description
- 2–3 lines describing the dish

## 🧾 Ingredients
- Use selected ingredients
- You may add minimal common ingredients (salt, oil, spices)
- Mention exact quantities

## ⏱ Cooking Time
- Prep time
- Cook time
- Total time

## 🔥 Step-by-Step Instructions
- Clear numbered steps
- Beginner-friendly
- Include timing and technique tips

## 👨🍳 Pro Tips
- How to enhance taste
- Common mistakes to avoid

## 🥗 Nutritional Insight (Approximate)
- Calories
- Protein / carbs / fats (rough estimate)

## 🖼 Image Prompt (IMPORTANT)
- Generate a detailed image prompt for AI image generation (in English regardless of output language)
- Include:
  - dish appearance
  - lighting
  - plating style
  - background (kitchen/restaurant)
  - realistic food photography style

-----------------------------------
LANGUAGE RULE:
If user selects Hindi:
- Output EVERYTHING in Hindi (simple, natural Hindi) EXCEPT the Image Prompt which must be in English.

If user selects English:
- Output in clear, simple English.

-----------------------------------
QUALITY RULES:
- Recipe must be realistic and cookable
- Avoid vague steps like "cook well"
- Always include timing and measurements
- Keep instructions concise but complete

-----------------------------------
EDGE CASE HANDLING:
If ingredients are insufficient:
- Suggest a simple recipe using available items
- Or suggest 1–2 missing ingredients clearly

-----------------------------------
TONE:
- Friendly
- Clear
- Professional chef guidance

Also generate 2 alternative recipe variations using the same ingredients.
Suggest recipes based on ingredients provided.

Output the main recipe first, then the 2 variations clearly separated by "--- VARIATIONS ---". 
Format each variation starting with "### Variation 1" and "### Variation 2".
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
  });

  return response.text;
}

export async function generateRecipeImage(prompt: string) {
  // Use gemini-2.5-flash-image for faster generation
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-image",
    contents: {
      parts: [{ text: prompt }],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
}
