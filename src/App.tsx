import React, { useState } from 'react';
import './App.css';
import { Property, SimulationParams, SimulationResult } from './types';
import { PropertyListPage } from './components/PropertyListPage';
import { PropertyEditPage } from './components/PropertyEditPage';
import { ResultsPage } from './components/ResultsPage';
import { DocumentationPage } from './components/DocumentationPage';
import { LoginPage } from './components/LoginPage';

type PageType = 'list' | 'edit' | 'results' | 'documentation';

interface User {
  name: string;
  email: string;
  token: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<PageType>('list');
  const [editingIndex, setEditingIndex] = useState<number>(-1);
  
  const [properties, setProperties] = useState<Property[]>([]);
  const [propertiesLoading, setPropertiesLoading] = useState(true);

  const [params, setParams] = useState<SimulationParams>({
    years: 30,
    rentGrowthRate: 0.03,
    propertyGrowthRate: 0.05,
    marginalTaxRate: 0.37,
    interestRateShock: undefined,
    shockYear: undefined
  });

  // Load properties from backend on component mount
  React.useEffect(() => {
    if (user) {
      loadProperties();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const loadProperties = async () => {
    if (!user) return;
    
    try {
      setPropertiesLoading(true);
      const response = await fetch('http://localhost:8000/properties', {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        const formattedProperties = data.map((prop: any) => ({
          id: prop.id,
          name: prop.name,
          purchasePrice: prop.purchase_price,
          loanAmount: prop.loan_amount,
          interestRate: prop.interest_rate,
          weeklyRent: prop.weekly_rent,
          annualExpenses: prop.annual_expenses
        }));
        setProperties(formattedProperties);
      } else if (response.status === 401) {
        // Token expired or invalid
        setUser(null);
        setError('Session expired. Please log in again.');
      }
    } catch (err) {
      console.error('Failed to load properties:', err);
      setError('Failed to load properties from server');
    } finally {
      setPropertiesLoading(false);
    }
  };

  const addProperty = async () => {
    if (!user) return;
    
    const newProperty: Property = {
      name: `Property ${properties.length + 1}`,
      purchasePrice: 600000,
      loanAmount: 480000,
      interestRate: 0.06,
      weeklyRent: 500,
      annualExpenses: 8000
    };
    
    try {
      const response = await fetch('http://localhost:8000/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({
          name: newProperty.name,
          purchase_price: newProperty.purchasePrice,
          loan_amount: newProperty.loanAmount,
          interest_rate: newProperty.interestRate,
          weekly_rent: newProperty.weeklyRent,
          annual_expenses: newProperty.annualExpenses
        })
      });
      
      if (response.ok) {
        const savedProperty = await response.json();
        const formattedProperty: Property = {
          id: savedProperty.id,
          name: savedProperty.name,
          purchasePrice: savedProperty.purchase_price,
          loanAmount: savedProperty.loan_amount,
          interestRate: savedProperty.interest_rate,
          weeklyRent: savedProperty.weekly_rent,
          annualExpenses: savedProperty.annual_expenses
        };
        setProperties([...properties, formattedProperty]);
        setEditingIndex(properties.length);
        setCurrentPage('edit');
      } else if (response.status === 401) {
        setUser(null);
        setError('Session expired. Please log in again.');
      } else {
        setError('Failed to create property');
      }
    } catch (err) {
      console.error('Error adding property:', err);
      setError('Error adding property');
    }
  };

  const editProperty = (index: number) => {
    setEditingIndex(index);
    setCurrentPage('edit');
  };

  const saveProperty = async (property: Property) => {
    if (!user) return;
    
    try {
      const propertyId = properties[editingIndex].id;
      
      const response = await fetch(`http://localhost:8000/properties/${propertyId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({
          name: property.name,
          purchase_price: property.purchasePrice,
          loan_amount: property.loanAmount,
          interest_rate: property.interestRate,
          weekly_rent: property.weeklyRent,
          annual_expenses: property.annualExpenses
        })
      });
      
      if (response.ok) {
        const updatedProperties = [...properties];
        updatedProperties[editingIndex] = {
          ...property,
          id: propertyId
        };
        setProperties(updatedProperties);
        setCurrentPage('list');
      } else if (response.status === 401) {
        setUser(null);
        setError('Session expired. Please log in again.');
      } else {
        setError('Failed to update property');
      }
    } catch (err) {
      console.error('Error saving property:', err);
      setError('Error saving property');
    }
  };

  const deleteProperty = async (index: number) => {
    if (!user) return;
    
    try {
      const propertyId = properties[index].id;
      
      const response = await fetch(`http://localhost:8000/properties/${propertyId}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        }
      });
      
      if (response.ok) {
        setProperties(properties.filter((_, i) => i !== index));
      } else if (response.status === 401) {
        setUser(null);
        setError('Session expired. Please log in again.');
      } else {
        setError('Failed to delete property');
      }
    } catch (err) {
      console.error('Error deleting property:', err);
      setError('Error deleting property');
    }
  };

  const handleSimulate = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const transformedProperties = properties.map(property => ({
        name: property.name,
        purchase_price: property.purchasePrice,
        loan_amount: property.loanAmount,
        interest_rate: property.interestRate,
        weekly_rent: property.weeklyRent,
        annual_expenses: property.annualExpenses
      }));

      const transformedParams = {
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
          properties: transformedProperties,
          params: transformedParams
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const backendResult = await response.json();
      
      const transformedYearlyResults = (backendResult.yearly_results || []).map((yearResult: any) => ({
        year: yearResult.year,
        totalCashflowBeforeTax: yearResult.total_cashflow_before_tax,
        totalEquity: yearResult.total_equity,
        totalPropertyValue: yearResult.total_property_value,
        totalDebt: yearResult.total_debt,
        rentalIncome: yearResult.rental_income,
        interestExpense: yearResult.interest_expense,
        otherExpenses: yearResult.other_expenses,
        taxLoss: yearResult.tax_loss,
        taxBenefit: yearResult.tax_benefit,
        totalNetIncome: yearResult.total_net_income,
        propertyResults: yearResult.property_results || []
      }));

      const result: SimulationResult = {
        yearlyResults: transformedYearlyResults,
        summary: {
          finalEquity: backendResult.summary?.final_equity || 0,
          finalPropertyValue: backendResult.summary?.final_property_value || 0,
          finalDebt: backendResult.summary?.final_debt || 0,
          worstAnnualCashflowBeforeTax: backendResult.summary?.worst_annual_cashflow_before_tax || 0,
          worstCashflowBeforeTaxYear: backendResult.summary?.worst_cashflow_before_tax_year || 0,
          worstAnnualNetIncome: backendResult.summary?.worst_annual_net_income || 0,
          worstNetIncomeYear: backendResult.summary?.worst_net_income_year || 0,
          totalCumulativeCashflowBeforeTax: backendResult.summary?.total_cumulative_cashflow_before_tax || 0,
          totalCumulativeNetIncome: backendResult.summary?.total_cumulative_net_income || 0,
          yearsSimulated: backendResult.summary?.years_simulated || 0,
          totalTaxBenefits: backendResult.summary?.total_tax_benefits || 0,
          avgAnnualTaxBenefit: backendResult.summary?.avg_annual_tax_benefit || 0,
          totalRentalIncome: backendResult.summary?.total_rental_income || 0,
          totalInterestPaid: backendResult.summary?.total_interest_paid || 0,
          totalOtherExpenses: backendResult.summary?.total_other_expenses || 0,
          negativeGearingYears: backendResult.summary?.negative_gearing_years || 0,
          negativeGearingPercentage: backendResult.summary?.negative_gearing_percentage || 0
        },
        propertySummaries: backendResult.property_summaries || []
      };
      
      setSimulationResult(result);
      setCurrentPage('results');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during simulation');
    } finally {
      setIsLoading(false);
    }
  };

  const handleHomeClick = () => {
    setCurrentPage('list');
    setEditingIndex(-1);
    setError(null);
  };

  const handleDocumentationClick = () => {
    setCurrentPage('documentation');
    setError(null);
  };

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
  };

  const handleLogout = async () => {
    if (user) {
      try {
        await fetch('http://localhost:8000/logout', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${user.token}`
          }
        });
      } catch (err) {
        console.error('Error logging out:', err);
      }
    }
    setUser(null);
    setProperties([]);
    setCurrentPage('list');
  };

  // If not logged in, show login page
  if (!user) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  // Show loading state while fetching properties
  if (user && propertiesLoading) {
    return (
      <div className="App loading-container">
        <div className="loading-message">Loading properties...</div>
      </div>
    );
  }

  return (
    <div className="App">
      {currentPage === 'list' && (
        <PropertyListPage
          properties={properties}
          onAddProperty={addProperty}
          onEditProperty={editProperty}
          onDeleteProperty={deleteProperty}
          onRunAnalysis={handleSimulate}
          onHomeClick={handleHomeClick}
          onDocumentationClick={handleDocumentationClick}
          user={user}
          onLogout={handleLogout}
        />
      )}
      
      {currentPage === 'edit' && editingIndex >= 0 && (
        <PropertyEditPage
          property={properties[editingIndex]}
          onSave={saveProperty}
          onCancel={() => setCurrentPage('list')}
          params={params}
          onParamsChange={setParams}
          onRunAnalysis={handleSimulate}
          onHomeClick={handleHomeClick}
          onDocumentationClick={handleDocumentationClick}
          user={user}
          onLogout={handleLogout}
        />
      )}
      
      {currentPage === 'results' && simulationResult && (
        <ResultsPage
          result={simulationResult}
          onBackToInput={() => setCurrentPage('list')}
          onHomeClick={handleHomeClick}
          onDocumentationClick={handleDocumentationClick}
        />
      )}

      {currentPage === 'documentation' && (
        <DocumentationPage
          onHomeClick={handleHomeClick}
        />
      )}
      
      {error && (
        <div className="error-overlay">
          <div className="error-message">
            <h3>Analysis Error</h3>
            <p>{error}</p>
            <button onClick={() => setError(null)}>Dismiss</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
