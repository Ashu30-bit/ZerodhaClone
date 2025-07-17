import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: "top",
      labels: {
        color: "#374151", // Tailwind gray-700
        font: {
          size: 14,
        },
      },
    },
    title: {
      display: true,
      text: "Holdings",
      color: "#1f2937", // Tailwind gray-800
      font: {
        size: 18,
      },
    },
  },
  scales: {
    x: {
      ticks: {
        color: "#4b5563", // Tailwind gray-600
      },
      grid: {
        color: "#e5e7eb", // Tailwind gray-200
      },
    },
    y: {
      ticks: {
        color: "#4b5563", // Tailwind gray-600
      },
      grid: {
        color: "#e5e7eb", // Tailwind gray-200
      },
    },
  },
};

export function VerticalGraph({ data }) {
  return (
    <div className="row mt-4">
      <div className="col w-full bg-white p-4 rounded-lg shadow border border-gray-200">
        <Bar options={options} data={data} />
      </div>
    </div>
  );
}

