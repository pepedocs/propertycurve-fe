export interface Property {
  id?: number;
  name: string;
  purchasePrice: number;
  loanAmount: number;
  interestRate: number; // Annual interest rate (e.g., 0.065 for 6.5%)
  weeklyRent: number;
  annualExpenses: number; // Insurance, rates, maintenance, etc.
}

export interface SimulationParams {
  years: number;
  rentGrowthRate: number; // Annual rent growth (e.g., 0.03 for 3%)
  propertyGrowthRate: number; // Annual property value growth
  interestRateShock?: number; // Additional interest rate increase
  shockYear?: number; // Year when shock occurs
  marginalTaxRate: number; // Marginal tax rate for negative gearing benefits
}

export interface PropertyYearlyResult {
  property_name: string;
  year: number;
  cashflow_before_tax: number;
  equity: number;
  property_value: number;
  debt: number;
  rental_income: number;
  interest_expense: number;
  other_expenses: number;
  tax_loss: number;
  tax_benefit: number;
  net_income: number;
}

export interface YearlyResult {
  year: number;
  totalCashflowBeforeTax: number;
  totalEquity: number;
  totalPropertyValue: number;
  totalDebt: number;
  // Negative gearing fields
  rentalIncome: number;
  interestExpense: number;
  otherExpenses: number;
  taxLoss: number; // Negative if loss, positive if profit
  taxBenefit: number; // Tax saved due to negative gearing
  totalNetIncome: number; // Income after tax benefits
  // Per-property breakdown
  propertyResults: PropertyYearlyResult[];
}

export interface PropertySummary {
  property_name: string;
  final_equity: number;
  final_property_value: number;
  final_debt: number;
  worst_annual_cashflow_before_tax: number;
  worst_cashflow_before_tax_year: number;
  worst_annual_net_income: number;
  worst_net_income_year: number;
  total_cumulative_cashflow_before_tax: number;
  total_cumulative_net_income: number;
  total_tax_benefits: number;
  avg_annual_tax_benefit: number;
  total_rental_income: number;
  total_interest_paid: number;
  total_other_expenses: number;
  negative_gearing_years: number;
  negative_gearing_percentage: number;
}

export interface SimulationSummary {
  finalEquity: number;
  finalPropertyValue: number;
  finalDebt: number;
  worstAnnualCashflowBeforeTax: number;
  worstCashflowBeforeTaxYear: number;
  worstAnnualNetIncome: number;
  worstNetIncomeYear: number;
  totalCumulativeCashflowBeforeTax: number;
  totalCumulativeNetIncome: number;
  totalTaxBenefits: number;
  avgAnnualTaxBenefit: number;
  totalRentalIncome: number;
  totalInterestPaid: number;
  totalOtherExpenses: number;
  negativeGearingYears: number;
  negativeGearingPercentage: number;
  yearsSimulated: number;
}

export interface SimulationResult {
  yearlyResults: YearlyResult[];
  summary: SimulationSummary;
  propertySummaries: PropertySummary[];
}
