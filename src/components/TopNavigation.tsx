import React from 'react';
import './TopNavigation.css';
import logo from '../assets/logo.png';

interface TopNavigationProps {
  title: string;
  subtitle?: string;
  onHomeClick?: () => void;
}

export const TopNavigation: React.FC<TopNavigationProps> = ({ title, subtitle, onHomeClick }) => {
  return (
    <nav className="top-navigation">
      <div className="nav-container">
        <div className="nav-brand" onClick={onHomeClick} style={{ cursor: onHomeClick ? 'pointer' : 'default' }}>
          <img src={logo} alt="PropertyCurve" className="nav-logo" />
          <div className="nav-brand-text">
            <h1 className="nav-title">PropertyCurve</h1>
          </div>
        </div>
        
        <div className="nav-content">
          <div className="nav-page-info">
            <h2 className="page-title">{title}</h2>
            {subtitle && <p className="page-subtitle">{subtitle}</p>}
          </div>
        </div>
      </div>
    </nav>
  );
};
