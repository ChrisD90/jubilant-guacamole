import { connection } from "next/server";
import { createChallengeResponse } from "@/lib/altcha";

// Every request needs a fresh challenge, never a prerendered one.
export async function GET(request: Request) {
  await connection();
  return createChallengeResponse(request);
}
