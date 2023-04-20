import React, { Component } from 'react'
import Chart from 'react-google-charts'
// import Calendar from './calender'
const LineData = [
  ['x', ' ', ' '],
  [0, 0, 0],
  [1, 10, 5],
  [2, 23, 15],
  [3, 17, 9],
  [4, 18, 10],
  [5, 9, 5],
  [6, 11, 3],
  [7, 27, 19],
]
const LineChartOptions = {
  hAxis: {
    title: '',
  },
  vAxis: {
    title: '',
  },
  series: {
    1: { curveType: 'function' },
  },
}
class MultiLineChart extends Component {
  render() {
    return (
      <div style={{marginTop:"-1rem"}} >
        <Chart
          width={'479px'}
          height={'210px'}
          chartType="LineChart"
          loader={<div>Loading Chart</div>}
          data={LineData}
          options={LineChartOptions}
          rootProps={{ 'data-testid': '2' }}
        />
      </div>
    )
  }
}
export default MultiLineChart