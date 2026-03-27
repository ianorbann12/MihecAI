export const MODELS = {
  haiku: { id: "global.anthropic.claude-haiku-4-5-20251001-v1:0", label: "Claude Haiku 4.5" },
  grok: { id: "xai/grok-4-1-fast", label: "Grok 4.1 Fast" },
  "gpt-5": { id: "gpt-5.4", label: "GPT-5.4" },
  "gpt-5-mini": { id: "gpt-5-mini", label: "GPT-5 Mini" },
  llama: { id: "meta.llama3-70b-instruct-v1:0", label: "Llama 3 70B" },
  kimi: { id: "moonshotai.kimi-k2.5", label: "Kimi K2.5" },
} as const;

export type ModelName = keyof typeof MODELS;

export function getModel(): string {
  const activeModel = (process.env.ACTIVE_MODEL as ModelName) || "haiku";
  return MODELS[activeModel]?.id ?? MODELS.haiku.id;
}
export const LITELLM_BASE_URL = "https://llm.505labs.ai/v1";
export const MAX_TOKENS = 1024;
export const APP_NAME = "MihecAI";
export const TUTOR_NAME = "Mihec";
