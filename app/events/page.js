"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import EventCard from "@/components/EventCard";

export default function EventsPage() {
    const [events, setEvents] = useState([]);
    const searchParams = useSearchParams();

    const artist = searchParams.get("artist");
    const tag = searchParams.get("tag");

    useEffect(() => {
        fetch("https://qevent-backend.labs.crio.do/events")
            .then((res) => res.json())
            .then((data) => setEvents(data))
            .catch((error) => console.log(error));
    }, []);

    let filteredEvents = events;

    if (artist) {
        filteredEvents = filteredEvents.filter(
            (event) =>
                event.artist.toLowerCase() === artist.toLowerCase()
        );
    }

    if (tag) {
        filteredEvents = filteredEvents.filter((event) =>
            event.tags.includes(tag)
        );
    }

    return (
        <div className="p-10">
            <h1 className="text-5xl font-bold mb-8 bg-gradient-to-r from-orange-400 to-teal-600 bg-clip-text text-transparent">
                {artist
                    ? `${artist} Events`
                    : tag
                        ? `${tag} Events`
                        : "Explore Events"}
            </h1>

            <div className="flex flex-wrap justify-center gap-6">
                {filteredEvents.map((eventData) => (
                    <EventCard key={eventData.id} eventData={eventData} />
                ))}
            </div>
        </div>
    );
}