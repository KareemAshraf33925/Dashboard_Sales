"use client";
import React from "react";
import {
  LayoutDashboard,
  TableColumnsSplit,
  UserCircle2Icon,
  BrickWallIcon,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useUser } from "@clerk/nextjs";

type menueProps = {
  title: string;
  url: string;
  icon: React.ElementType;
}[];
export default function Asidebar() {
  const { user } = useUser();
  const Path = usePathname();
  const t = useTranslations();
  const local = useLocale();
  // Menu items.
  const items: menueProps = [
    {
      title: t("dashboard.title"),
      url: `/${local}/dashboard`,
      icon: LayoutDashboard,
    },
    {
      title: t("tables.title"),
      url: `/${local}/dashboard/tables`,
      icon: TableColumnsSplit,
    },

    {
      title: t("billing.title"),
      url: `/${local}/dashboard/billing`,
      icon: BrickWallIcon,
    },
  ];
  return (
    <>
      <aside
        className="flex justify-between items-center flex-col gap-44
       "
      >
        <div className="flex justify-center items-center flex-col gap-16 pt-20">
          <Image
            src={"/assets/dashboard-layout.png"}
            width={50}
            height={50}
            alt="sales"
          />
          <div className="flex justify-center items-center flex-col gap-3">
            {items.map((item, index) => (
              <Link
                href={`${user ? item.url : "/en/sign-in"}`}
                className={`flex gap-3 rounded-xl py-2 md:w-32 lg:w-44 px-2  ${
                  Path == item.url && "bg-[#0089e494] "
                }`}
                key={index}
              >
                <item.icon className="text-white" />
                <span className="font-semibold hidden md:block text-white">
                  {item.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
        {user && (
          <Link
            href={`/${local}/dashboard/profile`}
            className={`flex gap-3 rounded-xl py-2 md:w-32 lg:w-44 px-2  ${
              Path == `/${local}/dashboard/profile` && "bg-[#0089e494] "
            }`}
          >
            <UserCircle2Icon className="text-white" />
            <span className="font-semibold hidden md:block text-white">
              {t("Profile.title")}
            </span>
          </Link>
        )}
      </aside>
    </>
  );
}
