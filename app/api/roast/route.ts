// app/api/roast/route.ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
	const apiKey = process.env.GOOGLE_API_KEY;

	if (!apiKey) {
		return NextResponse.json(
			{ roast: "Error: No API Key found." },
			{ status: 500 }
		);
	}

	try {
		// ---------------------------------------------------------
		// STEP 1: Dynamically find a valid model
		// ---------------------------------------------------------
		const modelsUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
		const modelsResponse = await fetch(modelsUrl);

		if (!modelsResponse.ok) {
			throw new Error(
				`Failed to fetch models list: ${modelsResponse.status}`
			);
		}

		const modelsData = await modelsResponse.json();

		// Find the first model that is "Gemini" and supports "generateContent"
		const validModel = modelsData.models.find(
			(m: any) =>
				m.name.includes("gemini") &&
				m.supportedGenerationMethods?.includes("generateContent")
		);

		if (!validModel) {
			throw new Error("No valid Gemini model found in your account.");
		}

		console.log("Found valid model:", validModel.name); // <--- Watch your terminal for this!

		// ---------------------------------------------------------
		// STEP 2: Generate the Roast using that model
		// ---------------------------------------------------------
		const { artistNames } = await req.json();
		const prompt = `
      You are a snarky, elitist music critic. 
      I will give you a list of a user's top artists. 
      Roast their music taste in 2-3 sentences. 
      Be savage, funny, and direct. Do not hold back.
      
      User's Top Artists: ${artistNames}
    `;

		// validModel.name already looks like "models/gemini-1.5-flash"
		const generateUrl = `https://generativelanguage.googleapis.com/v1beta/${validModel.name}:generateContent?key=${apiKey}`;

		const response = await fetch(generateUrl, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({
				contents: [{ parts: [{ text: prompt }] }],
			}),
		});

		if (!response.ok) {
			const err = await response.text();
			console.error("Generation Error:", err);
			throw new Error(`AI Generation failed: ${response.status}`);
		}

		const data = await response.json();
		const text =
			data.candidates?.[0]?.content?.parts?.[0]?.text ||
			"The AI judged you in silence.";

		return NextResponse.json({ roast: text });
	} catch (error: any) {
		console.error("Server Error:", error.message);
		return NextResponse.json(
			{
				error: "Something went wrong. Check VS Code terminal for details.",
			},
			{ status: 500 }
		);
	}
}
