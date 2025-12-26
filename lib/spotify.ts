// lib/spotify.ts
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth"; // <--- IMPORT THIS

export async function getTopArtists() {
	// PASS THE OPTIONS HERE!
	const session: any = await getServerSession(authOptions);

	if (!session || !session.accessToken) {
		throw new Error("No session found");
	}

	const response = await fetch("https://api.spotify.com/v1/me/top/artists", {
		headers: {
			Authorization: `Bearer ${session.accessToken}`,
		},
		next: { revalidate: 3600 },
	});

	return response.json();
}
