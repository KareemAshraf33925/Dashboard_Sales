import { SignOutButton } from "@clerk/nextjs";
import React from "react";

export default function Logout() {
  return (
    <SignOutButton redirectUrl="/en/sign-in">
      <button
        className="bg-white text-purple-950 cursor-pointer
          py-2 w-24 rounded-2xl font-semibold text-center "
      >
        Sign-Out
      </button>
    </SignOutButton>
  );
}
