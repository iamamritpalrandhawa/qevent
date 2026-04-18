"use client";

import { useEffect, useState } from "react";
import Tag from "@/components/Tag";

export default function TagsPage() {
    const [tags, setTags] = useState([]);

    useEffect(() => {
        fetch("https://qevent-backend.labs.crio.do/tags")
            .then((res) => res.json())
            .then((data) => setTags(data))
            .catch((error) => console.log(error));
    }, []);

    return (
        <div className="p-10">
            <h1 className="text-5xl font-bold mb-10 bg-gradient-to-r from-orange-400 to-teal-600 bg-clip-text text-transparent">
                Browse Tags
            </h1>

            <div className="flex flex-wrap gap-5 justify-center">
                {tags.map((tag) => (
                    <Tag key={tag.id} text={tag.name} />
                ))}
            </div>
        </div>
    );
}