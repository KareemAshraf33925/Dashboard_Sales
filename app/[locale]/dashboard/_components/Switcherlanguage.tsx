import React from "react";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Cairo } from "next/font/google";
const cairo = Cairo({
  weight: ["200", "1000"],
  subsets: ["latin"],
});
export default function Switcherlanguage() {
  const locale = useLocale();
  const pathname = usePathname();
  const newLocale = locale === "ar" ? "en" : "ar";
  let newPathname;
  if (/^\/(en|ar)/.test(pathname)) {
    newPathname = pathname.replace(/^\/(en|ar)/, `/${newLocale}`);
  } else {
    newPathname = `/${newLocale}${pathname}`;
  }
  return (
    <Link
      href={newPathname}
      className="font-bold p-2 rounded-lg text-white py-2 md:w-44 px-2 text-center
            "
    >
      {locale === "ar" ? (
        <span className=" block font-bold p-2 rounded-lg text-white hover:bg-[#0089e494]">
          English
        </span>
      ) : (
        <span
          className={`block
            font-bold p-2 rounded-lg text-white hover:bg-[#0089e494]
            ${cairo.className}`}
        >
          العربيه
        </span>
      )}
    </Link>
  );
}
