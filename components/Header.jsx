"use client";

import "../app/globals.css";
import Image from "next/image";
import Link from "next/link";
import { HomeIcon, PersonIcon } from "@radix-ui/react-icons";
import { CgProfile } from "react-icons/cg";
import { useSession, signIn, signOut } from "next-auth/react";
import { TfiTicket } from "react-icons/tfi";

const Header = () => {
  const { data: session } = useSession();

  return (
    <nav className="drop-shadow-2xl flex items-center justify-between p-3 border-b border-slate-200 bg-slate-100 h-24">
      {/* Logo */}
      <Link href="/">
        <Image src="/images/logo.png" alt="logo" width={90} height={90} />
      </Link>

      <div className="flex items-center gap-5 font-semibold">
        <Link href="/" className="flex gap-2 items-center">
          <HomeIcon />
          <p>Home</p>
        </Link>

        <Link href="/events" className="flex gap-2 items-center">
          <CgProfile />
          <p>Events</p>
        </Link>

        <Link href="/artists" className="flex gap-2 items-center">
          <PersonIcon />
          <p>Artists</p>
        </Link>

        <Link href="/tags" className="flex gap-2 items-center">
          <TfiTicket />
          <p>Tags</p>
        </Link>

        {/* Login hone par show */}
        {session && <Link href="/create-event">Create Event</Link>}

        {/* Login button */}
        {!session ? (
          <button
            onClick={() => signIn("google")}
            className="bg-gradient-to-r from-orange-400 to-teal-600 text-white px-4 py-2 rounded-md"
          >
            Login
          </button>
        ) : (
          <button
            onClick={() => signOut()}
            className="bg-red-500 text-white px-4 py-2 rounded-md"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Header;
