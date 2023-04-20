import React from "react";
import { Chart } from "react-google-charts";

export const data = [
  ["Task", "Hours per Day"],
  ["BHR CODE", 11],
  ["MYNTRA", 2],
  ["AMAZON", 2],
  ["ZOHO", 7],
];

export const options = {
  is3D: true,
};

function Pie() {
  return (
    <Chart
      chartType="PieChart"
      data={data}
      options={options}
      width={"100%"}
      height={"400px"}
    />
  );
}
export default Pie;