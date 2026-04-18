"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import EventCard from "@/components/EventCard";

export default function EventsClient() {
  const searchParams = useSearchParams();

  const artist = searchParams.get("artist");
  const tag = searchParams.get("tag");

  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("https://qevent-backend.labs.crio.do/events")
      .then((res) => res.json())
      .then((data) => {
        let filtered = data;

        if (artist) {
          filtered = filtered.filter((event) => event.artist === artist);
        }

        if (tag) {
          filtered = filtered.filter((event) => event.tags.includes(tag));
        }

        setEvents(filtered);
      });
  }, [artist, tag]);

  return (
    <div className="flex flex-wrap justify-center gap-5 p-5">
      {events.map((event) => (
        <EventCard key={event.id} eventData={event} />
      ))}
    </div>
  );
}
