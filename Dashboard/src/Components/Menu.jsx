import React, { useState } from "react";
import { Link } from "react-router-dom";




export default function Menu() {
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleMenuClick = (index) => {
    setSelectedMenu(index);
  };

  const handleProfileClick = () => {
    setIsProfileDropdownOpen(!isProfileDropdownOpen);
  };

  return (
    <div className="  text-black  w-280 flex justify-between items-center">
      {/* Left - Logo and Menus (50% width) */}

      <div className="flex items-center  gap-6">
        
        <img src="logo.png" alt="Logo" className="w-10 h-10" />

        <ul className="flex flex-wrap gap-4">
          {["Dashboard", "Orders", "Holdings", "Positions", "Funds", "Apps"].map(
            (text, index) => (
              <li key={index}>
                <Link
                  to={index === 0 ? "/" : `/${text}`}
                  onClick={() => handleMenuClick(index)}
                        className={`text-sm px-3 py-2 rounded-md hover:text-orange-300 ${
                                     selectedMenu === index ? " font-semibold" : ""
                  }`}
                >
                  {text}
                </Link>
              </li>
            )
          )}
        </ul>
      </div>

      {/* Right - Profile */}
      <div className="flex items-center space-x-2 cursor-pointer" onClick={handleProfileClick}>

        <div className="bg-blue-500 rounded-full w-8 h-8 flex items-center justify-center font-bold  hover:bg-orange-300">
          ZU
        </div>

        <p className="text-sm  hover:text-orange-300">USERID</p>
      </div>
    </div>
  );
}








