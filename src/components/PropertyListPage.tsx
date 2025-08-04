import React from 'react';
import './PropertyListPage.css';
import { Property } from '../types';
import { TopNavigation } from './TopNavigation';

interface PropertyListPageProps {
  properties: Property[];
  onAddProperty: () => void;
  onEditProperty: (index: number) => void;
  onDeleteProperty: (index: number) => void;
  onRunAnalysis: () => void;
  onHomeClick?: () => void;
}

export const PropertyListPage: React.FC<PropertyListPageProps> = ({
  properties,
  onAddProperty,
  onEditProperty,
  onDeleteProperty,
  onRunAnalysis,
  onHomeClick,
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
                Add Property
              </button>
              <button className="action-btn action-btn-accent" onClick={onRunAnalysis}>
                Run Analysis
              </button>
            </div>
          </div>
        </div>

        <div className="management-content">
          {properties.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🏠</div>
              <h3>No properties yet</h3>
              <p>Add your first investment property to get started with analysis</p>
              <button className="empty-add-btn" onClick={onAddProperty}>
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
                        Edit
                      </button>
                      <button 
                        className="row-action-btn row-action-delete"
                        onClick={() => onDeleteProperty(index)}
                      >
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
