"use client";

import { useState } from "react";
import ShareableCard from "./ShareableCard"; // <--- Import logic

export default function RoastGenerator({ artists }: { artists: any[] }) {
	const [roast, setRoast] = useState("");
	const [loading, setLoading] = useState(false);

	// We will build this Server Action in the next step
	async function handleRoast() {
		setLoading(true);
		try {
			// Create a simple string list of artists to send
			const artistNames = artists.map((a) => a.name).join(", ");

			const response = await fetch("/api/roast", {
				method: "POST",
				body: JSON.stringify({ artistNames }),
			});

			const data = await response.json();
			setRoast(data.roast);
		} catch (e) {
			setRoast("You have taste so bad the AI refused to roast it.");
		}
		setLoading(false);
	}

	return (
		<div className="flex flex-col gap-6">
			{/* 1. The Control Panel */}
			<div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl">
				<h2 className="text-2xl font-bold mb-4 text-red-500">
					The Verdict
				</h2>

				{!roast && (
					<p className="text-gray-400 mb-6">
						Ready to regret your life choices?
					</p>
				)}

				<button
					onClick={handleRoast}
					disabled={loading}
					className="w-full py-3 bg-white text-black font-bold rounded hover:bg-gray-200 disabled:opacity-50"
				>
					{loading ? "Consulting the Oracle..." : "Roast My Taste 🔥"}
				</button>
			</div>

			{/* 2. The Result (Only shows when we have a roast) */}
			{roast && (
				<div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
					<ShareableCard artists={artists} roast={roast} />
				</div>
			)}
		</div>
	);
}
