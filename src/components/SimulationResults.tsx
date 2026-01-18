import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { SimulationResult, YearlyResult } from '../types';
import './SimulationResults.css';

interface SimulationResultsProps {
  result: SimulationResult;
}

const SimulationResults: React.FC<SimulationResultsProps> = ({ result }) => {
  const [currentPage, setCurrentPage] = useState(0); // 0 = Overall, 1+ = Individual properties
  
  // Add debugging
  console.log('SimulationResults received:', result);
  console.log('Yearly results:', result?.yearlyResults);
  console.log('Property summaries:', result?.propertySummaries);
  
  // Ensure we start on overall page when new results are loaded
  React.useEffect(() => {
    setCurrentPage(0);
  }, [result]);
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const formatTooltip = (value: number, name: string) => {
    return [formatCurrency(value), name];
  };

  // Get actual property count and data from the backend
  const propertyCount = result.propertySummaries?.length || 0;
  const totalPages = propertyCount + 1; // Overall + individual properties (always at least 1 page for overall)

  const navigateToPage = (pageIndex: number) => {
    setCurrentPage(Math.max(0, Math.min(pageIndex, totalPages - 1)));
  };

  const navigatePrevious = () => {
    setCurrentPage(Math.max(0, currentPage - 1));
  };

  const navigateNext = () => {
    setCurrentPage(Math.min(totalPages - 1, currentPage + 1));
  };

  const getPageTitle = () => {
    if (currentPage === 0) {
      return 'Overall Portfolio Results';
    }
    const propertyName = result.propertySummaries?.[currentPage - 1]?.property_name || `Property ${currentPage}`;
    return `${propertyName} Results`;
  };

  const getPageSubtitle = () => {
    if (currentPage === 0) {
      return `Aggregated results across ${propertyCount} ${propertyCount === 1 ? 'property' : 'properties'}`;
    }
    return `Individual property performance breakdown`;
  };

  const getCurrentData = () => {
    if (currentPage === 0) {
      // Return overall portfolio results
      console.log('Current page 0 data:', result.yearlyResults);
      if (result.yearlyResults && result.yearlyResults.length > 0) {
        console.log('First year sample:', result.yearlyResults[0]);
      }
      return result.yearlyResults || [];
    }
    // Extract property-specific data from yearly results
    const propertyName = result.propertySummaries?.[currentPage - 1]?.property_name;
    if (!propertyName) return [];
    
    return result.yearlyResults.map(yearResult => {
      const propResult = yearResult.propertyResults?.find(p => p.property_name === propertyName);
      if (!propResult) return null;
      
      return {
        year: yearResult.year,
        totalCashflowBeforeTax: propResult.cashflow_before_tax || 0,
        totalEquity: propResult.equity || 0,
        totalPropertyValue: propResult.property_value || 0,
        totalDebt: propResult.debt || 0,
        rentalIncome: propResult.rental_income || 0,
        interestExpense: propResult.interest_expense || 0,
        otherExpenses: propResult.other_expenses || 0,
        taxLoss: propResult.tax_loss || 0,
        taxBenefit: propResult.tax_benefit || 0,
        totalNetIncome: propResult.net_income || 0
      };
    }).filter(Boolean);
  };

  const renderSignedDot = (props: any): React.ReactElement<SVGElement> => {
    const { cx, cy, payload } = props;
    const value = payload?.totalNetIncome;
    const isPositive = typeof value === 'number' ? value >= 0 : true;
    const color = isPositive ? '#10B981' : '#EF4444';

    const safeCx = typeof cx === 'number' ? cx : 0;
    const safeCy = typeof cy === 'number' ? cy : 0;
    const r = typeof cx === 'number' && typeof cy === 'number' ? 3 : 0;

    return (
      <circle
        cx={safeCx}
        cy={safeCy}
        r={r}
        fill={color}
        stroke={color}
        strokeWidth={2}
      />
    );
  };

  return (
    <div className="simulation-results">
      {/* Results Header with Pagination */}
      <div className="results-header">
        <div className="page-info">
          <h2>{getPageTitle()}</h2>
          <p className="page-subtitle">{getPageSubtitle()}</p>
        </div>
        
        <div className="results-pagination">
          <button 
            onClick={navigatePrevious}
            disabled={currentPage === 0}
            className="page-nav-btn"
            title="Previous Page"
          >
            ←
          </button>
          
          <div className="page-indicators">
            <button
              onClick={() => navigateToPage(0)}
              className={`page-indicator ${currentPage === 0 ? 'active' : ''}`}
              title="Overall Results"
            >
              All
            </button>
            {(result.propertySummaries || []).map((propertySummary, i) => (
              <button
                key={i + 1}
                onClick={() => navigateToPage(i + 1)}
                className={`page-indicator ${currentPage === i + 1 ? 'active' : ''}`}
                title={propertySummary.property_name || `Property ${i + 1}`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          
          <button 
            onClick={navigateNext}
            disabled={currentPage >= totalPages - 1}
            className="page-nav-btn"
            title="Next Page"
          >
            →
          </button>
        </div>
      </div>

      <div className="results-content">
        {/* Summary Table */}
        <div className="summary-table-container">
          <h3>Key Metrics Summary</h3>
          <div className="summary-table-wrapper">
            <table className="summary-table">
              <tbody>
                {currentPage === 0 ? (
                  // Overall summary - should always be available
                  <>
                    <tr>
                      <td className="metric-label">Property Value</td>
                      <td className="metric-value">{formatCurrency((result.summary?.finalPropertyValue) || 0)}</td>
                      <td className="metric-label">Total Debt</td>
                      <td className="metric-value">{formatCurrency((result.summary?.finalDebt) || 0)}</td>
                    </tr>
                    <tr>
                      <td className="metric-label">Final Equity</td>
                      <td className="metric-value positive">{formatCurrency((result.summary?.finalEquity) || 0)}</td>
                      <td className="metric-label">Worst Income</td>
                      <td className="metric-value negative">
                        {formatCurrency((result.summary?.worstAnnualCashflowBeforeTax) || 0)}
                        <span className="year-info"> (Yr {(result.summary?.worstCashflowBeforeTaxYear) || 0})</span>
                      </td>
                    </tr>
                    <tr>
                      <td className="metric-label">Total Gross Income</td>
                      <td className={`metric-value ${((result.summary?.totalCumulativeCashflowBeforeTax) || 0) >= 0 ? 'positive' : 'negative'}`}>
                        {formatCurrency((result.summary?.totalCumulativeCashflowBeforeTax) || 0)}
                      </td>
                      <td className="metric-label">Total Net Income</td>
                      <td className={`metric-value ${((result.summary?.totalCumulativeNetIncome) || 0) >= 0 ? 'positive' : 'negative'}`}>
                        {formatCurrency((result.summary?.totalCumulativeNetIncome) || 0)}
                      </td>
                    </tr>
                    <tr>
                      <td className="metric-label">Tax Benefits</td>
                      <td className="metric-value positive">{formatCurrency((result.summary?.totalTaxBenefits) || 0)}</td>
                      <td className="metric-label">Negative Gearing</td>
                      <td className="metric-value">
                        {(result.summary?.negativeGearingYears) || 0} of {(result.summary?.yearsSimulated) || 0} years
                        <span className="year-info"> ({((result.summary?.negativeGearingPercentage) || 0).toFixed(1)}%)</span>
                      </td>
                    </tr>
                  </>
                ) : (
                  // Property-specific summary
                  <>
                    {(() => {
                      const propSummary = result.propertySummaries?.[currentPage - 1];
                      if (!propSummary) return null;
                      return (
                        <>
                          <tr>
                            <td className="metric-label">Property Value</td>
                            <td className="metric-value">{formatCurrency(propSummary.final_property_value || 0)}</td>
                            <td className="metric-label">Total Debt</td>
                            <td className="metric-value">{formatCurrency(propSummary.final_debt || 0)}</td>
                          </tr>
                          <tr>
                            <td className="metric-label">Final Equity</td>
                            <td className="metric-value positive">{formatCurrency(propSummary.final_equity || 0)}</td>
                            <td className="metric-label">Worst Income</td>
                            <td className="metric-value negative">
                              {formatCurrency(propSummary.worst_annual_cashflow_before_tax || 0)}
                              <span className="year-info"> (Yr {propSummary.worst_cashflow_before_tax_year || 0})</span>
                            </td>
                          </tr>
                          <tr>
                            <td className="metric-label">Total Gross Income</td>
                            <td className={`metric-value ${(propSummary.total_cumulative_cashflow_before_tax || 0) >= 0 ? 'positive' : 'negative'}`}>
                              {formatCurrency(propSummary.total_cumulative_cashflow_before_tax || 0)}
                            </td>
                            <td className="metric-label">Total Net Income</td>
                            <td className={`metric-value ${(propSummary.total_cumulative_net_income || 0) >= 0 ? 'positive' : 'negative'}`}>
                              {formatCurrency(propSummary.total_cumulative_net_income || 0)}
                            </td>
                          </tr>
                          <tr>
                            <td className="metric-label">Tax Benefits</td>
                            <td className="metric-value positive">{formatCurrency(propSummary.total_tax_benefits || 0)}</td>
                            <td className="metric-label">Negative Gearing</td>
                            <td className="metric-value">
                              {propSummary.negative_gearing_years || 0} years
                              <span className="year-info"> ({(propSummary.negative_gearing_percentage || 0).toFixed(1)}%)</span>
                            </td>
                          </tr>
                        </>
                      );
                    })()}
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Charts */}
        <div className="charts-section">
          {/* Chart 1: Equity or Cashflow Before Tax */}
          <div className="chart-container">
            {currentPage === 0 ? (
              <>
                <h3>Total Equity Over Time</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={getCurrentData().filter((year): year is YearlyResult => year !== null)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="year" />
                    <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                    <Tooltip formatter={formatTooltip} />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="totalEquity" 
                      stroke="#10B981" 
                      strokeWidth={3}
                      name="Total Equity"
                      dot={{ r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </>
            ) : (
              <>
                <h3>Property {currentPage} Equity Over Time</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={getCurrentData().filter((year): year is YearlyResult => year !== null)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="year" />
                    <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                    <Tooltip formatter={formatTooltip} />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="totalEquity" 
                      stroke="#10B981" 
                      strokeWidth={3}
                      name="Equity"
                      dot={{ r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </>
            )}
          </div>

          {/* Chart 2: Income breakdown */}
          <div className="chart-container">
            {currentPage === 0 ? (
              <>
                <h3>Net Income Over Time</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={getCurrentData().filter((year): year is YearlyResult => year !== null)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="year" />
                    <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                    <Tooltip formatter={formatTooltip} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="totalNetIncome"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      name="Net Income"
                      dot={renderSignedDot}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </>
            ) : (
              <>
                <h3>Property {currentPage} Net Income</h3>
                <ResponsiveContainer width="100%" height={280}>
                  <LineChart data={getCurrentData().filter((year): year is YearlyResult => year !== null)}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis dataKey="year" />
                    <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                    <Tooltip formatter={formatTooltip} />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="totalNetIncome" 
                      stroke="#10B981" 
                      strokeWidth={2}
                      name="Net Income"
                      dot={renderSignedDot}
                      activeDot={{ r: 5 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </>
            )}
          </div>
        </div>

        {/* Data Table */}
        <div className="data-table-container">
          <h3>
            {currentPage === 0 ? 'Year-by-Year Portfolio Breakdown' : `Property ${currentPage} Year-by-Year`}
          </h3>
          <div className="table-wrapper">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Year</th>
                  <th>Gross Income</th>
                  <th>Tax Benefit</th>
                  <th>Net Income</th>
                  <th>Equity</th>
                  <th>Property Value</th>
                </tr>
              </thead>
              <tbody>
                {getCurrentData().filter((year): year is YearlyResult => year !== null).map((year) => (
                  <tr key={year.year}>
                    <td className="year-cell">{year.year}</td>
                    <td className={(year.totalCashflowBeforeTax || 0) >= 0 ? 'positive' : 'negative'}>
                      {formatCurrency(year.totalCashflowBeforeTax || 0)}
                    </td>
                    <td className="positive">
                      {formatCurrency(year.taxBenefit || 0)}
                    </td>
                    <td className={(year.totalNetIncome || 0) >= 0 ? 'positive' : 'negative'}>
                      {formatCurrency(year.totalNetIncome || 0)}
                    </td>
                    <td>{formatCurrency(year.totalEquity || 0)}</td>
                    <td>{formatCurrency(year.totalPropertyValue || 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimulationResults;
