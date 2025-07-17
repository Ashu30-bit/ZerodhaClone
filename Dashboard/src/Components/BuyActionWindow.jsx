import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import GeneralContext from "./GeneralContext";

const BuyActionWindow = ({ uid }) => {
  const [stockQuantity, setStockQuantity] = useState(1);
  const [stockPrice, setStockPrice] = useState(0.0);

  const handleBuyClick = () => {
    axios.post("http://localhost:3002/newOrder", {
      name: uid,
      qty: stockQuantity,
      price: stockPrice,
      mode: "BUY",
    });

    GeneralContext.closeBuyWindow();
  };

  const handleCancelClick = () => {
    GeneralContext.closeBuyWindow();
  };

  return (
    <div
      className="absolute bottom-0 left-[26%] w-[30%] h-[40%] bg-gray-100 border border-gray-200 rounded-[10px] z-[40] cursor-move"
      id="buy-window"
      draggable="true"
    >
      <div className="p-6 pb-8 bg-white">
        <div className="flex items-center justify-between mt-4 mb-4">
          <fieldset className="max-w-[120px] border border-gray-300 mr-2">
            <legend className="ml-2 text-sm px-1">Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              className="border-none px-3 py-2 text-lg w-full focus:outline-none"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset className="max-w-[120px] border border-gray-300">
            <legend className="ml-2 text-sm px-1 text-gray-300">Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              className="border-none px-3 py-2 text-lg w-full focus:outline-none"
              onChange={(e) => setStockPrice(e.target.value)}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="flex items-center justify-between px-5 relative top-[10%] w-full">
        <span className="text-sm">Margin required ₹140.65</span>
        <div className="flex">
          <Link
            className="text-white bg-blue-500 hover:bg-blue-400 px-5 py-2 mx-1 rounded-sm text-sm"
            onClick={handleBuyClick}
          >
            Buy
          </Link>
          <Link
            to=""
            className="bg-gray-300 text-gray-700 hover:bg-gray-500 hover:text-white px-5 py-2 mx-1 rounded-sm text-sm"
            onClick={handleCancelClick}
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;




