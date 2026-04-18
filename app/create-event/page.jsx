"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function CreateEvent() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!session) {
      router.push("/events");
    }
  }, [session]);

  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold">Create Event Page</h1>
    </div>
  );
}
