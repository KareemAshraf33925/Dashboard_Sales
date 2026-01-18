"use client";
import React from "react";
import { useTranslations } from "next-intl";
export default function Builtdev() {
  const t = useTranslations();
  return (
    <div className="flex justify-start flex-col lg:flex-row flex-wrap  lg:flex-nowrap items-start gap-3">
      {/* built developers */}
      <div className="flex flex-col md:flex-row justify-start items-center gap-5 shadow-2xl px-8 pb-5 pt-5  rounded-2xl w-full  bg-white md:pb-20 lg:w-1/2">
        <div className="flex flex-col justify-between items-start gap-8">
          <div>
            <p className="text-purple-950 text-lg md:text-3xl font-bold">
              {t("dashboard.Builtbydevelopers")}
            </p>
            <h3 className="mt-4 text-md md:text-xl font-bold text-purple-950 ">
              {t("dashboard.SoftUIDashboard")}
            </h3>

            <p className="mt-2 max-w-sm text-purple-950 text-sm md:text-md font-bold">
              {t("dashboard.Fromcolors")}
            </p>
          </div>
          <p className="cursor-pointer text-purple-950 text-md md:text-lg font-bold">
            {" "}
            {t("dashboard.ReadMore")}
          </p>
        </div>
        <img
          alt="rocket"
          src="/assets/rocket.jpg"
          className="h-full w-full md:h-48 md:w-48 rounded-2xl "
        />
      </div>
      {/* end */}
      {/* work with rocket */}
      <div className="pb-4 pt-2 px-5 shadow-2xl rounded-2xl  w-full md:pb-14 md:pt-5 lg:w-1/2 relative">
        <div className="flex justify-start items-center gap-5 px-3 py-2  ">
          <div
            className="flex flex-col justify-between items-start gap-4 z-30
          md:gap-8"
          >
            <div>
              <p className="text-white text-md md:text-xl font-bold">
                {t("dashboard.Workwiththerockets")}
              </p>
              <h3 className="mt-2 text-md md:mt-4 md:text-xl font-bold text-white sm:text-xl ">
                {t("dashboard.SoftUDashboard")}
              </h3>

              <p
                className="mt-1 max-w-sm text-white text-sm
              line-clamp-2 md:line-clamp-5 md:mt-2 md:text-md font-bold"
              >
                {t("dashboard.Wealthcreation")}
              </p>
            </div>
            <p className="cursor-pointer text-white text-md md:text-lg font-bold">
              {t("dashboard.ReadMore")}
            </p>
          </div>
        </div>
        <img
          alt="laptop"
          src="/assets/laptop.jpg"
          className=" absolute  inset-0 top-0 bottom-0   rounded-2xl z-0  w-full
           object-cover "
        />
      </div>
      {/* end */}
    </div>
  );
}
