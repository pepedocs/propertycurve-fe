import React, { useState } from 'react';
import { Property, SimulationParams } from '../types';
import './PropertyForm.css';

interface PropertyFormProps {
  onSimulate: (properties: Property[], params: SimulationParams) => void;
  isLoading: boolean;
}

const PropertyForm: React.FC<PropertyFormProps> = ({ onSimulate, isLoading }) => {
  const [properties, setProperties] = useState<Property[]>([
    {
      name: 'Property 1',
      purchasePrice: 800000,
      loanAmount: 720000,
      interestRate: 0.065,
      weeklyRent: 650,
      annualExpenses: 8000
    }
  ]);

  const [params, setParams] = useState<SimulationParams>({
    years: 30,
    rentGrowthRate: 0.03,
    propertyGrowthRate: 0.05,
    marginalTaxRate: 0.37,
    interestRateShock: undefined,
    shockYear: undefined
  });

  const addProperty = () => {
    setProperties([
      ...properties,
      {
        name: `Property ${properties.length + 1}`,
        purchasePrice: 600000,
        loanAmount: 540000,
        interestRate: 0.07,
        weeklyRent: 480,
        annualExpenses: 6000
      }
    ]);
  };

  const updateProperty = (index: number, field: keyof Property, value: string | number) => {
    const updatedProperties = [...properties];
    (updatedProperties[index] as any)[field] = value;
    setProperties(updatedProperties);
  };

  const removeProperty = (index: number) => {
    setProperties(properties.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSimulate(properties, params);
  };

  return (
    <div className="property-form">
      <h2>Property Investment Setup</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Properties Section */}
        <div className="properties-section">
          <h3>Properties</h3>
          {properties.map((property, index) => (
            <div key={index} className="property-card">
              <div className="property-header">
                <input
                  type="text"
                  value={property.name}
                  onChange={(e) => updateProperty(index, 'name', e.target.value)}
                  className="property-name"
                />
                {properties.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeProperty(index)}
                    className="remove-property"
                  >
                    ✕
                  </button>
                )}
              </div>
              
              <div className="property-fields">
                <div className="field-group">
                  <label>Purchase Price ($)</label>
                  <input
                    type="number"
                    value={property.purchasePrice}
                    onChange={(e) => updateProperty(index, 'purchasePrice', Number(e.target.value))}
                    required
                  />
                </div>
                
                <div className="field-group">
                  <label>Loan Amount ($)</label>
                  <input
                    type="number"
                    value={property.loanAmount}
                    onChange={(e) => updateProperty(index, 'loanAmount', Number(e.target.value))}
                    required
                  />
                </div>
                
                <div className="field-group">
                  <label>Interest Rate (%)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={(property.interestRate * 100).toFixed(2)}
                    onChange={(e) => updateProperty(index, 'interestRate', Number(e.target.value) / 100)}
                    required
                  />
                </div>
                
                <div className="field-group">
                  <label>Weekly Rent ($)</label>
                  <input
                    type="number"
                    value={property.weeklyRent}
                    onChange={(e) => updateProperty(index, 'weeklyRent', Number(e.target.value))}
                    required
                  />
                </div>
                
                <div className="field-group">
                  <label>Annual Expenses ($)</label>
                  <input
                    type="number"
                    value={property.annualExpenses}
                    onChange={(e) => updateProperty(index, 'annualExpenses', Number(e.target.value))}
                    required
                  />
                </div>
              </div>
            </div>
          ))}
          
          <button type="button" onClick={addProperty} className="add-property">
            + Add Property
          </button>
        </div>

        {/* Simulation Parameters */}
        <div className="params-section">
          <h3>Simulation Parameters</h3>
          
          <div className="params-grid">
            <div className="field-group">
              <label>Simulation Years</label>
              <input
                type="number"
                value={params.years}
                onChange={(e) => setParams({ ...params, years: Number(e.target.value) })}
                min="1"
                max="50"
                required
              />
            </div>
            
            <div className="field-group">
              <label>Annual Rent Growth (%)</label>
              <input
                type="number"
                step="0.01"
                value={(params.rentGrowthRate * 100).toFixed(2)}
                onChange={(e) => setParams({ ...params, rentGrowthRate: Number(e.target.value) / 100 })}
                required
              />
            </div>
            
            <div className="field-group">
              <label>Annual Property Growth (%)</label>
              <input
                type="number"
                step="0.01"
                value={(params.propertyGrowthRate * 100).toFixed(2)}
                onChange={(e) => setParams({ ...params, propertyGrowthRate: Number(e.target.value) / 100 })}
                required
              />
            </div>
            
            <div className="field-group">
              <label>Marginal Tax Rate (%)</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="50"
                value={(params.marginalTaxRate * 100).toFixed(2)}
                onChange={(e) => setParams({ ...params, marginalTaxRate: Number(e.target.value) / 100 })}
                required
              />
            </div>
            
            <div className="field-group">
              <label>Interest Rate Shock (%) - Optional</label>
              <input
                type="number"
                step="0.01"
                value={params.interestRateShock ? (params.interestRateShock * 100).toFixed(2) : ''}
                onChange={(e) => setParams({ 
                  ...params, 
                  interestRateShock: e.target.value ? Number(e.target.value) / 100 : undefined 
                })}
                placeholder="e.g., 2.0 for 2%"
              />
            </div>
            
            <div className="field-group">
              <label>Shock Year - Optional</label>
              <input
                type="number"
                value={params.shockYear || ''}
                onChange={(e) => setParams({ 
                  ...params, 
                  shockYear: e.target.value ? Number(e.target.value) : undefined 
                })}
                min="1"
                max={params.years}
                placeholder="e.g., 3"
              />
            </div>
          </div>
        </div>

        <button type="submit" disabled={isLoading} className="simulate-button">
          {isLoading ? 'Running Simulation...' : 'Run Simulation'}
        </button>
      </form>
    </div>
  );
};

export default PropertyForm;
