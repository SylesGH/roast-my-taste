"use client";

import { useRef, useCallback } from "react";
import { toPng } from "html-to-image";

export default function ShareableCard({
	artists,
	roast,
}: {
	artists: any[];
	roast: string;
}) {
	const ref = useRef<HTMLDivElement>(null);

	const downloadImage = useCallback(() => {
		if (ref.current === null) return;

		// Convert the div to a PNG
		toPng(ref.current, {
			cacheBust: true,
			fontEmbedCSS: "", // <--- This tells it to skip the complex font parsing that is crashing
		})
			.then((dataUrl) => {
				const link = document.createElement("a");
				link.download = "my-music-roast.png";
				link.href = dataUrl;
				link.click();
			})
			.catch((err) => {
				console.error("Could not generate image", err);
			});
	}, [ref]);

	// If no roast yet, don't show the download button
	if (!roast) return null;

	return (
		<div className="mt-8 flex flex-col items-center">
			{/* THE RECEIPT (This is what gets downloaded) */}
			<div
				ref={ref}
				className="bg-[#f0f0f0] text-black font-mono p-8 w-80 shadow-2xl relative"
			>
				<div className="text-center border-b-2 border-dashed border-black pb-4 mb-4">
					<h2 className="text-2xl font-black uppercase tracking-tighter">
						Roast Receipt
					</h2>
					<p className="text-xs">{new Date().toLocaleDateString()}</p>
				</div>

				<div className="space-y-2 text-sm mb-6">
					<p className="font-bold">ITEMIZED LIST:</p>
					{artists.slice(0, 5).map((artist, i) => (
						<div key={artist.id} className="flex justify-between">
							<span>
								{i + 1}. {artist.name.toUpperCase()}
							</span>
							<span>QTY: ∞</span>
						</div>
					))}
				</div>

				<div className="border-t-2 border-dashed border-black py-4">
					<p className="font-bold mb-2">VERDICT:</p>
					<p className="text-xs leading-relaxed uppercase">{roast}</p>
				</div>

				<div className="text-center mt-4">
					<p className="text-xs">SERVED BY: TASTE ROASTER AI</p>
					<div className="mt-2 text-[10px]">
						***************************
					</div>
				</div>
			</div>

			{/* The Action Button */}
			<button
				onClick={downloadImage}
				className="mt-6 bg-green-500 hover:bg-green-600 text-black font-bold py-2 px-6 rounded-full transition-transform hover:scale-105 active:scale-95"
			>
				Download for Instagram 📸
			</button>
		</div>
	);
}
