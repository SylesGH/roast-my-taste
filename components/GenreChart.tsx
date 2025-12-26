"use client";

import {
	Chart as ChartJS,
	RadialLinearScale,
	PointElement,
	LineElement,
	Filler,
	Tooltip,
	Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";
import { useMemo } from "react";

// Register ChartJS components
ChartJS.register(
	RadialLinearScale,
	PointElement,
	LineElement,
	Filler,
	Tooltip,
	Legend
);

export default function GenreChart({ artists }: { artists: any[] }) {
	// Logic: Flatten all genres, count them, pick top 5
	const chartData = useMemo(() => {
		const genreCounts: Record<string, number> = {};

		artists.forEach((artist) => {
			artist.genres.forEach((genre: string) => {
				// Simple normalization
				const cleanGenre = genre.split(" ")[0];
				genreCounts[cleanGenre] = (genreCounts[cleanGenre] || 0) + 1;
			});
		});

		// Sort by count and take top 5
		const sortedGenres = Object.entries(genreCounts)
			.sort(([, a], [, b]) => b - a)
			.slice(0, 6);

		return {
			labels: sortedGenres.map(([genre]) => genre.toUpperCase()),
			datasets: [
				{
					label: "Genre Intensity",
					data: sortedGenres.map(([, count]) => count),
					backgroundColor: "rgba(34, 197, 94, 0.2)", // Spotify Green low opacity
					borderColor: "#22c55e", // Spotify Green
					borderWidth: 2,
				},
			],
		};
	}, [artists]);

	const options = {
		responsive: true,
		maintainAspectRatio: false,
		scales: {
			r: {
				angleLines: { color: "rgba(255, 255, 255, 0.2)" },
				grid: { color: "rgba(255, 255, 255, 0.2)" },
				pointLabels: {
					color: "#fff",
					font: {
						size: 11,
						family: "'Courier New', monospace", // Explicitly set font to prevent crash
					},
				},
				ticks: { display: false, backdropColor: "transparent" },
			},
		},
		plugins: {
			legend: {
				display: false,
				labels: {
					font: {
						family: "'Courier New', monospace", // Explicitly set font here too
					},
				},
			},
			tooltip: {
				bodyFont: {
					family: "'Courier New', monospace",
				},
				titleFont: {
					family: "'Courier New', monospace",
				},
			},
		},
	};

	return (
		<div className="bg-neutral-900 border border-neutral-800 p-6 rounded-xl flex flex-col items-center">
			<h3 className="text-gray-400 font-bold mb-4 tracking-widest text-sm uppercase">
				Sonic Fingerprint
			</h3>
			<div className="w-full h-64 relative">
				<Radar data={chartData} options={options} />
			</div>
		</div>
	);
}
