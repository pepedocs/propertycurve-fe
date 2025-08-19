import React from 'react';
import './DocumentationPage.css';
import { TopNavigation } from './TopNavigation';

interface DocumentationPageProps {
  onHomeClick?: () => void;
}

export const DocumentationPage: React.FC<DocumentationPageProps> = ({ onHomeClick }) => {
  return (
    <div className="documentation-page">
      <TopNavigation 
        title=""
        subtitle=""
        onHomeClick={onHomeClick}
      />
      
      <div className="documentation-container">
        <div className="documentation-header">
          <h1>PropertyCurve Documentation</h1>
          <p className="documentation-subtitle">
            Comprehensive guide to analyzing your investment property portfolio
          </p>
        </div>

        <div className="documentation-content">
          <section className="doc-section">
            <h2>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#424242"/>
              </svg>
              Getting Started
            </h2>
            <div className="doc-content">
              <p>
                PropertyCurve is a powerful investment analysis tool designed for real estate investors 
                to evaluate property performance, cash flow projections, and tax benefits over time.
              </p>
              
              <h3>Key Features</h3>
              <ul>
                <li><strong>Portfolio Management:</strong> Add, edit, and manage multiple investment properties</li>
                <li><strong>Cash Flow Analysis:</strong> Project rental income, expenses, and net cash flow</li>
                <li><strong>Negative Gearing Benefits:</strong> Calculate tax savings from investment property losses</li>
                <li><strong>Growth Projections:</strong> Model property value and rental growth over time</li>
                <li><strong>Scenario Analysis:</strong> Test interest rate shocks and market changes</li>
              </ul>
            </div>
          </section>

          <section className="doc-section">
            <h2>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill="#424242"/>
              </svg>
              Property Management
            </h2>
            <div className="doc-content">
              <h3>Adding Properties</h3>
              <p>Click the "Add Property" button to create a new investment property. You'll need to provide:</p>
              <ul>
                <li><strong>Property Name:</strong> A descriptive name for identification</li>
                <li><strong>Purchase Price:</strong> The total acquisition cost</li>
                <li><strong>Loan Amount:</strong> Initial mortgage/loan balance</li>
                <li><strong>Interest Rate:</strong> Annual interest rate (e.g., 6.5% = 0.065)</li>
                <li><strong>Weekly Rent:</strong> Current weekly rental income</li>
                <li><strong>Annual Expenses:</strong> Yearly costs (insurance, rates, maintenance, etc.)</li>
              </ul>

              <h3>Property Metrics</h3>
              <p>For each property, PropertyCurve automatically calculates:</p>
              <ul>
                <li><strong>Annual Rent:</strong> Total yearly rental income based on weekly rent payments</li>
                <li><strong>Gross Yield:</strong> Annual rental income as a percentage of purchase price before expenses</li>
                <li><strong>Net Yield:</strong> Annual rental income minus expenses as a percentage of purchase price</li>
                <li><strong>Monthly Loan Payment:</strong> Principal and interest payment using standard loan amortization</li>
                <li><strong>Cash Flow:</strong> Net annual income after all loan payments and expenses</li>
              </ul>
              <p><em>See <a href="#mathematical-formulas" className="formula-link">Mathematical Formulas</a> section for detailed calculations.</em></p>
            </div>
          </section>

          <section className="doc-section">
            <h2>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" fill="#424242"/>
              </svg>
              Analysis Parameters
            </h2>
            <div className="doc-content">
              <h3>Simulation Settings</h3>
              <p>Configure your analysis with these parameters:</p>
              <ul>
                <li><strong>Analysis Years:</strong> Time horizon for projections (typically 10-30 years)</li>
                <li><strong>Rent Growth Rate:</strong> Annual rental increase percentage</li>
                <li><strong>Property Growth Rate:</strong> Annual property value appreciation</li>
                <li><strong>Marginal Tax Rate:</strong> Your personal income tax rate for negative gearing calculations</li>
                <li><strong>Interest Rate Shock:</strong> (Optional) Additional interest rate increase to test</li>
                <li><strong>Shock Year:</strong> When the interest rate increase occurs</li>
              </ul>

              <h3>Australian Tax Context</h3>
              <p>
                PropertyCurve is optimized for Australian property investment taxation, including:
              </p>
              <ul>
                <li><strong>Negative Gearing Tax Benefit:</strong> Tax savings when property expenses exceed rental income</li>
                <li><strong>After-Tax Cash Flow:</strong> Cash flow including tax benefits from negative gearing</li>
                <li><strong>Effective Interest Rate:</strong> Actual cost of borrowing after tax deductions</li>
                <li><strong>Depreciation Benefits:</strong> Building depreciation allowances where applicable</li>
              </ul>
              <p><em>See <a href="#mathematical-formulas" className="formula-link">Mathematical Formulas</a> section for tax calculation details.</em></p>
            </div>
          </section>

          <section className="doc-section">
            <h2>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 11H7v6h2v-6zm4 0h-2v6h2v-6zm4 0h-2v6h2v-6zm2.5-5H20v2H4V6h1.5l.5-.5L8 3h8l2 2.5z" fill="#424242"/>
              </svg>
              Understanding Results
            </h2>
            <div className="doc-content">
              <h3>Key Metrics Summary</h3>
              <p>The analysis provides comprehensive metrics including:</p>
              <ul>
                <li><strong>Final Equity:</strong> Property value minus remaining debt at the end of analysis period</li>
                <li><strong>Property Value Growth:</strong> Projected property value using compound growth rates</li>
                <li><strong>Rental Growth:</strong> Future rental income based on annual growth assumptions</li>
                <li><strong>Remaining Debt:</strong> Outstanding loan balance after scheduled payments</li>
                <li><strong>Cumulative Cash Flow:</strong> Total cash flow including tax benefits over entire period</li>
                <li><strong>Total Return:</strong> Overall investment return including equity gains and cash flow</li>
                <li><strong>Annualized Return:</strong> Compound annual growth rate of total investment return</li>
              </ul>
              <p><em>See <a href="#mathematical-formulas" className="formula-link">Mathematical Formulas</a> section for detailed calculation methods.</em></p>

              <h3>Visual Analysis</h3>
              <p>Interactive charts show:</p>
              <ul>
                <li>Year-by-year cash flow projections</li>
                <li>Property value growth over time</li>
                <li>Equity building trajectory</li>
                <li>Tax benefit trends</li>
              </ul>
            </div>
          </section>

          <section className="doc-section" id="mathematical-formulas">
            <h2>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-8 12H9.5v-2H11v-2H9.5V9H11V7H9.5v2H11v2H9.5v2H11v2zm6-1h-2v-1.5h-1V11h1V9.5h-1V8h1V6.5h1V8h1v1.5h-1V11h1v1.5h-1V14z" fill="#424242"/>
              </svg>
              Mathematical Formulas
            </h2>
            <div className="doc-content">
              <h3>Core Financial Calculations</h3>
              
              <h4>Monthly Loan Payment (Principal & Interest)</h4>
              <div className="formula-block">
                <code>PMT = P × [r(1+r)ⁿ] ÷ [(1+r)ⁿ-1]</code>
                <p>Where: P = Principal, r = Monthly Rate (Annual Rate ÷ 12), n = Total Payments (Years × 12)</p>
              </div>

              <h4>Property Value Projection</h4>
              <div className="formula-block">
                <code>FV = PV × (1 + g)ⁿ</code>
                <p>Where: FV = Future Value, PV = Present Value, g = Growth Rate, n = Years</p>
              </div>

              <h4>Rental Income Projection</h4>
              <div className="formula-block">
                <code>Future Rent = Current Rent × (1 + rent_growth_rate)ⁿ</code>
              </div>

              <h4>Loan Balance After n Payments</h4>
              <div className="formula-block">
                <code>Remaining = P × [(1+r)ᴺ - (1+r)ⁿ] ÷ [(1+r)ᴺ - 1]</code>
                <p>Where: N = Total loan term, n = Payments made</p>
              </div>

              <h3>Tax and Cash Flow Calculations</h3>

              <h4>Annual Cash Flow (Before Tax)</h4>
              <div className="formula-block">
                <code>Cash Flow = Rental Income - Interest Payment - Other Expenses</code>
              </div>

              <h4>Tax Benefit (Negative Gearing)</h4>
              <div className="formula-block">
                <code>Tax Benefit = max(0, (Interest + Expenses - Rental Income) × Tax Rate)</code>
              </div>

              <h4>After-Tax Cash Flow</h4>
              <div className="formula-block">
                <code>After-Tax CF = Before-Tax CF + Tax Benefit</code>
              </div>

              <h3>Return Metrics</h3>

              <h4>Gross Rental Yield</h4>
              <div className="formula-block">
                <code>Gross Yield = (Annual Rent ÷ Purchase Price) × 100</code>
              </div>

              <h4>Net Rental Yield</h4>
              <div className="formula-block">
                <code>Net Yield = ((Annual Rent - Annual Expenses) ÷ Purchase Price) × 100</code>
              </div>

              <h4>Total Return on Investment</h4>
              <div className="formula-block">
                <code>Total ROI = ((Final Equity + Cumulative Cash Flow) ÷ Initial Deposit) - 1</code>
              </div>

              <h4>Compound Annual Growth Rate (CAGR)</h4>
              <div className="formula-block">
                <code>CAGR = [(Ending Value ÷ Beginning Value)^(1/years)] - 1</code>
              </div>

              <h4>Effective Interest Rate (After Tax)</h4>
              <div className="formula-block">
                <code>Effective Rate = Interest Rate × (1 - Marginal Tax Rate)</code>
              </div>

              <h4>Property Equity at Year n</h4>
              <div className="formula-block">
                <code>Equity = Property Value(n) - Remaining Debt(n)</code>
              </div>

              <h4>Annual Depreciation (Building)</h4>
              <div className="formula-block">
                <code>Depreciation = Building Value × 2.5%</code>
                <p>Based on Australian Tax Office building depreciation rate</p>
              </div>
            </div>
          </section>

          <section className="doc-section">
            <h2>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11 18h2v-2h-2v2zm1-16C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15h4v-2H9v2zm0-4h4v-6H9v6z" fill="#424242"/>
              </svg>
              Best Practices
            </h2>
            <div className="doc-content">
              <h3>Investment Analysis Tips</h3>
              <ul>
                <li><strong>Conservative Estimates:</strong> Use realistic rent growth rates (2-4% annually)</li>
                <li><strong>Include All Costs:</strong> Factor in maintenance, vacancy periods, and management fees</li>
                <li><strong>Test Scenarios:</strong> Run analysis with different interest rates and growth assumptions</li>
                <li><strong>Long-term View:</strong> Property investment typically requires 10+ year holding periods</li>
                <li><strong>Cash Flow Planning:</strong> Ensure adequate reserves for negative cash flow periods</li>
              </ul>

              <h3>Market Considerations</h3>
              <ul>
                <li>Property cycles typically last 7-10 years</li>
                <li>Interest rates can significantly impact cash flow</li>
                <li>Location and property type affect growth rates</li>
                <li>Tax laws may change over the investment period</li>
              </ul>
            </div>
          </section>

          <section className="doc-section">
            <h2>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-5 14H4v-6h11v6zm0-8H4V8h11v2zm5 8h-4V8h4v10z" fill="#424242"/>
              </svg>
              Disclaimers
            </h2>
            <div className="doc-content">
              <p><strong>Important Notice:</strong></p>
              <ul>
                <li>PropertyCurve provides analysis tools for educational and planning purposes only</li>
                <li>Results are projections based on assumptions and may not reflect actual outcomes</li>
                <li>Consult qualified financial and tax professionals before making investment decisions</li>
                <li>Past performance does not guarantee future results</li>
                <li>Property investment carries significant financial risks</li>
                <li>Tax laws and rates may change, affecting investment returns</li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
