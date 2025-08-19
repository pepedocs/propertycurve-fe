import React from 'react';
import { Property, SimulationParams } from '../types';
import './PropertyEditPage.css';
import { TopNavigation } from './TopNavigation';
import { InfoTooltip } from './InfoTooltip';

interface User {
  name: string;
  email: string;
}

interface PropertyEditPageProps {
  property: Property;
  onSave: (property: Property) => void;
  onCancel: () => void;
  params: SimulationParams;
  onParamsChange: (params: SimulationParams) => void;
  onRunAnalysis: () => void;
  onHomeClick?: () => void;
  onDocumentationClick?: () => void;
  user?: User;
  onLogout?: () => void;
}

export const PropertyEditPage: React.FC<PropertyEditPageProps> = ({
  property,
  onSave,
  onCancel,
  params,
  onParamsChange,
  onRunAnalysis,
  onHomeClick,
  onDocumentationClick,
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
        onDocumentationClick={onDocumentationClick}
      />

      <div className="edit-content">
        <div className="property-form">
          <div className="form-header">
            <h2>🏠 Property Details</h2>
            <p className="form-help">
              Need help understanding these fields? 
              <button 
                type="button" 
                className="docs-link" 
                onClick={onDocumentationClick}
              >
                View Documentation
              </button>
            </p>
          </div>
          
          <div className="form-grid">
            <div className="form-group">
              <div className="label-with-info">
                <label>Property Name</label>
                <InfoTooltip content="A descriptive name to identify this property in your portfolio" />
              </div>
              <input
                type="text"
                value={editedProperty.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="e.g., Sydney Investment Unit"
              />
            </div>
            
            <div className="form-group">
              <div className="label-with-info">
                <label>Purchase Price</label>
                <InfoTooltip content="Total property acquisition cost including stamp duty, legal fees, and other buying costs" />
              </div>
              <input
                type="number"
                value={editedProperty.purchasePrice}
                onChange={(e) => handleChange('purchasePrice', Number(e.target.value))}
                placeholder="800000"
              />
            </div>
            
            <div className="form-group">
              <div className="label-with-info">
                <label>Loan Amount</label>
                <InfoTooltip content="Initial mortgage balance - typically 80% of purchase price for investment properties" />
              </div>
              <input
                type="number"
                value={editedProperty.loanAmount}
                onChange={(e) => handleChange('loanAmount', Number(e.target.value))}
                placeholder="640000"
              />
            </div>
            
            <div className="form-group">
              <div className="label-with-info">
                <label>Interest Rate %</label>
                <InfoTooltip content="Annual interest rate on your investment loan - typically higher than owner-occupied rates" />
              </div>
              <input
                type="number"
                step="0.01"
                value={(editedProperty.interestRate * 100).toFixed(2)}
                onChange={(e) => handleChange('interestRate', Number(e.target.value) / 100)}
                placeholder="6.50"
              />
            </div>
            
            <div className="form-group">
              <div className="label-with-info">
                <label>Weekly Rent</label>
                <InfoTooltip content="Current weekly rental income - use market rent if property is vacant" />
              </div>
              <input
                type="number"
                value={editedProperty.weeklyRent}
                onChange={(e) => handleChange('weeklyRent', Number(e.target.value))}
                placeholder="650"
              />
            </div>
            
            <div className="form-group">
              <div className="label-with-info">
                <label>Annual Expenses</label>
                <InfoTooltip content="Yearly costs: council rates, insurance, maintenance, property management fees, etc." />
              </div>
              <input
                type="number"
                value={editedProperty.annualExpenses}
                onChange={(e) => handleChange('annualExpenses', Number(e.target.value))}
                placeholder="8000"
              />
            </div>
          </div>
        </div>

        <div className="params-form">
          <div className="form-header">
            <h2>📊 Analysis Parameters</h2>
            <p className="form-help">Configure how the analysis is calculated</p>
          </div>
          
          <div className="params-grid">
            <div className="form-group">
              <div className="label-with-info">
                <label>Analysis Period (Years)</label>
                <InfoTooltip content="How many years to project - typically 10-30 years for property investment" />
              </div>
              <input
                type="number"
                min="1"
                max="50"
                value={params.years}
                onChange={(e) => onParamsChange({ ...params, years: Number(e.target.value) })}
                placeholder="30"
              />
            </div>
            
            <div className="form-group">
              <div className="label-with-info">
                <label>Rent Growth Rate %</label>
                <InfoTooltip content="Annual rental increase - conservative estimates are 2-4% per year" />
              </div>
              <input
                type="number"
                step="0.01"
                value={(params.rentGrowthRate * 100).toFixed(2)}
                onChange={(e) => onParamsChange({ ...params, rentGrowthRate: Number(e.target.value) / 100 })}
                placeholder="3.00"
              />
            </div>
            
            <div className="form-group">
              <div className="label-with-info">
                <label>Property Growth Rate %</label>
                <InfoTooltip content="Annual property value appreciation - historical average is 5-7% for Australian capital cities" />
              </div>
              <input
                type="number"
                step="0.01"
                value={(params.propertyGrowthRate * 100).toFixed(2)}
                onChange={(e) => onParamsChange({ ...params, propertyGrowthRate: Number(e.target.value) / 100 })}
                placeholder="6.00"
              />
            </div>
            
            <div className="form-group">
              <div className="label-with-info">
                <label>Marginal Tax Rate %</label>
                <InfoTooltip content="Your highest income tax rate - used to calculate negative gearing benefits (19%, 32.5%, 37%, 45%)" />
              </div>
              <input
                type="number"
                step="0.01"
                min="0"
                max="50"
                value={(params.marginalTaxRate * 100).toFixed(2)}
                onChange={(e) => onParamsChange({ ...params, marginalTaxRate: Number(e.target.value) / 100 })}
                placeholder="37.00"
              />
            </div>
            
            <div className="form-group">
              <div className="label-with-info">
                <label>Interest Rate Shock % (Optional)</label>
                <InfoTooltip content="Test scenario: additional interest rate increase to stress-test your investment" />
              </div>
              <input
                type="number"
                step="0.01"
                value={params.interestRateShock ? (params.interestRateShock * 100).toFixed(2) : ''}
                onChange={(e) => onParamsChange({ 
                  ...params, 
                  interestRateShock: e.target.value ? Number(e.target.value) / 100 : undefined 
                })}
                placeholder="2.00"
              />
            </div>
            
            <div className="form-group">
              <div className="label-with-info">
                <label>Shock Year (Optional)</label>
                <InfoTooltip content="Year when the interest rate shock occurs - leave empty if not using shock testing" />
              </div>
              <input
                type="number"
                min="1"
                max={params.years}
                value={params.shockYear || ''}
                onChange={(e) => onParamsChange({ 
                  ...params, 
                  shockYear: e.target.value ? Number(e.target.value) : undefined 
                })}
                placeholder="5"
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
