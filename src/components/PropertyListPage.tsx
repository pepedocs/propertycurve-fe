import React from 'react';
import './PropertyListPage.css';
import { Property } from '../types';
import { TopNavigation } from './TopNavigation';

interface User {
  name: string;
  email: string;
}

interface PropertyListPageProps {
  properties: Property[];
  onAddProperty: () => void;
  onEditProperty: (index: number) => void;
  onDeleteProperty: (index: number) => void;
  onRunAnalysis: () => void;
  onHomeClick?: () => void;
  onDocumentationClick?: () => void;
  user?: User;
  onLogout?: () => void;
}

export const PropertyListPage: React.FC<PropertyListPageProps> = ({
  properties,
  onAddProperty,
  onEditProperty,
  onDeleteProperty,
  onRunAnalysis,
  onHomeClick,
  onDocumentationClick,
  user,
  onLogout
}) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (rate: number) => {
    return `${(rate * 100).toFixed(1)}%`;
  };

  return (
    <div className="property-list-page">
      <TopNavigation 
        title="" 
        subtitle=""
        onHomeClick={onHomeClick}
        onDocumentationClick={onDocumentationClick}
        user={user}
        onLogout={onLogout}
      />
      
      <div className="management-container">
        <div className="management-header">
          <div className="header-content">
            <div className="header-stats">
              <div className="stat-card">
                <div className="stat-value">{properties.length}</div>
                <div className="stat-label">Properties</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">
                  {formatCurrency(properties.reduce((sum, p) => sum + p.purchasePrice, 0))}
                </div>
                <div className="stat-label">Total Value</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">
                  {formatCurrency(properties.reduce((sum, p) => sum + p.weeklyRent * 52, 0))}
                </div>
                <div className="stat-label">Annual Rent</div>
              </div>
            </div>
            
            <div className="header-actions">
              <button className="action-btn action-btn-primary" onClick={onAddProperty}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill="currentColor"/>
                </svg>
                Add Property
              </button>
              <button className="action-btn action-btn-accent" onClick={onRunAnalysis}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" fill="currentColor"/>
                </svg>
                Run Analysis
              </button>
            </div>
          </div>
        </div>

        <div className="management-content">
          {properties.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill="#9e9e9e"/>
                </svg>
              </div>
              <h3>No properties yet</h3>
              <p>Add your first investment property to get started with analysis</p>
              <button className="empty-add-btn" onClick={onAddProperty}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill="currentColor"/>
                </svg>
                Add Your First Property
              </button>
            </div>
          ) : (
            <div className="properties-table">
              <div className="table-header">
                <div className="table-title">
                  <h3>Properties ({properties.length})</h3>
                </div>
              </div>
              
              <div className="table-content">
                {properties.map((property, index) => (
                  <div key={index} className="property-row">
                    <div className="property-info">
                      <div className="property-main">
                        <h4 className="property-name">{property.name}</h4>
                        <div className="property-details">
                          <span className="detail-item">
                            <span className="detail-label">Purchase:</span>
                            <span className="detail-value">{formatCurrency(property.purchasePrice)}</span>
                          </span>
                          <span className="detail-item">
                            <span className="detail-label">Loan:</span>
                            <span className="detail-value">{formatCurrency(property.loanAmount)}</span>
                          </span>
                          <span className="detail-item">
                            <span className="detail-label">Rate:</span>
                            <span className="detail-value">{formatPercentage(property.interestRate)}</span>
                          </span>
                        </div>
                      </div>
                      
                      <div className="property-metrics">
                        <div className="metric">
                          <div className="metric-value">{formatCurrency(property.weeklyRent * 52)}</div>
                          <div className="metric-label">Annual Rent</div>
                        </div>
                        <div className="metric">
                          <div className="metric-value">
                            {((property.weeklyRent * 52 / property.purchasePrice) * 100).toFixed(1)}%
                          </div>
                          <div className="metric-label">Yield</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="property-actions">
                      <button 
                        className="row-action-btn row-action-edit"
                        onClick={() => onEditProperty(index)}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="currentColor"/>
                        </svg>
                        Edit
                      </button>
                      <button 
                        className="row-action-btn row-action-delete"
                        onClick={() => onDeleteProperty(index)}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/>
                        </svg>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
