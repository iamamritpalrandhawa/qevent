"use client";

import { useEffect, useState } from "react";
import ArtistCard from "@/components/ArtistCard";

export default function ArtistsPage() {
    const [artists, setArtists] = useState([]);

    useEffect(() => {
        fetch("https://qevent-backend.labs.crio.do/artists")
            .then((res) => res.json())
            .then((data) => setArtists(data))
            .catch((error) => console.log(error));
    }, []);

    return (
        <div className="p-10">
            <h1 className="text-5xl font-bold mb-8 bg-gradient-to-r from-orange-400 to-teal-600 bg-clip-text text-transparent">
                Artists
            </h1>

            <div className="flex flex-wrap justify-center gap-6">
                {artists.map((artistData) => (
                    <ArtistCard key={artistData.id} artistData={artistData} />
                ))}
            </div>
        </div>
    );
}