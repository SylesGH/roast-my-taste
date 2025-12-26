// app/page.tsx
import { getTopArtists } from "@/lib/spotify";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth"; // Make sure you import options
import RoastGenerator from "@/components/RoastGenerator";
import GenreChart from "@/components/GenreChart"; // <--- Import logic

export default async function Home() {
	const session = await getServerSession(authOptions);

	if (!session) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-black text-white">
				<a
					href="/api/auth/signin"
					className="px-8 py-4 bg-green-500 text-black font-bold rounded-full text-xl hover:scale-105 transition"
				>
					Login with Spotify
				</a>
			</div>
		);
	}

	const data = await getTopArtists();
	const artists = data.items;

	return (
		<main className="min-h-screen bg-black text-white p-4 md:p-10">
			<div className="max-w-5xl mx-auto">
				<h1 className="text-5xl font-black mb-8 tracking-tighter">
					TASTE{" "}
					<span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-blue-500">
						ROASTER
					</span>
				</h1>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
					{/* LEFT COLUMN: Data & Charts */}
					<div className="lg:col-span-2 space-y-8">
						<GenreChart artists={artists} />

						<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
							{artists
								.slice(0, 6)
								.map((artist: any, index: number) => (
									<div
										key={artist.id}
										className="bg-neutral-900/50 p-4 rounded-lg flex items-center gap-4 border border-white/5"
									>
										<span className="text-neutral-500 font-mono text-xl">
											#{index + 1}
										</span>
										<img
											src={artist.images[0]?.url}
											className="w-12 h-12 rounded-full object-cover grayscale hover:grayscale-0 transition"
										/>
										<h2 className="font-bold truncate">
											{artist.name}
										</h2>
									</div>
								))}
						</div>
					</div>

					{/* RIGHT COLUMN: The Roast Interaction */}
					<div className="lg:col-span-1">
						<div className="sticky top-10">
							<RoastGenerator artists={artists} />
						</div>
					</div>
				</div>
			</div>
		</main>
	);
}
