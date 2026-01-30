import { NextRequest, NextResponse } from "next/server";
import { generateSocraticResponse } from "@/lib/socratic-engine";
import type { ChatRequest } from "@/types/chat";

export async function POST(request: NextRequest) {
  try {
    const body: ChatRequest = await request.json();

    if (!body.messages || !Array.isArray(body.messages)) {
      return NextResponse.json(
        { error: "Messages array is required" },
        { status: 400 },
      );
    }

    const reply = await generateSocraticResponse(body.messages);
    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to generate response" },
      { status: 500 },
    );
  }
}
