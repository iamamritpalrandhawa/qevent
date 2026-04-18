async function getEvent(id) {
    const res = await fetch(
        `https://qevent-backend.labs.crio.do/events/${id}`
    );

    return res.json();
}

export default async function EventDetailsPage({ params }) {
    const event = await getEvent(params.eventId);

    return (
        <div className="p-10 max-w-5xl mx-auto">

            <img
                src={event.image}
                alt={event.name}
                className="w-full h-[400px] object-cover rounded-xl mb-8"
            />

            <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-teal-600 bg-clip-text text-transparent">
                {event.name}
            </h1>

            <p className="text-xl mb-3">
                📍 {event.location}
            </p>

            <p className="text-xl mb-3">
                📅 {new Date(event.date).toDateString()}
            </p>

            <p className="text-xl mb-3">
                ⏰ {event.time}
            </p>

            <p className="text-xl mb-3">
                🎤 {event.artist}
            </p>

            <p className="text-xl mb-6 font-bold">
                💰 {event.price > 0
                    ? `$${event.price}`
                    : "FREE"}
            </p>

            <div className="flex gap-3 mb-8 flex-wrap">
                {event.tags.map((tag, index) => (
                    <span
                        key={index}
                        className="bg-gradient-to-r from-orange-400 to-teal-600 text-white px-4 py-1 rounded-full"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            <p className="text-lg leading-8 text-gray-700">
                {event.description}
            </p>

        </div>
    );
}