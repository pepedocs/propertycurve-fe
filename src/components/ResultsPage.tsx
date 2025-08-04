import React from 'react';
import { SimulationResult } from '../types';
import SimulationResults from './SimulationResults';
import './ResultsPage.css';
import { TopNavigation } from './TopNavigation';

interface ResultsPageProps {
  result: SimulationResult;
  onBackToInput: () => void;
  onHomeClick?: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({ result, onBackToInput, onHomeClick }) => {
  return (
    <div className="results-page">
      <TopNavigation 
        title=""
        subtitle=""
        onHomeClick={onHomeClick}
      />
      
      <div className="results-content">
        <div className="results-actions">
          <button onClick={onBackToInput} className="back-to-properties-btn">
            ← Back
          </button>
        </div>
        <SimulationResults result={result} />
      </div>
    </div>
  );
};
