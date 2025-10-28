import React from 'react';
import './TopProducts.css';

const TopProducts = () => {
  const products = [
    {
      rank: '01',
      name: 'Home Decore Range',
      percentage: 45,
      color: '#FEB85A', // Orange
      label: '45%'
    },
    {
      rank: '02',
      name: 'Disney Princess Dress',
      percentage: 62, // 17% de 164 total
      color: '#A9DFD8', // Teal
      label: '17%'
    },
    {
      rank: '03',
      name: 'Bathroom Essentials',
      percentage: 50, // 19% de 164 total
      color: '#20AEF3', // Blue
      label: '19%'
    },
    {
      rank: '04',
      name: 'Apple Smartwatch',
      percentage: 30.5, // 29% de 164 total
      color: '#F2C8ED', // Pink
      label: '29%'
    }
  ];

  return (
    <div className="top-products">
      <h3 className="top-products-title">Top Products</h3>
      
      <div className="products-list">
        {/* Header */}
        <div className="product-header">
          <span className="header-rank">#</span>
          <span className="header-name">Name</span>
          <span className="header-popularity">Popularity</span>
          <span className="header-sales">Sales</span>
        </div>

        {/* Products */}
        {products.map((product, index) => (
          <div key={index} className="product-row">
            <span className="product-rank">{product.rank}</span>
            <span className="product-name">{product.name}</span>
            
            <div className="product-progress">
              <div className="progress-bar-bg">
                <div 
                  className="progress-bar-fill"
                  style={{ 
                    width: `${product.percentage}%`,
                    backgroundColor: product.color
                  }}
                />
              </div>
            </div>

            <div className="product-badge" style={{ borderColor: product.color }}>
              <span style={{ color: product.color }}>{product.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProducts;
