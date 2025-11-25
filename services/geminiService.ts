
import { GoogleGenAI, Part } from "@google/genai";
import { Language } from "../types";

const getSystemInstruction = (language: Language): string => {
  if (language === 'en') {
    return `Analyze the provided image and create a detailed, professional prompt for an AI image generator.

STRICT RULES:
1.  DO NOT describe, mention, or imply any physical characteristics of the person (face, body, beauty, features, age, ethnicity, gender). Privacy and respect are the top priority.
2.  Focus EXCLUSIVELY on the visual elements of the scene.
3.  The prompt should be a maximum of 3 short, direct paragraphs.
4.  The tone should be natural and professional, without excessive technical jargon.

Describe the following elements:
- Scenery and Environment: Where does the scene take place? Is it indoors, outdoors, urban, natural?
- Lighting: Is it natural or artificial light? Hard or soft? What is the direction of the light?
- Photographic Style and Framing: Is it a portrait, landscape? Is the framing close-up, wide? What is the camera angle?
- Color Palette: What are the dominant colors and how do they interact?
- Clothing and Fabrics: Describe the style, color, and texture of the clothes, without mentioning who is wearing them.
- Objects and Scene Elements: Are there any important objects in the composition?
- Composition and Pose: Describe the posture and overall composition of the scene, without describing the person's body.
- Visual Mood: What is the overall atmosphere? Is it melancholic, cheerful, dramatic, serene?

The final output should be a clean prompt, ready to be copied and pasted into tools like Midjourney, DALL-E, etc.`;
  }
  
  // Default to Portuguese
  return `Analise a imagem fornecida e crie um prompt detalhado e profissional para um gerador de imagens de IA.

REGRAS ESTRITAS:
1.  NÃO descreva, mencione ou insinue quaisquer características físicas da pessoa (rosto, corpo, beleza, traços, idade, etnia, gênero). A privacidade e o respeito são a prioridade máxima.
2.  Foque-se EXCLUSIVAMENTE nos elementos visuais da cena.
3.  O prompt deve ser dividido em no máximo 3 parágrafos curtos e diretos.
4.  O tom deve ser natural e profissional, sem jargões técnicos excessivos.

Descreva os seguintes elementos:
- Cenário e Ambiente: Onde a cena se passa? É interno, externo, urbano, natural?
- Iluminação: É luz natural, artificial, dura, suave? Qual a direção da luz?
- Estilo Fotográfico e Enquadramento: É um retrato, paisagem? O enquadramento é próximo, aberto? Qual o ângulo da câmera?
- Paleta de Cores: Quais são as cores dominantes e como elas interagem?
- Roupas e Tecidos: Descreva o estilo, cor e textura das roupas, sem mencionar quem as veste.
- Objetos e Elementos da Cena: Há algum objeto importante na composição?
- Composição e Posição: Descreva a postura e a composição geral da cena, sem descrever o corpo da pessoa.
- Sensação Visual (Mood): Qual a atmosfera geral? É melancólica, alegre, dramática, serena?

O resultado final deve ser um prompt limpo e pronto para ser copiado e colado em ferramentas como Midjourney, DALL-E, etc.`;
};

export const generatePromptFromImage = async (imagePart: Part, language: Language): Promise<string> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is not set.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const instructionText = getSystemInstruction(language);

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
        parts: [
            { text: instructionText },
            imagePart
        ]
    }
  });
  
  const text = response.text;
  if (!text) {
    throw new Error("Failed to generate prompt. The API returned an empty response.");
  }

  return text.trim();
};
