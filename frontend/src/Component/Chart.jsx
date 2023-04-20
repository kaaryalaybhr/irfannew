// import { render } from "@testing-library/react";
// import React from "react";
// import ReactApexChart from "apexcharts";
// import { ReactDOM } from "react";


// class ApexChart extends React.Component {
//     constructor(props) {
//       super(props);

//       this.state = {
      
//         series: [{
//           name: 'Net Profit',
//           data: [44, 55, 57, 56, 61, 58, 63, 60, 66]
//         }, {
//           name: 'Revenue',
//           data: [76, 85, 101, 98, 87, 105, 91, 114, 94]
//         }, {
//           name: 'Free Cash Flow',
//           data: [35, 41, 36, 26, 45, 48, 52, 53, 41]
//         }],
//         options: {
//           chart: {
//             type: 'bar',
//             height: 350
//           },
//           plotOptions: {
//             bar: {
//               horizontal: false,
//               columnWidth: '55%',
//               endingShape: 'rounded'
//             },
//           },
//           dataLabels: {
//             enabled: false
//           },
//           stroke: {
//             show: true,
//             width: 2,
//             colors: ['transparent']
//           },
//           xaxis: {
//             categories: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
//           },
//           yaxis: {
//             title: {
//               text: '$ (thousands)'
//             }
//           },
//           fill: {
//             opacity: 1
//           },
//           tooltip: {
//             y: {
//               formatter: function (val) {
//                 return "$ " + val + " thousands"
//               }
//             }
//           }
//         },
      
      
//       };
//     }

  

//     render() {
//       return (
//             <div id="chart">
//             <ReactApexChart options={this.state.options} series={this.state.series} type="bar" height={350} />
//             </div>
//       );
//     }
//   }

//   const domContainer = document.querySelector();
//   ReactDOM.render(React.createElement(ApexChart), domContainer);

//   export default render();
import React from "react";
import { Bar } from "react-chartjs-2";

const Chart = () => {
  const barChartData = {
    labels: ["October", "November", "December"],
    datasets: [
      {
        data: [8137119, 9431691, 10266674],
        label: "Infected People",
        borderColor: "#3333ff",
        backgroundColor: "rgba(0, 0, 255, 0.5)",
        fill: true
      },
      {
        data: [1216410, 1371390, 1477380],
        label: "Deaths People",
        borderColor: "#ff3333",
        backgroundColor: "rgba(255, 0, 0, 0.5)",
        fill: true
      }
    ]
  };

  const barChart = (
    <Bar
      type="bar"
      width={130}
      height={50}
      options={{
        title: {
          display: true,
          text: "COVID-19 Cases of Last 3 Months",
          fontSize: 15
        },
        legend: {
          display: true, //Is the legend shown?
          position: "top" //Position of the legend.
        }
      }}
      data={barChartData}
    />
  );
  return barChart;
};

export default Chart;