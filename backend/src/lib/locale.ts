import type { Request } from "express";

export function getLocale(req: Request): "en" | "fa" {
  const value = (req.cookies as Record<string, string | undefined> | undefined)?.locale;
  return value === "fa" ? "fa" : "en";
}

interface LocalizableLesson {
  title: string;
  description?: string;
  titleFa?: string;
  descriptionFa?: string;
}

export function localizeLesson<T extends LocalizableLesson>(doc: T, locale: "en" | "fa"): T {
  if (locale !== "fa") return doc;
  return {
    ...doc,
    title: doc.titleFa || doc.title,
    description: doc.descriptionFa || doc.description,
  };
}

interface LocalizableExercise {
  prompt: string;
  explanation: string;
  hints: string[];
  content: Record<string, unknown>;
  promptFa?: string;
  explanationFa?: string;
  hintsFa?: string[];
  contentFa?: Record<string, unknown>;
}

export function localizeExercise<T extends LocalizableExercise>(doc: T, locale: "en" | "fa"): T {
  if (locale !== "fa") return doc;
  return {
    ...doc,
    prompt: doc.promptFa || doc.prompt,
    explanation: doc.explanationFa || doc.explanation,
    hints: doc.hintsFa?.length ? doc.hintsFa : doc.hints,
    content: doc.contentFa ? { ...doc.content, ...doc.contentFa } : doc.content,
  };
}
