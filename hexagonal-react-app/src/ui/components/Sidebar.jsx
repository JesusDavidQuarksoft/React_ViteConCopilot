import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

/**
 * Componente Sidebar - Menú lateral de navegación
 * Diseño basado en especificaciones de Figma
 * @returns {JSX.Element} Sidebar del dashboard
 */
const Sidebar = () => {
  // Lista de elementos del menú en el orden exacto del diseño de Figma
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      path: '/',
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 7.5C1 7.5 3 3.5 7 3.5C11 3.5 13 7.5 13 7.5C13 7.5 11 11.5 7 11.5C3 11.5 1 7.5 1 7.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round"/>
          <circle cx="7" cy="7.5" r="2" fill="currentColor"/>
        </svg>
      )
    },
    {
      id: 'profile',
      label: 'Profile',
      path: '/profile',
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="7" cy="4.5" r="2.5" fill="currentColor"/>
          <path d="M2 12.5C2 10 4 8.5 7 8.5C10 8.5 12 10 12 12.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      id: 'leaderboard',
      label: 'Leaderboard',
      path: '/leaderboard',
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 2L8.5 5.5L12 6L9.5 8.5L10 12L7 10L4 12L4.5 8.5L2 6L5.5 5.5L7 2Z" fill="currentColor" strokeWidth="0.65"/>
        </svg>
      )
    },
    {
      id: 'order',
      label: 'Order',
      path: '/order',
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="3" width="10" height="9" rx="1" fill="currentColor"/>
          <line x1="2" y1="5.5" x2="12" y2="5.5" stroke="white" strokeWidth="0.5"/>
        </svg>
      )
    },
    {
      id: 'product',
      label: 'Product',
      path: '/product',
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M2 4L7 2L12 4V10L7 12L2 10V4Z" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" strokeLinecap="round"/>
          <path d="M7 2V7M2 4.5L7 7L12 4.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      id: 'sales-report',
      label: 'Sales Report',
      path: '/sales-report',
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="2" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="0.5" fill="currentColor"/>
          <path d="M3 6L6 9L11 4" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      id: 'message',
      label: 'Message',
      path: '/message',
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="3" width="10" height="7" rx="1" fill="currentColor"/>
          <path d="M2 4L7 7.5L12 4" stroke="white" strokeWidth="1" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      id: 'settings',
      label: 'Settings',
      path: '/settings',
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
          <circle cx="7" cy="7" r="2" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/>
          <line x1="7" y1="2" x2="7" y2="3" stroke="currentColor" strokeWidth="1.2"/>
          <line x1="7" y1="11" x2="7" y2="12" stroke="currentColor" strokeWidth="1.2"/>
          <line x1="2" y1="7" x2="3" y2="7" stroke="currentColor" strokeWidth="1.2"/>
          <line x1="11" y1="7" x2="12" y2="7" stroke="currentColor" strokeWidth="1.2"/>
        </svg>
      )
    },
    {
      id: 'favourite',
      label: 'Favourite',
      path: '/favourite',
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 3C7 3 5 1 3 2.5C1 4 2 6.5 7 11C12 6.5 13 4 11 2.5C9 1 7 3 7 3Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      id: 'history',
      label: 'History',
      path: '/history',
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.2" fill="currentColor"/>
          <path d="M7 4V7H10" stroke="white" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      )
    },
    {
      id: 'signout',
      label: 'Signout',
      path: '/logout',
      icon: (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5 12H3C2.44772 12 2 11.5523 2 11V3C2 2.44772 2.44772 2 3 2H5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 10L12 7L9 4M12 7H5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => 
              `sidebar-item ${isActive ? 'sidebar-item--active' : ''} ${
                index === menuItems.length - 1 ? 'sidebar-item--signout' : ''
              }`
            }
          >
            <span className="sidebar-item__icon">{item.icon}</span>
            <span className="sidebar-item__label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
