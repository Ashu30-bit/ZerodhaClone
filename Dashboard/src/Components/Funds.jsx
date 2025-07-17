import React from "react";
import { Link } from "react-router-dom";

export default function Funds() {
  return (
    <>
      <div className="w-full flex items-center justify-end text-sm text-gray-400 mb-4 space-x-2">
        <p>Instant, zero-cost fund transfers with UPI</p>
        <Link
          to="#"
          className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-500 text-sm"
        >
          Add funds
        </Link>
        <Link
          to="#"
          className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-500 text-sm"
        >
          Withdraw
        </Link>
      </div>

      <div className="flex flex-col lg:flex-row w-full gap-4 mt-4">
        {/* Equity Section */}
        <div className="w-full lg:w-1/2">
          <div className="mb-2">
            <span className="flex items-center text-lg font-light text-gray-700">
              Equity
            </span>
          </div>

          <div className="border border-gray-300 p-6">
            {[
              ["Available margin", "4,043.10", true],
              ["Used margin", "3,757.30"],
              ["Available cash", "4,043.10"],
            ].map(([label, value, highlight], i) => (
              <div key={i} className="flex justify-between mb-4">
                <p className="text-sm text-gray-400">{label}</p>
                <p className={`text-xl ${highlight ? "text-blue-500" : "text-gray-800"}`}>
                  {value}
                </p>
              </div>
            ))}

            <hr className="bg-gray-300 h-px mb-4 border-0" />

            {[
              ["Opening Balance", "4,043.10"],
              ["Opening Balance", "3736.40"],
              ["Payin", "4064.00"],
              ["SPAN", "0.00"],
              ["Delivery margin", "0.00"],
              ["Exposure", "0.00"],
              ["Options premium", "0.00"],
            ].map(([label, value], i) => (
              <div key={i} className="flex justify-between mb-4">
                <p className="text-sm text-gray-400">{label}</p>
                <p className="text-gray-700">{value}</p>
              </div>
            ))}

            <hr className="bg-gray-300 h-px mb-4 border-0" />

            {[
              ["Collateral (Liquid funds)", "0.00"],
              ["Collateral (Equity)", "0.00"],
              ["Total Collateral", "0.00"],
            ].map(([label, value], i) => (
              <div key={i} className="flex justify-between mb-4">
                <p className="text-sm text-gray-400">{label}</p>
                <p className="text-gray-700">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Commodity Section */}
        <div className="w-full lg:w-1/2 flex items-center justify-center">
          <div className="text-center p-6 border border-gray-200 w-full">
            <p className="text-gray-400 mb-6 text-sm">
              You don't have a commodity account
            </p>
            <Link
              to="#"
              className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-500 text-sm"
            >
              Open Account
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}



