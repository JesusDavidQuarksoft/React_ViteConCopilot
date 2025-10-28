import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import './LevelChart.css';

const LevelChart = () => {
  const data = [
    { name: 'Jan', volume: 44, service: 87 },
    { name: 'Feb', volume: 55, service: 107 },
    { name: 'Mar', volume: 36, service: 87 },
    { name: 'Apr', volume: 22, service: 79 },
    { name: 'May', volume: 32, service: 61 },
    { name: 'Jun', volume: 44, service: 66 },
  ];

  const CustomBar = (props) => {
    const { x, y, width, height, fill } = props;
    const radius = 4;
    
    return (
      <g>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill="#2B2B36"
          rx={radius}
          ry={radius}
        />
        <rect
          x={x}
          y={y + height - (height * props.payload.volume / 107)}
          width={width}
          height={height * props.payload.volume / 107}
          fill="#A9DFD8"
          rx={radius}
          ry={radius}
        />
      </g>
    );
  };

  return (
    <div className="level-chart-container">
      <div className="level-chart-header">
        <h3 className="level-chart-title">Level</h3>
      </div>
      <ResponsiveContainer width="100%" height={120}>
        <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#FFFFFF', fontSize: 10, fontFamily: 'Inter', fontWeight: 600 }}
          />
          <Bar 
            dataKey="service" 
            shape={<CustomBar />}
            barSize={13}
          />
        </BarChart>
      </ResponsiveContainer>
      <div className="level-chart-footer">
        <div className="level-chart-legend">
          <span className="level-chart-indicator volume"></span>
          <span className="level-chart-label">Volume</span>
        </div>
        <div className="level-chart-divider"></div>
        <div className="level-chart-legend">
          <span className="level-chart-indicator service"></span>
          <span className="level-chart-label">Service</span>
        </div>
      </div>
    </div>
  );
};

export default LevelChart;
