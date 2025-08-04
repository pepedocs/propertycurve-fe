import React from 'react';
import { Property, SimulationParams } from '../types';
import './PropertyEditPage.css';
import { TopNavigation } from './TopNavigation';

interface PropertyEditPageProps {
  property: Property;
  onSave: (property: Property) => void;
  onCancel: () => void;
  params: SimulationParams;
  onParamsChange: (params: SimulationParams) => void;
  onRunAnalysis: () => void;
  onHomeClick?: () => void;
}

export const PropertyEditPage: React.FC<PropertyEditPageProps> = ({
  property,
  onSave,
  onCancel,
  params,
  onParamsChange,
  onRunAnalysis,
  onHomeClick,
}) => {
  const [editedProperty, setEditedProperty] = React.useState<Property>(property);

  const handleChange = (field: keyof Property, value: string | number) => {
    setEditedProperty(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    onSave(editedProperty);
  };

  return (
    <div className="property-edit-page">
      <TopNavigation 
        title=""
        subtitle=""
        onHomeClick={onHomeClick}
      />

      <div className="edit-content">
        <div className="property-form">
          <h2>🏠 Property Details</h2>
          
          <div className="form-grid">
            <div className="form-group">
              <label>Property Name</label>
              <input
                type="text"
                value={editedProperty.name}
                onChange={(e) => handleChange('name', e.target.value)}
              />
            </div>
            
            <div className="form-group">
              <label>Purchase Price</label>
              <input
                type="number"
                value={editedProperty.purchasePrice}
                onChange={(e) => handleChange('purchasePrice', Number(e.target.value))}
              />
            </div>
            
            <div className="form-group">
              <label>Loan Amount</label>
              <input
                type="number"
                value={editedProperty.loanAmount}
                onChange={(e) => handleChange('loanAmount', Number(e.target.value))}
              />
            </div>
            
            <div className="form-group">
              <label>Interest Rate %</label>
              <input
                type="number"
                step="0.01"
                value={(editedProperty.interestRate * 100).toFixed(2)}
                onChange={(e) => handleChange('interestRate', Number(e.target.value) / 100)}
              />
            </div>
            
            <div className="form-group">
              <label>Weekly Rent</label>
              <input
                type="number"
                value={editedProperty.weeklyRent}
                onChange={(e) => handleChange('weeklyRent', Number(e.target.value))}
              />
            </div>
            
            <div className="form-group">
              <label>Annual Expenses</label>
              <input
                type="number"
                value={editedProperty.annualExpenses}
                onChange={(e) => handleChange('annualExpenses', Number(e.target.value))}
              />
            </div>
          </div>
        </div>

        <div className="params-form">
          <h2>📊 Analysis Parameters</h2>
          
          <div className="params-grid">
            <div className="form-group">
              <label>Analysis Period (Years)</label>
              <input
                type="number"
                min="1"
                max="50"
                value={params.years}
                onChange={(e) => onParamsChange({ ...params, years: Number(e.target.value) })}
              />
            </div>
            
            <div className="form-group">
              <label>Rent Growth Rate %</label>
              <input
                type="number"
                step="0.01"
                value={(params.rentGrowthRate * 100).toFixed(2)}
                onChange={(e) => onParamsChange({ ...params, rentGrowthRate: Number(e.target.value) / 100 })}
              />
            </div>
            
            <div className="form-group">
              <label>Property Growth Rate %</label>
              <input
                type="number"
                step="0.01"
                value={(params.propertyGrowthRate * 100).toFixed(2)}
                onChange={(e) => onParamsChange({ ...params, propertyGrowthRate: Number(e.target.value) / 100 })}
              />
            </div>
            
            <div className="form-group">
              <label>Marginal Tax Rate %</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="50"
                value={(params.marginalTaxRate * 100).toFixed(2)}
                onChange={(e) => onParamsChange({ ...params, marginalTaxRate: Number(e.target.value) / 100 })}
              />
            </div>
            
            <div className="form-group">
              <label>Interest Rate Shock % (Optional)</label>
              <input
                type="number"
                step="0.01"
                value={params.interestRateShock ? (params.interestRateShock * 100).toFixed(2) : ''}
                onChange={(e) => onParamsChange({ 
                  ...params, 
                  interestRateShock: e.target.value ? Number(e.target.value) / 100 : undefined 
                })}
                placeholder="e.g. 2.0"
              />
            </div>
            
            <div className="form-group">
              <label>Shock Year (Optional)</label>
              <input
                type="number"
                min="1"
                max={params.years}
                value={params.shockYear || ''}
                onChange={(e) => onParamsChange({ 
                  ...params, 
                  shockYear: e.target.value ? Number(e.target.value) : undefined 
                })}
                placeholder="e.g. 5"
              />
            </div>
          </div>
        </div>

        <div className="actions">
          <button onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
          <button onClick={handleSave} className="save-btn">
            Save Property
          </button>
          <button onClick={onRunAnalysis} className="analyze-btn">
            Save & Analyze
          </button>
        </div>
      </div>
    </div>
  );
};
