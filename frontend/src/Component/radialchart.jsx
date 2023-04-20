import React from 'react';
import { RadialBarChart, RadialBar, Legend, Tooltip } from 'recharts';

const data = [
  { name: 'Sector 1', value: 40, fill: '#003666' },
  { name: 'Sector 2', value: 40, fill: '#E0791B' },
  { name: 'Sector 3', value: 40, fill: 'red' },
  { name: 'Sector 4', value: 40, fill: 'yellow' },
];

function MultiRadialChart() {
  const legendStyle = {
    color: '#fff',
    marginTop:'1rem',
    fontSize: '14px',
    fontWeight: 500,
    padding: '10px',
    borderRadius: '5px',
  };

  const customTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div style={{ background: 'rgba(255, 255, 255, 0.9)', padding: '10px' }}>
          <p style={{ color: '#000', marginBottom: '5px' }}>
            {`${payload[0].name}: ${payload[0].value}`}
          </p>
        </div>
      );
    }

    return null;
  };

  return (
    <RadialBarChart
      width={400}
      height={330}
      innerRadius="10%"
      outerRadius="80%"
      data={data}
      startAngle={90}
      endAngle={-270}
      margin={{ top: 60, right: 20, bottom: 20, left: 30 }}
    >
      <RadialBar
        minAngle={15}
        label={{ fill: '#fff', position: 'insideStart' }}
        background
        clockWise
        dataKey="value"
      />
        <Legend
            iconSize={16}
            layout="vertical"
            verticalAlign="left"
            align="right"
            wrapperStyle={legendStyle}
        />
      
      
      <Tooltip cursor={{ fill: '#eee' }} content={customTooltip} />
    </RadialBarChart>
  );
}

export default MultiRadialChart;
