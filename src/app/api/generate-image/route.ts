import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(request: NextRequest) {
  try {
    const apiKey = request.headers.get("X-OpenAI-Key");
    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API key is required. Please enter your key." },
        { status: 401 }
      );
    }

    const { prompt, style } = await request.json();

    if (!prompt || typeof prompt !== "string") {
      return NextResponse.json(
        { error: "A description prompt is required." },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey });

    const stylePrompts: Record<string, string> = {
      cartoon:
        "in a bright colorful cartoon style, bold outlines, vibrant colors",
      comic: "in a Marvel/DC comic book art style, dynamic pose, halftone dots",
      anime: "in anime style, large expressive eyes, dramatic lighting",
      realistic:
        "in a realistic digital painting style, cinematic lighting, detailed",
      watercolor:
        "in a beautiful watercolor painting style, soft edges, flowing colors",
    };

    const styleModifier = stylePrompts[style] || stylePrompts.cartoon;

    const fullPrompt = `A child superhero portrait: ${prompt}. ${styleModifier}. The character should look heroic, fun, and kid-friendly. Square composition, high quality.`;

    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: fullPrompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
    });

    const imageUrl = response.data?.[0]?.url;
    if (!imageUrl) {
      return NextResponse.json(
        { error: "Failed to generate image." },
        { status: 500 }
      );
    }

    return NextResponse.json({ imageUrl });
  } catch (err) {
    console.error("Image generation error:", err);

    const message =
      err instanceof OpenAI.APIError
        ? err.message
        : "Failed to generate image. Please check your API key and try again.";

    return NextResponse.json(
      { error: message },
      { status: err instanceof OpenAI.APIError ? err.status || 500 : 500 }
    );
  }
}
