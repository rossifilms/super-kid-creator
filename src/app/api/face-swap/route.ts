import { NextRequest, NextResponse } from "next/server";
import Replicate from "replicate";
import { getFaceSwapScene } from "@/lib/faceswap-scenes";

export async function POST(request: NextRequest) {
  try {
    const apiKey = request.headers.get("X-Replicate-Key");
    if (!apiKey) {
      return NextResponse.json(
        { error: "Replicate API key is required. Please enter your key." },
        { status: 401 }
      );
    }

    const { sourceImage, sceneTemplateId } = await request.json();

    if (!sourceImage || typeof sourceImage !== "string") {
      return NextResponse.json(
        { error: "A source face image is required." },
        { status: 400 }
      );
    }

    if (!sceneTemplateId || typeof sceneTemplateId !== "string") {
      return NextResponse.json(
        { error: "A scene template ID is required." },
        { status: 400 }
      );
    }

    const scene = getFaceSwapScene(sceneTemplateId);
    if (!scene) {
      return NextResponse.json(
        { error: "Invalid scene template ID." },
        { status: 400 }
      );
    }

    const replicate = new Replicate({ auth: apiKey });

    // Build the full URL for the scene image
    const origin = request.nextUrl.origin;
    const sceneImageUrl = `${origin}${scene.imagePath}`;

    const prediction = await replicate.predictions.create({
      model: "codeplugtech/face-swap",
      input: {
        target_image: sceneImageUrl,
        swap_image: sourceImage,
      },
    });

    return NextResponse.json({
      predictionId: prediction.id,
      status: prediction.status,
    });
  } catch (err) {
    console.error("Face swap error:", err);

    const message =
      err instanceof Error
        ? err.message
        : "Failed to start face swap. Please check your API key and try again.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
