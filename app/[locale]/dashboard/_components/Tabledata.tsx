"use client";
import * as React from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useTranslations } from "next-intl";
export default function Tabledata() {
  const t = useTranslations();
  return (
    <div
      className="shadow-xl p-8 rounded-2xl w-full bg-white mt-10
    lg:w-1/2"
    >
      <h1 className="text-xl md:text-3xl font-bold text-purple-950 ">
        {t("dashboard.Projects")}
      </h1>
      <p className="text-purple-950  font-semibold text-md">
        {t("dashboard.donethismonth")}
      </p>
      <Table className="">
        <TableHeader>
          <TableRow>
            <TableHead className="text-purple-950 text-md md:text-lg  font-bold">
              {t("dashboard.Companies")}
            </TableHead>
            <TableHead className="text-purple-950 text-md md:text-lg font-bold">
              {t("dashboard.Members")}
            </TableHead>
            <TableHead className="text-purple-950 text-md md:text-lg  font-bold">
              {t("dashboard.Budget")}
            </TableHead>
            <TableHead className="text-purple-950 text-md md:text-lg  font-bold">
              {t("dashboard.Completion")}
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-bold flex flex-row justify-start items-center gap-1.5 textpurple-950 ">
              <img
                src={"/assets/adobe.png"}
                alt="adob xd"
                loading="lazy"
                className="w-12 h-12"
              />
              <p className="text-purple-950 text-sm md:text-md  font-semibold">
                {t("dashboard.SoftUIXDVersion")}
              </p>
            </TableCell>

            <TableCell>
              <div className="flex ">
                <img
                  src={"/assets/henyre.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
                <img
                  src={"/assets/mark.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
                <img
                  src={"/assets/dayana.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
                <img
                  src={"/assets/dayana1.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
              </div>
            </TableCell>
            <TableCell className="text-sm md:text-md  font-semibold text-purple-950 ">
              $14,000{" "}
            </TableCell>
            <TableCell>
              <p className="text-sm md:text-md  font-semibold text-purple-950 ">
                60%
              </p>
              <div className="mt-2 overflow-hidden rounded-full bg-gray-500">
                <div className="h-2 w-[60%] rounded-full bg-purple-950 "></div>
              </div>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold flex flex-row justify-start items-center gap-4">
              <img
                src={"/assets/track.png"}
                alt="adob xd"
                loading="lazy"
                className="w-8 h-8"
              />
              <p className="text-purple-950 text-sm md:text-md  font-semibold">
                {t("dashboard.AddProgressTrack")}
              </p>
            </TableCell>
            <TableCell>
              <div className="flex">
                <img
                  src={"/assets/henyre.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
                <img
                  src={"/assets/mark.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
              </div>
            </TableCell>
            <TableCell className="text-sm md:text-md  font-semibold text-purple-950 ">
              $3,000{" "}
            </TableCell>
            <TableCell>
              <p className="text-sm md:text-md  font-semibold text-purple-950 ">
                10%
              </p>
              <div className="mt-2 overflow-hidden rounded-full bg-gray-500">
                <div className="h-2 w-[10%] rounded-full bg-purple-950 "></div>
              </div>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold flex flex-row justify-start items-center gap-4">
              <img
                src={"/assets/system-error.jpg"}
                alt="adob xd"
                loading="lazy"
                className="w-12 h-12"
              />
              <p className="text-purple-950 text-sm md:text-md  font-semibold">
                {t("dashboard.FixPlatformErrors")}
              </p>
            </TableCell>
            <TableCell>
              <div className="flex">
                <img
                  src={"/assets/henyre.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
                <img
                  src={"/assets/dayana1.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
              </div>
            </TableCell>
            <TableCell className="text-sm md:text-md  font-semibold text-purple-950 ">
              Not set{" "}
            </TableCell>
            <TableCell>
              <p className="text-sm md:text-md  font-semibold text-purple-950 ">
                100%
              </p>
              <div className="mt-2 overflow-hidden rounded-full bg-gray-500">
                <div className="h-2 w-[100%] rounded-full bg-purple-950 "></div>
              </div>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold flex flex-row justify-start items-center gap-4">
              <img
                src={"/assets/lanch.png"}
                alt="adob xd"
                loading="lazy"
                className="w-10 h-10"
              />
              <p className="text-purple-950 text-sm md:text-md  font-semibold">
                {t("dashboard.LaunchourMobileApp")}
              </p>
            </TableCell>
            <TableCell>
              <div className="flex">
                <img
                  src={"/assets/henyre.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
                <img
                  src={"/assets/mark.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
                <img
                  src={"/assets/dayana.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
                <img
                  src={"/assets/dayana1.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
              </div>
            </TableCell>
            <TableCell className="text-sm md:text-md  font-semibold text-purple-950 ">
              $20,500{" "}
            </TableCell>
            <TableCell>
              <p className="text-sm md:text-md  font-semibold text-purple-950 ">
                100%
              </p>
              <div className="mt-2 overflow-hidden rounded-full bg-gray-500">
                <div className="h-2 w-[100%] rounded-full bg-purple-950 "></div>
              </div>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold flex flex-row justify-start items-center gap-4">
              <img
                src={"/assets/pricing.png"}
                alt="adob xd"
                loading="lazy"
                className="w-10 h-10"
              />
              <p className="text-purple-950 text-sm md:text-md  font-semibold">
                {t("dashboard.AddtheNewPricingPage")}
              </p>
            </TableCell>
            <TableCell>
              <div className="flex">
                <img
                  src={"/assets/henyre.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
              </div>
            </TableCell>
            <TableCell className="text-sm md:text-md  font-semibold text-purple-950 ">
              $500
            </TableCell>
            <TableCell>
              <p className="text-sm md:text-md  font-semibold text-purple-950 ">
                25%
              </p>
              <div className="mt-2 overflow-hidden rounded-full bg-gray-500">
                <div className="h-2 w-[25%] rounded-full bg-purple-950 "></div>
              </div>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold flex flex-row justify-start items-center gap-4">
              <img
                src={"/assets/redesign.png"}
                alt="adob xd"
                loading="lazy"
                className="w-10 h-10"
              />
              <p className="text-purple-950 text-sm md:text-md  font-semibold">
                {t("dashboard.RedesignNewOnlineShop")}
              </p>
            </TableCell>
            <TableCell>
              <div className="flex">
                <img
                  src={"/assets/dayana.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
                <img
                  src={"/assets/dayana1.jpg"}
                  alt="adob xd"
                  loading="lazy"
                  className="w-5 h-5 rounded-full"
                />
              </div>
            </TableCell>
            <TableCell className="text-sm md:text-md  font-semibold text-purple-950 ">
              $2,000{" "}
            </TableCell>
            <TableCell>
              <p className="text-sm md:text-md  font-semibold text-purple-950 ">
                40%
              </p>
              <div className="mt-2 overflow-hidden rounded-full bg-gray-500">
                <div className="h-2 w-[40%] rounded-full bg-purple-950 "></div>
              </div>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
