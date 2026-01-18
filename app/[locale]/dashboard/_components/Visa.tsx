"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { useTranslations } from "next-intl";
export default function Visa() {
  const t = useTranslations();
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 my-10 ">
      <div
        className="shadow-2xl rounded-2xl p-5 col-span-3  bg-white
      lg:col-span-2"
      >
        {/* start-card */}
        <div
          className="flex justidy-center items-center  flex-row flex-wrap 
            md:justify-center md:items-center lg:flex-row lg:flex-nowrap gap-3
        lg:justify-start"
        >
          {/* start card visa */}
          <div className=" md:px-3  relative w-96 h-60 md:w-80 md:h-80">
            <img
              alt="card visa"
              src="/assets/card-classic.webp"
              className=" absolute inset-0 top-0 bottom-0 rounded-2xl z-0 w-full h-full object-cover"
            />
          </div>
          {/* end */}
          <div
            className="flex justify-center items-center flex-wrap md:gap-40
          lg:gap-10 lg:flex-nowrap"
          >
            <div className="shadow-2xl flex flex-col justify-center items-center gap-2.5 p-5 rounded-2xl">
              <div className="w-18 h-14 bg-purple-950  rounded-xl"></div>
              <h2 className="text-3xl text-purple-950 font-semibold">
                {t("billing.Salary")}
              </h2>
              <p className="text-center text-purple-950 font-semibold text-lg">
                {t("billing.BelongInteractive")}
              </p>
              <h5 className="text-xl font-semibold lg:text-2xl border-t text-purple-950">
                +$2000
              </h5>
            </div>
            <div className="shadow-2xl flex flex-col justify-center items-center gap-2.5 p-5 rounded-2xl">
              <div className="w-18 h-14 bg-purple-950  rounded-xl"></div>
              <h2 className="text-3xl text-purple-950 font-semibold">
                {t("billing.Paypal")}
              </h2>
              <p className="text-center text-purple-950 font-semibold text-lg">
                {t("billing.FreelancePayment")}
              </p>
              <h5 className="text-xl font-semibold lg:text-2xl border-t text-purple-950">
                $455.00
              </h5>
            </div>
          </div>
        </div>
        {/* end */}
        {/* start-payment method */}
        <div>
          <div className="flex mt-5 justify-centers items-center flex-col  md:flex-row  gap-5  md:justify-between md:items-center">
            <h2 className="md:text-md lg:text-2xl font-bold text-purple-950">
              {t("billing.PaymentMethod")}
            </h2>
            <Button
              className="font-bold cursor-pointer bg-purple-950 text-white 
            py-1.5"
            >
              {t("billing.AddNewCard")}
            </Button>
          </div>
          <div className="flex flex-col md:flex-row  justify-center items-center gap-5 md:justify-between md:items-center py-5">
            <div className="border  gap-3 w-46 h-16 md:w-50 md:h-16 lg:w-72 lg:h-16  rounded-2xl flex justify-center items-center md:gap-5 lg:gap-8 px-10">
              <img
                src="/assets/mastercard.png"
                alt="mastercard"
                className="w-5 h-5 "
              />
              <p className="font-bold text-purple-950">**** </p>
              <p className="font-bold text-purple-950">**** </p>
              <p className="font-bold text-purple-950">7852</p>
            </div>
            <div className="border gap-3 w-46 h-16 md:w-50 md:h-16 lg:w-72 lg:h-16 rounded-2xl flex justify-center items-center  md:gap-5 lg:gap-8 px-10">
              <img src="/assets/visa.png" alt="visa" className="w-5 h-5 " />
              <p className="font-bold text-purple-950">**** </p>
              <p className="font-bold text-purple-950">**** </p>
              <p className="font-bold text-purple-950">5248</p>
            </div>
          </div>
        </div>
        {/* end */}
      </div>
      <div
        className="shadow-2xl rounded-2xl p-5 col-span-3 bg-white
      lg:col-span-1"
      >
        <div className="flex justify-between items-center">
          <h2 className="text-xl lg:text-2xl font-bold text-purple-950">
            {t("billing.Invoices")}{" "}
          </h2>
          <Button
            className="font-bold cursor-pointer bg-purple-950
          text-white py-1.5"
          >
            {t("billing.ViewAll")}
          </Button>
        </div>
        <div className="flex justify-between items-center mt-8">
          <div>
            <h3 className="text-md font-semibold text-purple-950">
              {t("billing.March")}, 01, 2020
            </h3>
            <p className=" text-purple-950 font-bold">#MS-415646</p>
          </div>
          <div className="flex justify-center items-center gap-2">
            <h3 className="text-lg  text-purple-950 font-bold">$180 </h3>
            <p className="cursor-pointer text-xl font-semibold text-purple-950">
              Pdf
            </p>
          </div>
        </div>
        <div className="flex justify-between items-center mt-8">
          <div>
            <h3 className="text-md font-semibold text-purple-950">
              {t("billing.February")}, 10, 2021
            </h3>
            <p className="text-purple-950 font-bold">#RV-126749</p>
          </div>
          <div className="flex justify-center items-center gap-2">
            <h3 className="text-lg text-purple-950 font-bold">$250 </h3>
            <p className="cursor-pointer text-xl font-semibold text-purple-950">
              Pdf
            </p>
          </div>
        </div>
        <div className="flex justify-between items-center mt-8">
          <div>
            <h3 className="text-md font-semibold text-purple-950">
              {t("billing.April")}, 05, 2020
            </h3>
            <p className="text-purple-950 font-bold">#FB-212562</p>
          </div>
          <div className="flex justify-center items-center gap-2">
            <h3 className="text-lg text-purple-950 font-bold">$560 </h3>
            <p className="cursor-pointer text-xl font-semibold text-purple-950">
              Pdf
            </p>
          </div>
        </div>
        <div className="flex justify-between items-center mt-8">
          <div>
            <h3 className="text-md font-semibold text-purple-950">
              {t("billing.June")}, 25, 2019
            </h3>
            <p className=" text-purple-950 font-bold">#QW-103578</p>
          </div>
          <div className="flex justify-center items-center gap-2">
            <h3 className="text-lg text-purple-950 font-bold">$120 </h3>
            <p className="cursor-pointer text-xl font-semibold text-purple-950">
              Pdf
            </p>
          </div>
        </div>
        <div className="flex justify-between items-center mt-8">
          <div>
            <h3 className="text-md font-semibold text-purple-950">
              {t("billing.March")}, 01, 2019
            </h3>
            <p className="text-purple-950 font-bold">#AR-803481</p>
          </div>
          <div className="flex justify-center items-center gap-2">
            <h3 className="text-lg text-purple-950 font-bold">$300 </h3>
            <p className="cursor-pointer text-xl font-semibold text-purple-950">
              Pdf
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
