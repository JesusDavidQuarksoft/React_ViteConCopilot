import React from 'react';
import './StatCard.css';

const StatCard = ({ icon, value, label, trend, color }) => {
  return (
    <div className="stat-card">
      <div className="stat-card-icon" style={{ backgroundColor: color }}>
        {icon}
      </div>
      <div className="stat-card-body">
        <div className="stat-card-value">{value}</div>
        <div className="stat-card-label">{label}</div>
        <div className="stat-card-trend" style={{ color }}>
          {trend}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
