import { getModel } from "@/lib/config";

export async function GET() {
  const key = process.env.LITELLM_API_KEY ?? "NOT SET";
  const masked = key === "NOT SET" ? key : key.slice(0, 6) + "..." + key.slice(-4);
  const model = getModel();
  return Response.json({ apiKeyMasked: masked, model });
}
