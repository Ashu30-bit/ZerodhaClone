import React from "react";
import { Link } from "react-router-dom";

export default function Orders() {
  return (
    <div className="w-full h-[90vh] flex items-center justify-center">
      <div className="flex flex-col items-center justify-center text-center">
        <p className="mt-6 text-gray-500 text-lg font-light">
          You haven't placed any orders today
        </p>
        <Link
          to="/"
          className="mt-4 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-500 text-sm"
        >
          Get started
        </Link>
      </div>
    </div>
  );
}



