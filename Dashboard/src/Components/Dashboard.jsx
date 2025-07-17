import React from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";
import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import { GeneralContextProvider } from "./GeneralContext";

export default function Dashboard() {
  return (
    <div className="w-full h-[90vh] flex items-center box-border">
      <GeneralContextProvider>
        <WatchList />
      </GeneralContextProvider>
      <div className="flex-[0_0_68%] h-full box-border overflow-y-auto px-4 py-6">
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path="/Orders" element={<Orders />} />
          <Route path="/Holdings" element={<Holdings />} />
          <Route path="/Positions" element={<Positions />} />
          <Route path="/Funds" element={<Funds />} />
          <Route path="/Apps" element={<Apps />} />
        </Routes>
      </div>
    </div>
  );
}


