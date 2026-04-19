export const langInstructions: Record<string, string> = {
  fr: "Réponds en français professionnel",
  en: "Reply in professional English",
  es: "Responde en español profesional",
  ar: "أجب باللغة العربية الفصحى المهنية",
  zh: "请用专业中文回答",
  pt: "Responda em português profissional",
  ru: "Ответь на профессиональном русском языке",
  de: "Antworte auf professionellem Deutsch",
  ja: "プロフェッショナルな日本語で回答してください",
  hi: "पेशेवर हिंदी में उत्तर दें",
};

export function getLangInstruction(locale: string): string {
  return langInstructions[locale] ?? langInstructions.fr;
}
