import { NextRequest, NextResponse } from "next/server";
import Replicate from "replicate";
import { readFile } from "fs/promises";
import { join } from "path";

export async function POST(request: NextRequest) {
  try {
    const apiKey = request.headers.get("X-Replicate-Key");
    if (!apiKey) {
      return NextResponse.json(
        { error: "Replicate API key is required." },
        { status: 401 }
      );
    }

    const { faceImage, heroImagePath, gender } = await request.json();

    if (!faceImage || typeof faceImage !== "string") {
      return NextResponse.json(
        { error: "A face image (base64) is required." },
        { status: 400 }
      );
    }

    if (!heroImagePath || typeof heroImagePath !== "string") {
      return NextResponse.json(
        { error: "A hero image path is required." },
        { status: 400 }
      );
    }

    // Read hero image from public/ folder and convert to data URI
    const publicDir = join(process.cwd(), "public");
    const imagePath = join(publicDir, heroImagePath);

    // Basic path traversal check
    if (!imagePath.startsWith(publicDir)) {
      return NextResponse.json(
        { error: "Invalid image path." },
        { status: 400 }
      );
    }

    const imageBuffer = await readFile(imagePath);
    const heroDataUri = `data:image/png;base64,${imageBuffer.toString("base64")}`;

    // Map gender to easel format (only "a man" or "a woman" accepted)
    const userGender =
      gender === "female" ? "a woman" : "a man";

    const replicate = new Replicate({ auth: apiKey });

    // Use easel/advanced-face-swap for higher quality results
    const prediction = await replicate.predictions.create({
      version: "602d8c526aca9e5081f0515649ff8998e058cf7e6b9ff32717d25327f18c5145",
      input: {
        target_image: heroDataUri,
        swap_image: faceImage,
        user_gender: userGender,
        hair_source: "target",
      },
    });

    return NextResponse.json({
      predictionId: prediction.id,
      status: prediction.status,
    });
  } catch (err) {
    console.error("Hero swap error:", err);

    const message =
      err instanceof Error
        ? err.message
        : "Failed to start hero swap.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
