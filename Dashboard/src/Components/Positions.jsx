import React ,{useState, useEffect} from "react";
import axios from "axios";
import { positions } from "../data/data";

export default function Positions() {

  const[allPositions , setAllPositions] = useState([]);
  useEffect(()=>{
    axios.get("http://localhost:3002/allPositions").then((res)=>{
      setAllPositions(req.data);
    })
  })
  return (
    <>
      <h3 className="text-xl font-semibold mb-4">
        Positions ({positions.length})
      </h3>

      <div className=" ">
        <table className="min-w-full text-sm text-left border border-gray-200">
          <thead className="bg-gray-100 text-gray-700 font-semibold">
            <tr>
              <th className="p-3 border-b">Product</th>
              <th className="p-3 border-b">Instrument</th>
              <th className="p-3 border-b">Qty.</th>
              <th className="p-3 border-b">Avg.</th>
              <th className="p-3 border-b">LTP</th>
              <th className="p-3 border-b">P&amp;L</th>
              <th className="p-3 border-b">Chg.</th>
            </tr>
          </thead>
          <tbody>
            {positions.map((stock, index) => {
              const curValue = stock.price * stock.qty;
              const isProfit = curValue - stock.avg * stock.qty >= 0.0;

              return (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="p-3">{stock.product}</td>
                  <td className="p-3">{stock.name}</td>
                  <td className="p-3">{stock.qty}</td>
                  <td className="p-3">{stock.avg.toFixed(2)}</td>
                  <td className="p-3">{stock.price.toFixed(2)}</td>

                  <td className={`p-3 font-medium ${ isProfit ? "text-green-600" : "text-red-600"}`}>
                    {(curValue - stock.avg * stock.qty).toFixed(2)}
                  </td>

                  <td className={`p-3 font-medium ${stock.isLoss ? "text-red-600" : "text-green-600"}`}>
                    {stock.day}
                  </td>
                  
                </tr>
              );
            })}
           </tbody>
        </table>
      </div>
    </>
  );
}



