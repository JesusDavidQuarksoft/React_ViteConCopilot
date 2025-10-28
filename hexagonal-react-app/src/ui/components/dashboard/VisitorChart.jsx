import React from 'react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from 'recharts';
import './VisitorChart.css';

const VisitorChart = () => {
  const data = [
    { month: 'Jan', visitors: 250 },
    { month: 'Feb', visitors: 350 },
    { month: 'Mar', visitors: 280 },
    { month: 'Apr', visitors: 400 },
    { month: 'May', visitors: 320 },
    { month: 'Jun', visitors: 460 },
    { month: 'Jul', visitors: 380 },
    { month: 'Aug', visitors: 440 },
    { month: 'Sep', visitors: 360 },
    { month: 'Oct', visitors: 420 },
    { month: 'Nov', visitors: 340 },
    { month: 'Dec', visitors: 380 },
  ];

  return (
    <div className="visitor-chart-container">
      <div className="visitor-chart-header">
        <h3 className="visitor-chart-title">Visitor Insights</h3>
      </div>
      
      <ResponsiveContainer width="100%" height={163}>
        <AreaChart 
          data={data} 
          margin={{ top: 10, right: 10, bottom: 5, left: 0 }}
        >
          <defs>
            <linearGradient id="visitorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A9DFD8" stopOpacity={1} />
              <stop offset="100%" stopColor="#A9DFD8" stopOpacity={0.01} />
            </linearGradient>
          </defs>
          
          <CartesianGrid 
            strokeDasharray="0" 
            stroke="rgba(255, 255, 255, 0.06)" 
            vertical={false}
          />
          
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            tick={{ 
              fill: '#FFFFFF', 
              fontSize: 10, 
              fontFamily: 'Inter', 
              fontWeight: 600 
            }}
            dy={10}
          />
          
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ 
              fill: '#FFFFFF', 
              fontSize: 10, 
              fontFamily: 'Inter', 
              fontWeight: 600 
            }}
            ticks={[0, 100, 200, 300, 400, 500]}
            dx={-10}
          />
          
          <Area 
            type="monotone" 
            dataKey="visitors" 
            stroke="#A9DFD8" 
            strokeWidth={3}
            fill="url(#visitorGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="visitor-chart-footer">
        <span className="visitor-chart-indicator"></span>
        <span className="visitor-chart-label">New Visitors</span>
      </div>
    </div>
  );
};

export default VisitorChart;
