import React from "react";

export default function Summary() {
  return (
    <>
      <div className="mb-2">
        <h6 className=" font-semibold text-3xl">Hi, User!</h6>
        <hr className="my-30 border-b border-gray-300" />
      </div>

      {/* Equity Section */}
      <div className="mb-30">
        <p className="text-gray-700 text-3xl mb-2">Equity</p>

        <div className="bg-white shadow-sm rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-semibold text-gray-900">3.74k</h3>
            <p className="text-sm text-gray-500">Margin available</p>
          </div>
          <hr className="my-20 border-t border-gray-200" />
          <div className="text-sm text-gray-600 space-y-1">
            <p>
              Margins used <span className="font-medium">0</span>
            </p>
            <p>
              Opening balance <span className="font-medium">3.74k</span>
            </p>
          </div>
        </div>

        <hr className="my-4 border-t border-gray-300" />
      </div>

      {/* Holdings Section */}
      <div className="mb-6">
        <p className="text-gray-700 text-3xl mb-2">Holdings (13)</p>

        <div className="bg-white shadow-sm rounded-lg p-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-semibold text-green-600">
              1.55k <small className="text-sm">+5.20%</small>
            </h3>
            <p className="text-sm text-gray-500">P&amp;L</p>
          </div>
          <hr className="my-20 border-t border-gray-200" />
          <div className="text-sm text-gray-600 space-y-1">
            <p>
              Current Value <span className="font-medium">31.43k</span>
            </p>
            <p>
              Investment <span className="font-medium">29.88k</span>
            </p>
          </div>
        </div>

        <hr className="my-4 border-t border-gray-300" />
      </div>
    </>
  );
}



