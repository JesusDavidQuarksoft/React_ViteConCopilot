import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import './EarningsGauge.css';

const EarningsGauge = () => {
  const percentage = 80;
  const data = [
    { name: 'Filled', value: percentage },
    { name: 'Empty', value: 100 - percentage }
  ];

  const COLORS = ['#A9DFD8', '#2B2B36'];

  return (
    <div className="earnings-gauge-container">
      <div className="earnings-gauge-header">
        <h3 className="earnings-gauge-title">Earnings</h3>
        <p className="earnings-gauge-subtitle">Total Expense</p>
      </div>
      
      <div className="earnings-gauge-chart">
        <ResponsiveContainer width={174} height={87}>
          <PieChart>
            <Pie
              data={data}
              cx={87}
              cy={87}
              startAngle={180}
              endAngle={0}
              innerRadius={57.5}
              outerRadius={87}
              paddingAngle={0}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div className="earnings-gauge-percentage">{percentage}%</div>
        <div className="earnings-gauge-indicator"></div>
      </div>

      <div className="earnings-gauge-footer">
        <div className="earnings-gauge-value">$6078.76</div>
        <p className="earnings-gauge-description">
          Profit is 48% More than last Month
        </p>
      </div>
    </div>
  );
};

export default EarningsGauge;
