import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import './CustomerChart.css';

const CustomerChart = () => {
  // Datos basados en el gráfico de Figma
  const data = [
    { month: 'Jan', lastMonth: 300, thisMonth: 250 },
    { month: 'Feb', lastMonth: 280, thisMonth: 220 },
    { month: 'Mar', lastMonth: 250, thisMonth: 180 },
    { month: 'Apr', lastMonth: 280, thisMonth: 400 },
    { month: 'May', lastMonth: 350, thisMonth: 420 },
    { month: 'Jun', lastMonth: 300, thisMonth: 430 },
    { month: 'Jul', lastMonth: 320, thisMonth: 350 },
    { month: 'Aug', lastMonth: 400, thisMonth: 280 },
    { month: 'Sep', lastMonth: 380, thisMonth: 380 },
    { month: 'Oct', lastMonth: 350, thisMonth: 350 },
    { month: 'Nov', lastMonth: 420, thisMonth: 200 },
    { month: 'Dec', lastMonth: 450, thisMonth: 180 }
  ];

  return (
    <div className="customer-chart">
      <h3 className="customer-chart-title">Customer Fulfilment</h3>
      
      <ResponsiveContainer width="100%" height={163}>
        <AreaChart
          data={data}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            {/* Gradiente para Last Month (teal) */}
            <linearGradient id="colorLastMonth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#A9DFD8" stopOpacity={1}/>
              <stop offset="95%" stopColor="#A9DFD8" stopOpacity={0.01}/>
            </linearGradient>
            
            {/* Gradiente para This Month (pink) */}
            <linearGradient id="colorThisMonth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F2C8ED" stopOpacity={1}/>
              <stop offset="95%" stopColor="#F2C8ED" stopOpacity={0.01}/>
            </linearGradient>
          </defs>
          
          <CartesianGrid strokeDasharray="0" stroke="#2B2B36" vertical={false} />
          
          <XAxis 
            dataKey="month"
            stroke="#FFFFFF"
            tick={{ fill: '#FFFFFF', fontSize: 10, fontFamily: 'Inter', fontWeight: 600 }}
            axisLine={false}
            tickLine={false}
          />
          
          <YAxis 
            stroke="#FFFFFF"
            tick={{ fill: '#FFFFFF', fontSize: 10, fontFamily: 'Inter', fontWeight: 600 }}
            axisLine={false}
            tickLine={false}
            ticks={[0, 100, 200, 300, 400, 500]}
          />
          
          {/* This Month (pink) - dibujado primero para estar detrás */}
          <Area 
            type="monotone" 
            dataKey="thisMonth" 
            stroke="#F2C8ED" 
            strokeWidth={3}
            fill="url(#colorThisMonth)"
          />
          
          {/* Last Month (teal) - dibujado segundo para estar adelante */}
          <Area 
            type="monotone" 
            dataKey="lastMonth" 
            stroke="#A9DFD8" 
            strokeWidth={3}
            fill="url(#colorLastMonth)"
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="customer-chart-legend">
        <div className="legend-separator" />
        
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-dot legend-dot-teal" />
            <span className="legend-label">Last Month</span>
            <span className="legend-value">$4,087</span>
          </div>
          
          <div className="legend-separator-vertical" />
          
          <div className="legend-item">
            <div className="legend-dot legend-dot-pink" />
            <span className="legend-label">This Month</span>
            <span className="legend-value">$5,506</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerChart;
