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
}

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<PageType>('list');
  const [editingIndex, setEditingIndex] = useState<number>(-1);
  
  const [properties, setProperties] = useState<Property[]>([
    {
      name: 'Sample Property',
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
    const newProperty: Property = {
      name: `Property ${properties.length + 1}`,
      purchasePrice: 600000,
      loanAmount: 480000,
      interestRate: 0.06,
      weeklyRent: 500,
      annualExpenses: 8000
    };
    setProperties([...properties, newProperty]);
    setEditingIndex(properties.length);
    setCurrentPage('edit');
  };

  const editProperty = (index: number) => {
    setEditingIndex(index);
    setCurrentPage('edit');
  };

  const saveProperty = (property: Property) => {
    const updatedProperties = [...properties];
    updatedProperties[editingIndex] = property;
    setProperties(updatedProperties);
    setCurrentPage('list');
  };

  const deleteProperty = (index: number) => {
    setProperties(properties.filter((_, i) => i !== index));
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
        totalCashflow: yearResult.total_cashflow,
        totalEquity: yearResult.total_equity,
        totalPropertyValue: yearResult.total_property_value,
        totalDebt: yearResult.total_debt,
        rentalIncome: yearResult.rental_income,
        interestExpense: yearResult.interest_expense,
        otherExpenses: yearResult.other_expenses,
        taxLoss: yearResult.tax_loss,
        taxBenefit: yearResult.tax_benefit,
        afterTaxCashflow: yearResult.after_tax_cashflow,
        propertyResults: yearResult.property_results || []
      }));

      const result: SimulationResult = {
        yearlyResults: transformedYearlyResults,
        summary: {
          finalEquity: backendResult.summary?.final_equity || 0,
          finalPropertyValue: backendResult.summary?.final_property_value || 0,
          finalDebt: backendResult.summary?.final_debt || 0,
          worstAnnualCashflow: backendResult.summary?.worst_annual_cashflow || 0,
          worstCashflowYear: backendResult.summary?.worst_cashflow_year || 0,
          worstAfterTaxCashflow: backendResult.summary?.worst_after_tax_cashflow || 0,
          worstAfterTaxYear: backendResult.summary?.worst_after_tax_year || 0,
          totalCumulativeCashflow: backendResult.summary?.total_cumulative_cashflow || 0,
          totalCumulativeAfterTax: backendResult.summary?.total_cumulative_after_tax || 0,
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

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('list');
  };

  // If not logged in, show login page
  if (!user) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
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
