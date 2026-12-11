import type { Quiz, Step } from "@/types";

export const quiz = (question: string, options: string[], answer: number, why: string): Quiz => ({ question, options, answer, why });
export const step = (title: string, text: string, check?: Quiz): Step => ({ title, text, quiz: check });
