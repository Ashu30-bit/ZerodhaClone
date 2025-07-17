import React, { useState, useEffect } from "react";
import axios from "axios";
import { VerticalGraph } from "./VerticalGraph";

export default function Holdings() {
  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3002/allHoldings").then((res) => {
      setAllHoldings(res.data);
    });
  }, []);

  const labels = allHoldings.map((stock) => stock.name);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr >
              <th className="p-5">Instrument</th>
              <th className="p-5">Qty.</th>
              <th className="p-5">Avg. cost</th>
              <th className="p-5">LTP</th>
              <th className="p-5">Cur. val</th>
              <th className="p-5">P&L</th>
              <th className="p-5">Net chg.</th>
              <th className="p-5">Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {allHoldings.map((stock, index) => {
              const curValue = stock.price * stock.qty;
              const isProfit = curValue - stock.avg * stock.qty >= 0.0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={index}>
                  <td className="p-5">{stock.name}</td>
                  <td className="p-5">{stock.qty}</td>
                  <td className="p-5">{stock.avg.toFixed(2)}</td>
                  <td className="p-5">{stock.price.toFixed(2)}</td>
                  <td className="p-5">{curValue.toFixed(2)}</td>
                  <td className="p-5">
                    {(curValue - stock.avg * stock.qty).toFixed(2)}
                  </td>
                  <td className="p-5">{stock.net}</td>
                  <td className="p-5">{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row p-5 ">
        <div className="col p-5">
          <h5>
            29,875.<span>55</span>
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col p-5">
          <h5>
            31,428.<span>95</span>
          </h5>
          <p>Current value</p>
        </div>
        <div className="col p-5">
          <h5>1,553.40 (+5.20%)</h5>
          <p>P&L</p>
        </div>
      </div>

      <VerticalGraph data={data} />
    </>
  );
}



