import { NextRequest, NextResponse } from "next/server";
import Replicate from "replicate";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const apiKey = request.headers.get("X-Replicate-Key");
    if (!apiKey) {
      return NextResponse.json(
        { error: "Replicate API key is required." },
        { status: 401 }
      );
    }

    const { id } = await params;

    const replicate = new Replicate({ auth: apiKey });
    const prediction = await replicate.predictions.get(id);

    return NextResponse.json({
      id: prediction.id,
      status: prediction.status,
      output: prediction.output,
      error: prediction.error,
    });
  } catch (err) {
    console.error("Face swap poll error:", err);

    const message =
      err instanceof Error
        ? err.message
        : "Failed to check face swap status.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
