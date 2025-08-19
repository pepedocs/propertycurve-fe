import React from 'react';
import './TopNavigation.css';
import logo from '../assets/logo.png';

interface User {
  name: string;
  email: string;
}

interface TopNavigationProps {
  title: string;
  subtitle?: string;
  onHomeClick?: () => void;
  onDocumentationClick?: () => void;
  user?: User;
  onLogout?: () => void;
}

export const TopNavigation: React.FC<TopNavigationProps> = ({ title, subtitle, onHomeClick, onDocumentationClick, user, onLogout }) => {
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
          
          {(onDocumentationClick || user) && (
            <div className="nav-actions">
              {onDocumentationClick && (
                <button className="nav-docs-btn" onClick={onDocumentationClick}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18,20H6V4H13V9H18V20Z" fill="currentColor"/>
                  </svg>
                  <span>Documentation</span>
                </button>
              )}
              
              {user && (
                <div className="user-section">
                  <div className="user-info">
                    <span className="user-name">{user.name}</span>
                    <span className="user-email">{user.email}</span>
                  </div>
                  {onLogout && (
                    <button className="logout-btn" onClick={onLogout}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16,17V14H9V10H16V7L21,12L16,17M14,2A2,2 0 0,1 16,4V6H14V4H5V20H14V18H16V20A2,2 0 0,1 14,22H5A2,2 0 0,1 3,20V4A2,2 0 0,1 5,2H14Z" fill="currentColor"/>
                      </svg>
                      <span>Logout</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
