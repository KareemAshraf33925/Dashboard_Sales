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
export default function Projectatable() {
  const t = useTranslations();
  return (
    <div className="shadow-xl p-8 rounded-2xl my-16 bg-white">
      <h1 className="text-xl md:text-3xl font-bold text-purple-950">
        {t("tables.Projectstable")}
      </h1>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-purple-950 text-md md:text-lg  font-bold">
              {t("tables.Project")}
            </TableHead>
            <TableHead className="text-purple-950 text-md md:text-lg  font-bold">
              {t("tables.Budget")}
            </TableHead>
            <TableHead className="text-purple-950 text-md md:text-lg  font-bold">
              {t("tables.Status")}
            </TableHead>
            <TableHead className="text-purple-950 text-md md:text-lg  font-bold">
              {t("tables.Completion")}
            </TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-bold flex flex-row justify-start items-center gap-1.5">
              <img
                src={"/assets/Spotify.svg"}
                alt="Spotify"
                loading="lazy"
                className="w-12 h-12"
              />
              <p className="text-purple-950 text-sm md:text-md  font-semibold ">
                {t("tables.Spotify")}
              </p>
            </TableCell>

            <TableCell className="text-purple-950 text-sm md:text-md  font-semibold ">
              $2,500
            </TableCell>
            <TableCell className="text-purple-950 text-sm md:text-md  font-semibold ">
              {t("tables.working")}
            </TableCell>
            <TableCell>
              <p className="text-purple-950 text-sm md:text-md  font-semibold ">
                60%
              </p>
              <div className="mt-2 overflow-hidden rounded-full bg-gray-500">
                <div className="h-2 w-[60%] rounded-full bg-purple-950"></div>
              </div>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold flex flex-row justify-start items-center gap-4">
              <img
                src={"/assets/invisionl.png"}
                alt="Invision"
                loading="lazy"
                className="w-8 h-8"
              />
              <p className="text-purple-950 text-sm md:text-md  font-semibold ">
                {t("tables.Invision")}
              </p>
            </TableCell>
            <TableCell className="text-purple-950 text-sm md:text-md  font-semibold ">
              $5,000
            </TableCell>
            <TableCell className="text-purple-950 text-sm md:text-md  font-semibold ">
              {t("tables.done")}
            </TableCell>
            <TableCell>
              <p className="text-purple-950 text-sm md:text-md  font-semibold ">
                100%
              </p>
              <div className="mt-2 overflow-hidden rounded-full bg-gray-500">
                <div className="h-2 w-[100%] rounded-full bg-purple-950"></div>
              </div>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold flex flex-row justify-start items-center gap-4">
              <img
                src={"/assets/Jira.png"}
                alt="Jira"
                loading="lazy"
                className="w-12 h-12"
              />
              <p className="text-purple-950 text-sm md:text-md  font-semibold ">
                {t("tables.Jira")}
              </p>
            </TableCell>
            <TableCell className="text-purple-950 text-sm md:text-md  font-semibold ">
              $3,400
            </TableCell>
            <TableCell className="text-purple-950 text-sm md:text-md  font-semibold ">
              {t("tables.canceled")}
            </TableCell>
            <TableCell>
              <p className="text-purple-950 text-sm md:text-md  font-semibold ">
                30%
              </p>
              <div className="mt-2 overflow-hidden rounded-full bg-gray-500">
                <div className="h-2 w-[30%] rounded-full bg-purple-950"></div>
              </div>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold flex flex-row justify-start items-center gap-4">
              <img
                src={"/assets/slack.png"}
                alt="Slack"
                loading="lazy"
                className="w-10 h-10"
              />
              <p className="text-purple-950 text-sm md:text-md  font-semibold ">
                {t("tables.Slack")}
              </p>
            </TableCell>
            <TableCell className="text-purple-950 text-sm md:text-md  font-semibold ">
              $1,000
            </TableCell>
            <TableCell className="text-purple-950 text-sm md:text-md  font-semibold ">
              {t("tables.canceled")}
            </TableCell>
            <TableCell>
              <p className="text-purple-950 text-sm md:text-md  font-semibold ">
                0%
              </p>
              <div className="mt-2 overflow-hidden rounded-full bg-gray-500">
                <div className="h-2 w-[0%] rounded-full bg-purple-950"></div>
              </div>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold flex flex-row justify-start items-center gap-4">
              <img
                src={"/assets/Webdev.png"}
                alt="Webdev"
                loading="lazy"
                className="w-10 h-10"
              />
              <p className="text-purple-950 text-sm md:text-md  font-semibold ">
                {t("tables.Webdev")}
              </p>
            </TableCell>
            <TableCell className="text-purple-950 text-sm md:text-md  font-semibold ">
              $14,000
            </TableCell>
            <TableCell className="text-purple-950 text-sm md:text-md  font-semibold ">
              {t("tables.working")}
            </TableCell>
            <TableCell>
              <p className="text-purple-950 text-sm md:text-md  font-semibold ">
                80%
              </p>
              <div className="mt-2 overflow-hidden rounded-full bg-gray-500">
                <div className="h-2 w-[80%] rounded-full bg-purple-950"></div>
              </div>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-bold flex flex-row justify-start items-center gap-4">
              <img
                src={"/assets/adobe.png"}
                alt="adob xd"
                loading="lazy"
                className="w-10 h-10"
              />
              <p className="text-purple-950 text-sm md:text-md  font-semibold ">
                {t("tables.Adobe")}
              </p>
            </TableCell>
            <TableCell className="text-purple-950 text-sm md:text-md  font-semibold ">
              $2,300
            </TableCell>
            <TableCell className="text-purple-950 text-sm md:text-md  font-semibold ">
              {t("tables.done")}
            </TableCell>
            <TableCell>
              <p className="text-purple-950 text-sm md:text-md  font-semibold ">
                100%
              </p>
              <div className="mt-2 overflow-hidden rounded-full bg-gray-500">
                <div className="h-2 w-[100%] rounded-full bg-purple-950"></div>
              </div>
            </TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
