import React, { useState, useContext } from "react";
import axios from "axios";
import GeneralContext from "./GeneralContext";
import { Tooltip, Grow } from "@mui/material";
import {
  BarChartOutlined,
  KeyboardArrowDown,
  KeyboardArrowUp,
  MoreHoriz,
} from "@mui/icons-material";
import { watchlist } from "../data/data";
import  DoughnutChart  from "./DoughnutChart";

const labels = watchlist.map((subArray) => subArray["name"]);

const WatchList = () => {
  const data = {
    labels,
    datasets: [
      {
        label: "Price",
        data: watchlist.map((stock) => stock.price),
        backgroundColor: [
          "rgba(255, 99, 132, 0.5)",
          "rgba(54, 162, 235, 0.5)",
          "rgba(255, 206, 86, 0.5)",
          "rgba(75, 192, 192, 0.5)",
          "rgba(153, 102, 255, 0.5)",
          "rgba(255, 159, 64, 0.5)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="p-4">
      <div className="flex items-center mt-90 p-15">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="flex-1 border rounded"
        />
        <span className="ml-2 text-sm text-gray-500 pl-5">{watchlist.length} / 50</span>
      </div>

      <ul className="space-y-2">
        {watchlist.map((stock, index) => {
          return <WatchListItem stock={stock} key={index} />;
        })}
      </ul>

      <div className="mt-20">
        <DoughnutChart data={data} />
      </div>
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [showWatchlistActions, setShowWatchlistActions] = useState(false);

  return (
    <li
      onMouseEnter={() => setShowWatchlistActions(true)}
      onMouseLeave={() => setShowWatchlistActions(false)}
      className="bg-white p-3 rounded shadow hover:shadow-md transition"
    >
      <div className="flex justify-between items-center">
        <p className={stock.isDown ? "text-red-600" : "text-green-600"}>{stock.name}</p>

        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600 ">{stock.percent}</span>
          {stock.isDown ? (<KeyboardArrowDown className="text-red-600" />) : ( <KeyboardArrowUp className="text-green-600" />)}
          <span className="font-medium">{stock.price}</span>
        </div>

      </div>
      {showWatchlistActions && <WatchListActions uid={stock.name} />}
    </li>
  );
};

const WatchListActions = ({ uid }) => {
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };

  return (
    <div className="mt-2 flex space-x-2">
      <Tooltip
        title="Buy (B)"
        placement="top"
        arrow
        TransitionComponent={Grow}
        onClick={handleBuyClick}
      >
        <button className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm">Buy</button>
      </Tooltip>

      <Tooltip
        title="Sell (S)"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm">Sell</button>
      </Tooltip>

      <Tooltip
        title="Analytics (A)"
        placement="top"
        arrow
        TransitionComponent={Grow}
      >
        <button className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded text-sm">
          <BarChartOutlined className="text-gray-700" />
        </button>
      </Tooltip>

      <Tooltip title="More" placement="top" arrow TransitionComponent={Grow}>
        <button className="bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded text-sm">
          <MoreHoriz className="text-gray-700" />
        </button>
      </Tooltip>
      
    </div>
  );
};



