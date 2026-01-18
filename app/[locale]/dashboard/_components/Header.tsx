"use client";
import { UserAvatar, UserButton, useUser } from "@clerk/nextjs";
import React from "react";
import Switcherlanguage from "./Switcherlanguage";
import Link from "next/link";
import Logout from "./Logout";

export default function Header() {
  const { user } = useUser();
  return (
    <div className=" shadow-lg h-16  flex justify-between items-center px-5 md:px-10 ">
      <Switcherlanguage />
      <div className="flex justify-center items-center flex-wrap gap-3.5">
        {!user && (
          <Link
            href={"/en/sign-in"}
            className="bg-white text-purple-950 cursor-pointer
          py-2 w-24 rounded-2xl font-semibold text-center "
          >
            Sign-in
          </Link>
        )}
        {user && <UserAvatar />}
        {user && <Logout />}
      </div>
    </div>
  );
}
