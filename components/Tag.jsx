"use client";

import { useRouter } from "next/navigation";

const Tag = ({ text }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/events?tag=${text}`);
  };

  return (
    <div
      onClick={handleClick}
      className="bg-gradient-to-r from-orange-400 to-teal-600 text-white rounded-2xl px-3 py-1 font-bold cursor-pointer hover:scale-110"
    >
      # {text}
    </div>
  );
};

export default Tag;
