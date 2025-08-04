import React from 'react';
import { Property, SimulationParams } from '../types';
import './InputPage.css';

interface InputPageProps {
  properties: Property[];
  setProperties: React.Dispatch<React.SetStateAction<Property[]>>;
  params: SimulationParams;
  setParams: React.Dispatch<React.SetStateAction<SimulationParams>>;
  onRunAnalysis: () => void;
  isLoading: boolean;
  currentPropertyIndex: number;
  setCurrentPropertyIndex: React.Dispatch<React.SetStateAction<number>>;
}

export const InputPage: React.FC<InputPageProps> = ({
  properties,
  setProperties,
  params,
  setParams,
  onRunAnalysis,
  isLoading,
  currentPropertyIndex,
  setCurrentPropertyIndex
}) => {
  const addProperty = () => {
    const newProperty: Property = {
      name: `Property ${properties.length + 1}`,
      purchasePrice: 600000,
      loanAmount: 480000,
      interestRate: 0.06,
      weeklyRent: 500,
      annualExpenses: 8000
    };
    setProperties([...properties, newProperty]);
    setCurrentPropertyIndex(properties.length);
  };

  const removeProperty = (index: number) => {
    if (properties.length === 1) return;
    const newProperties = properties.filter((_, i) => i !== index);
    setProperties(newProperties);
    setCurrentPropertyIndex(Math.min(index, newProperties.length - 1));
  };

  const updateProperty = (index: number, field: keyof Property, value: string | number) => {
    const updatedProperties = [...properties];
    updatedProperties[index] = { ...updatedProperties[index], [field]: value };
    setProperties(updatedProperties);
  };

  const navigatePrevious = () => {
    setCurrentPropertyIndex(Math.max(0, currentPropertyIndex - 1));
  };

  const navigateNext = () => {
    setCurrentPropertyIndex(Math.min(properties.length - 1, currentPropertyIndex + 1));
  };

  const navigateToProperty = (index: number) => {
    setCurrentPropertyIndex(index);
  };

  return (
    <div className="input-page">
      <div className="input-header">
        <div className="brand-section">
          <div className="brand-icon">🏡</div>
          <h1 className="brand-title">Property Curve</h1>
          <p className="brand-subtitle">Investment Analysis Tool</p>
        </div>
      </div>

      <div className="input-content">
        {/* Properties Section */}
        <div className="input-section">
          <div className="section-header">
            <h2>🏠 Properties</h2>
            <div className="property-counter">
              {properties.length > 0 ? `${currentPropertyIndex + 1} of ${properties.length}` : '0 of 0'}
            </div>
          </div>

          {properties.length > 0 && (
            <>
              {/* Property Navigation */}
              <div className="property-navigation">
                <button 
                  onClick={navigatePrevious}
                  disabled={currentPropertyIndex === 0}
                  className="nav-btn nav-prev"
                >
                  ←
                </button>
                
                <div className="property-dots">
                  {properties.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => navigateToProperty(index)}
                      className={`property-dot ${index === currentPropertyIndex ? 'active' : ''}`}
                      title={`Go to ${properties[index].name}`}
                    />
                  ))}
                </div>
                
                <button 
                  onClick={navigateNext}
                  disabled={currentPropertyIndex === properties.length - 1}
                  className="nav-btn nav-next"
                >
                  →
                </button>
              </div>

              {/* Current Property Form */}
              <div className="property-form">
                <div className="property-header">
                  <input
                    type="text"
                    value={properties[currentPropertyIndex].name}
                    onChange={(e) => updateProperty(currentPropertyIndex, 'name', e.target.value)}
                    className="property-name"
                  />
                  {properties.length > 1 && (
                    <button
                      onClick={() => removeProperty(currentPropertyIndex)}
                      className="remove-btn"
                    >
                      ✕
                    </button>
                  )}
                </div>
                
                <div className="property-fields">
                  <div className="field-group">
                    <label>Purchase Price</label>
                    <input
                      type="number"
                      value={properties[currentPropertyIndex].purchasePrice}
                      onChange={(e) => updateProperty(currentPropertyIndex, 'purchasePrice', Number(e.target.value))}
                    />
                  </div>
                  <div className="field-group">
                    <label>Loan Amount</label>
                    <input
                      type="number"
                      value={properties[currentPropertyIndex].loanAmount}
                      onChange={(e) => updateProperty(currentPropertyIndex, 'loanAmount', Number(e.target.value))}
                    />
                  </div>
                  <div className="field-group">
                    <label>Interest Rate %</label>
                    <input
                      type="number"
                      step="0.01"
                      value={(properties[currentPropertyIndex].interestRate * 100).toFixed(2)}
                      onChange={(e) => updateProperty(currentPropertyIndex, 'interestRate', Number(e.target.value) / 100)}
                    />
                  </div>
                  <div className="field-group">
                    <label>Weekly Rent</label>
                    <input
                      type="number"
                      value={properties[currentPropertyIndex].weeklyRent}
                      onChange={(e) => updateProperty(currentPropertyIndex, 'weeklyRent', Number(e.target.value))}
                    />
                  </div>
                  <div className="field-group">
                    <label>Annual Expenses</label>
                    <input
                      type="number"
                      value={properties[currentPropertyIndex].annualExpenses}
                      onChange={(e) => updateProperty(currentPropertyIndex, 'annualExpenses', Number(e.target.value))}
                    />
                  </div>
                </div>
              </div>
            </>
          )}
          
          <button onClick={addProperty} className="add-property-btn">
            + Add Property
          </button>
        </div>

        {/* Parameters Section */}
        <div className="input-section">
          <div className="section-header">
            <h2>📊 Analysis Parameters</h2>
          </div>
          
          <div className="parameters-grid">
            <div className="field-group">
              <label>Analysis Period (Years)</label>
              <input
                type="number"
                value={params.years}
                onChange={(e) => setParams({ ...params, years: Number(e.target.value) })}
                min="1"
                max="50"
              />
            </div>
            <div className="field-group">
              <label>Rent Growth Rate %</label>
              <input
                type="number"
                step="0.01"
                value={(params.rentGrowthRate * 100).toFixed(2)}
                onChange={(e) => setParams({ ...params, rentGrowthRate: Number(e.target.value) / 100 })}
              />
            </div>
            <div className="field-group">
              <label>Property Growth Rate %</label>
              <input
                type="number"
                step="0.01"
                value={(params.propertyGrowthRate * 100).toFixed(2)}
                onChange={(e) => setParams({ ...params, propertyGrowthRate: Number(e.target.value) / 100 })}
              />
            </div>
            <div className="field-group">
              <label>Marginal Tax Rate %</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="50"
                value={(params.marginalTaxRate * 100).toFixed(2)}
                onChange={(e) => setParams({ ...params, marginalTaxRate: Number(e.target.value) / 100 })}
              />
            </div>
            <div className="field-group">
              <label>Interest Rate Shock % (Optional)</label>
              <input
                type="number"
                step="0.01"
                value={params.interestRateShock ? (params.interestRateShock * 100).toFixed(2) : ''}
                onChange={(e) => setParams({ 
                  ...params, 
                  interestRateShock: e.target.value ? Number(e.target.value) / 100 : undefined 
                })}
                placeholder="e.g. 2.0"
              />
            </div>
            <div className="field-group">
              <label>Shock Year (Optional)</label>
              <input
                type="number"
                value={params.shockYear || ''}
                onChange={(e) => setParams({ 
                  ...params, 
                  shockYear: e.target.value ? Number(e.target.value) : undefined 
                })}
                min="1"
                max={params.years}
                placeholder="e.g. 5"
              />
            </div>
          </div>
        </div>

        {/* Analysis Button */}
        <div className="analysis-section">
          <button 
            onClick={onRunAnalysis}
            disabled={isLoading || properties.length === 0} 
            className="run-analysis-btn"
          >
            {isLoading ? (
              <>
                <div className="btn-spinner"></div>
                Analyzing...
              </>
            ) : (
              <>
                <span className="btn-icon">🚀</span>
                Run Analysis
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
