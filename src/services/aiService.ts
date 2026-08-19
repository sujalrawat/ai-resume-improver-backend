import type { AIProvider } from "../types/resume.js";
import { DemoProvider } from "./demoProvider.js";
import { GeminiProvider } from "./geminiProvider.js";

let provider: AIProvider | undefined;
export function getAIProvider(): AIProvider {
  if (provider) return provider;
  if (process.env.DEMO_MODE === "true") provider = new DemoProvider();
  else if ((process.env.AI_PROVIDER || "gemini").toLowerCase() === "gemini")
    provider = new GeminiProvider();
  else throw new Error(`Unsupported AI provider: ${process.env.AI_PROVIDER}`);
  return provider;
}
export function resetAIProvider() {
  provider = undefined;
}
