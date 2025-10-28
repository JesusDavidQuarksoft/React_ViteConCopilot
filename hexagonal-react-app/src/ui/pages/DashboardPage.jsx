import React from 'react';
import StatCard from '../components/dashboard/StatCard';
import LevelChart from '../components/dashboard/LevelChart';
import EarningsGauge from '../components/dashboard/EarningsGauge';
import VisitorChart from '../components/dashboard/VisitorChart';
import TopProducts from '../dashboard/TopProducts';
import CustomerChart from '../dashboard/CustomerChart';
import './DashboardPage.css';

const DashboardPage = () => {
  // Iconos SVG exactos de Figma
  const ShoppingBagIcon = () => (
    <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
      <path 
        d="M15.25 7.5V5.5C15.25 3.29086 13.4591 1.5 11.25 1.5H8.75C6.54086 1.5 4.75 3.29086 4.75 5.5V7.5M2.5 9.5L3.8 21.5C3.8 22.6046 4.69543 23.5 5.8 23.5H14.2C15.3046 23.5 16.2 22.6046 16.2 21.5L17.5 9.5M7 13V18" 
        stroke="#FEB85A" 
        strokeWidth="1.95" 
        strokeLinejoin="round"
      />
    </svg>
  );

  const FileIcon = () => (
    <svg width="18" height="23" viewBox="0 0 18 23" fill="none">
      <path 
        d="M10 1.5H4C2.89543 1.5 2 2.39543 2 3.5V19.5C2 20.6046 2.89543 21.5 4 21.5H14C15.1046 21.5 16 20.6046 16 19.5V7.5M10 1.5L16 7.5M10 1.5V7.5H16" 
        stroke="#A9DFD8" 
        strokeWidth="1.5" 
        strokeLinejoin="round"
      />
      <path 
        d="M6.5 10.5H13.5M6.5 14.5H13.5" 
        stroke="#A9DFD8" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );

  const BoxIcon = () => (
    <svg width="22" height="24" viewBox="0 0 22 24" fill="none">
      <path 
        d="M11 1.5L20 6.5V17.5L11 22.5L2 17.5V6.5L11 1.5Z" 
        fill="#F2C8ED"
      />
    </svg>
  );

  const UserIcon = () => (
    <svg width="21" height="22" viewBox="0 0 21 22" fill="none">
      <circle 
        cx="10.5" 
        cy="6.5" 
        r="5.5" 
        stroke="#20AEF3" 
        strokeWidth="1.5"
      />
      <path 
        d="M1.5 19.5C1.5 15.6340 4.6340 12.5 8.5 12.5H12.5C16.3660 12.5 19.5 15.6340 19.5 19.5" 
        stroke="#20AEF3" 
        strokeWidth="1.5" 
        strokeLinecap="round"
      />
    </svg>
  );

  return (
    <div className="dashboard-page">
      {/* FILA 1: Today's Sales (4 cards) + Level Chart */}
      <div className="dashboard-row-1">
        <div className="dashboard-section">
          <div className="dashboard-section-header">
            <h2 className="dashboard-section-title">Today's Sales</h2>
            <p className="dashboard-section-subtitle">Sales Summary</p>
          </div>
          
          <div className="dashboard-stats-grid">
            <StatCard 
              icon={<ShoppingBagIcon />}
              value="$5k"
              label="Total Sales"
              trend="+10% from yesterday"
              color="#FEB85A"
            />
            <StatCard 
              icon={<FileIcon />}
              value="500"
              label="Total Order"
              trend="+8% from yesterday"
              color="#A9DFD8"
            />
            <StatCard 
              icon={<BoxIcon />}
              value="9"
              label="Product Sold"
              trend="+2% from yesterday"
              color="#F2C8ED"
            />
            <StatCard 
              icon={<UserIcon />}
              value="12"
              label="New Customer"
              trend="+3% from yesterday"
              color="#20AEF3"
            />
          </div>
        </div>

        <LevelChart />
      </div>

      {/* FILA 2: Top Products + Customer Fulfilment */}
      <div className="dashboard-row-2">
        <TopProducts />
        <CustomerChart />
      </div>

      {/* FILA 3: Earnings + Visitor Insights */}
      <div className="dashboard-row-3">
        <EarningsGauge />
        <VisitorChart />
      </div>
    </div>
  );
};

export default DashboardPage;
