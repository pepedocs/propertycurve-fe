import React, { useState } from 'react';
import './App.css';
import SimulationResults from './components/SimulationResults';
import { Property, SimulationParams, SimulationResult } from './types';

function App() {
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Property pagination state
  const [currentPropertyIndex, setCurrentPropertyIndex] = useState(0);
  
  // Property and parameter state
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

  // Property management functions
  const addProperty = () => {
    const newProperty = {
      name: `Property ${properties.length + 1}`,
      purchasePrice: 600000,
      loanAmount: 540000,
      interestRate: 0.07,
      weeklyRent: 480,
      annualExpenses: 6000
    };
    setProperties([...properties, newProperty]);
    // Navigate to the new property
    setCurrentPropertyIndex(properties.length);
  };

  const removeProperty = (index: number) => {
    const updatedProperties = properties.filter((_, i) => i !== index);
    setProperties(updatedProperties);
    
    // Adjust current index after removal
    if (currentPropertyIndex >= updatedProperties.length) {
      setCurrentPropertyIndex(Math.max(0, updatedProperties.length - 1));
    } else if (currentPropertyIndex > index) {
      setCurrentPropertyIndex(currentPropertyIndex - 1);
    }
  };

  const navigateToProperty = (index: number) => {
    setCurrentPropertyIndex(Math.max(0, Math.min(index, properties.length - 1)));
  };

  const navigatePrevious = () => {
    setCurrentPropertyIndex(Math.max(0, currentPropertyIndex - 1));
  };

  const navigateNext = () => {
    setCurrentPropertyIndex(Math.min(properties.length - 1, currentPropertyIndex + 1));
  };

  const updateProperty = (index: number, field: keyof Property, value: string | number) => {
    const updatedProperties = [...properties];
    (updatedProperties[index] as any)[field] = value;
    setProperties(updatedProperties);
  };

  // Simulation functions
  const handleSimulate = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Convert properties to backend format (camelCase to snake_case)
      const backendProperties = properties.map(prop => ({
        name: prop.name,
        purchase_price: prop.purchasePrice,
        loan_amount: prop.loanAmount,
        interest_rate: prop.interestRate,
        weekly_rent: prop.weeklyRent,
        annual_expenses: prop.annualExpenses
      }));

      // Convert params to backend format
      const backendParams = {
        years: params.years,
        rent_growth_rate: params.rentGrowthRate,
        property_growth_rate: params.propertyGrowthRate,
        marginal_tax_rate: params.marginalTaxRate,
        interest_rate_shock: params.interestRateShock,
        shock_year: params.shockYear
      };
      
      const response = await fetch('http://localhost:8000/simulate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          properties: backendProperties,
          params: backendParams
        })
      });

      if (!response.ok) {
        throw new Error('Simulation failed');
      }

      const result = await response.json();
      
      // Convert backend response to frontend format (snake_case to camelCase)
      const frontendResult = {
        yearlyResults: result.yearly_results.map((year: any) => ({
          year: year.year,
          totalCashflow: year.total_cashflow,
          totalEquity: year.total_equity,
          totalPropertyValue: year.total_property_value,
          totalDebt: year.total_debt,
          rentalIncome: year.rental_income,
          interestExpense: year.interest_expense,
          otherExpenses: year.other_expenses,
          taxLoss: year.tax_loss,
          taxBenefit: year.tax_benefit,
          afterTaxCashflow: year.after_tax_cashflow,
          propertyResults: year.property_results
        })),
        summary: {
          finalEquity: result.summary.final_equity,
          finalPropertyValue: result.summary.final_property_value,
          finalDebt: result.summary.final_debt,
          worstAnnualCashflow: result.summary.worst_annual_cashflow,
          worstCashflowYear: result.summary.worst_cashflow_year,
          worstAfterTaxCashflow: result.summary.worst_after_tax_cashflow,
          worstAfterTaxYear: result.summary.worst_after_tax_year,
          totalCumulativeCashflow: result.summary.total_cumulative_cashflow,
          totalCumulativeAfterTax: result.summary.total_cumulative_after_tax,
          yearsSimulated: result.summary.years_simulated,
          totalTaxBenefits: result.summary.total_tax_benefits,
          avgAnnualTaxBenefit: result.summary.avg_annual_tax_benefit,
          totalRentalIncome: result.summary.total_rental_income,
          totalInterestPaid: result.summary.total_interest_paid,
          totalOtherExpenses: result.summary.total_other_expenses,
          negativeGearingYears: result.summary.negative_gearing_years,
          negativeGearingPercentage: result.summary.negative_gearing_percentage
        },
        propertySummaries: result.property_summaries || []
      };
      
      setSimulationResult(frontendResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during simulation');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="App">
      <main className="App-main">
        <div className="tool-interface">
          {/* Left Sidebar */}
          <div className="left-sidebar">
            {/* Logo/Brand Section */}
            <div className="sidebar-brand">
              <div className="brand-content">
                <div className="brand-icon">🏡</div>
                <h1 className="brand-name">Property Curve</h1>
              </div>
            </div>
            
            {/* Properties Section */}
            <div className="sidebar-section">
              <div className="properties-header">
                <h4>🏠 Properties</h4>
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
                      title="Previous Property"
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
                      title="Next Property"
                    >
                      →
                    </button>
                  </div>

                  {/* Current Property Card */}
                  <div className="property-card">
                    <div className="property-header">
                      <input
                        type="text"
                        value={properties[currentPropertyIndex].name}
                        onChange={(e) => updateProperty(currentPropertyIndex, 'name', e.target.value)}
                        className="property-name"
                      />
                      {properties.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeProperty(currentPropertyIndex)}
                          className="remove-btn"
                          title="Remove Property"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                    
                    <div className="property-fields">
                      <div className="property-field">
                        <label>Purchase Price</label>
                        <input
                          type="number"
                          value={properties[currentPropertyIndex].purchasePrice}
                          onChange={(e) => updateProperty(currentPropertyIndex, 'purchasePrice', Number(e.target.value))}
                        />
                      </div>
                      <div className="property-field">
                        <label>Loan Amount</label>
                        <input
                          type="number"
                          value={properties[currentPropertyIndex].loanAmount}
                          onChange={(e) => updateProperty(currentPropertyIndex, 'loanAmount', Number(e.target.value))}
                        />
                      </div>
                      <div className="property-field">
                        <label>Interest Rate %</label>
                        <input
                          type="number"
                          step="0.01"
                          value={(properties[currentPropertyIndex].interestRate * 100).toFixed(2)}
                          onChange={(e) => updateProperty(currentPropertyIndex, 'interestRate', Number(e.target.value) / 100)}
                        />
                      </div>
                      <div className="property-field">
                        <label>Weekly Rent</label>
                        <input
                          type="number"
                          value={properties[currentPropertyIndex].weeklyRent}
                          onChange={(e) => updateProperty(currentPropertyIndex, 'weeklyRent', Number(e.target.value))}
                        />
                      </div>
                      <div className="property-field">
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
              
              <button type="button" onClick={addProperty} className="add-property-btn">
                + Add Property
              </button>
            </div>
            
            {/* Parameters Section */}
            <div className="sidebar-section">
              <h4>📊 Parameters</h4>
              <div className="parameters-card">
                <div className="param-group">
                  <div className="param-field">
                    <label>Years</label>
                    <input
                      type="number"
                      value={params.years}
                      onChange={(e) => setParams({ ...params, years: Number(e.target.value) })}
                      min="1"
                      max="50"
                    />
                  </div>
                  <div className="param-field">
                    <label>Rent Growth %</label>
                    <input
                      type="number"
                      step="0.01"
                      value={(params.rentGrowthRate * 100).toFixed(2)}
                      onChange={(e) => setParams({ ...params, rentGrowthRate: Number(e.target.value) / 100 })}
                    />
                  </div>
                  <div className="param-field">
                    <label>Property Growth %</label>
                    <input
                      type="number"
                      step="0.01"
                      value={(params.propertyGrowthRate * 100).toFixed(2)}
                      onChange={(e) => setParams({ ...params, propertyGrowthRate: Number(e.target.value) / 100 })}
                    />
                  </div>
                  <div className="param-field">
                    <label>Tax Rate %</label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      max="50"
                      value={(params.marginalTaxRate * 100).toFixed(2)}
                      onChange={(e) => setParams({ ...params, marginalTaxRate: Number(e.target.value) / 100 })}
                    />
                  </div>
                  <div className="param-field">
                    <label>Rate Shock %</label>
                    <input
                      type="number"
                      step="0.01"
                      value={params.interestRateShock ? (params.interestRateShock * 100).toFixed(2) : ''}
                      onChange={(e) => setParams({ 
                        ...params, 
                        interestRateShock: e.target.value ? Number(e.target.value) / 100 : undefined 
                      })}
                      placeholder="Optional"
                    />
                  </div>
                  <div className="param-field">
                    <label>Shock Year</label>
                    <input
                      type="number"
                      value={params.shockYear || ''}
                      onChange={(e) => setParams({ 
                        ...params, 
                        shockYear: e.target.value ? Number(e.target.value) : undefined 
                      })}
                      min="1"
                      max={params.years}
                      placeholder="Optional"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* Run Analysis Button */}
            <div className="sidebar-section">
              <button 
                onClick={() => handleSimulate()}
                disabled={isLoading} 
                className="run-simulation-btn"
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
          
          {/* Main Canvas Area */}
          <div className="main-canvas">
            {error && (
              <div className="canvas-error">
                <div className="error-icon">⚠️</div>
                <p>{error}</p>
              </div>
            )}
            
            {simulationResult ? (
              <SimulationResults result={simulationResult} />
            ) : !isLoading ? (
              <div className="canvas-empty">
                <div className="empty-icon">📊</div>
                <h3>Ready for Analysis</h3>
                <p>Configure your properties and parameters above, then click "Run Analysis" to see detailed projections.</p>
              </div>
            ) : (
              <div className="canvas-loading">
                <div className="loading-animation">
                  <div className="loading-bars">
                    <div className="bar"></div>
                    <div className="bar"></div>
                    <div className="bar"></div>
                    <div className="bar"></div>
                  </div>
                </div>
                <h3>Analyzing Investment...</h3>
                <p>Calculating cashflow projections and negative gearing benefits</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
