import React from "react";

import Menu from "./Menu";

export default function TopBar() {
  return (
    <div className="flex justify-between items-center bg-gray-100 p-10 py-4 border-b shadow-md">
      <div className="flex gap-9">
        <div className="flex flex-col items-start p-5">
          <p className="text-sm font-medium text-gray-700">NIFTY 50</p>
          <p className="text-lg font-semibold text-green-600">100.2</p>
          <p className="text-xs text-green-500">+0.55%</p>
        </div>
        <div className="flex flex-col items-start p-5">
          <p className="text-sm font-medium text-gray-700">SENSEX</p>
          <p className="text-lg font-semibold text-green-600">100.2</p>
          <p className="text-xs text-green-500">+0.47%</p>
        </div>
      </div>

<div>
   <Menu />
</div>
     
    </div>
  );
}




