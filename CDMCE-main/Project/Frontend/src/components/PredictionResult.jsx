import CounterfactualTable from './CounterfactualTable';
import { generateSuggestions } from '../utils/suggestionUtils';

import './PredictionResult.css'

const PredictionResult = ({ counterfactuals, originalData }) => {
  return (

    <div className='cf-box'>
      <h3 className='cf-title'>Counterfactual Suggestions</h3>
      {counterfactuals.map((cf, index) => {
        const suggestions = generateSuggestions(originalData, cf);
        return (
          // <div key={index} style={{ marginBottom: '2rem' }}>
          //   <h4>Option {index + 1}</h4>
          //   <CounterfactualTable data={cf} />
          //   <ul>
          //     {suggestions.map((s, i) => (
          //       <li key={i}>
          //         {s.message} &nbsp;
          //         <strong style={{ color: getColorByDifficulty(s.level) }}>
          //           [{s.level}]
          //         </strong>
          //       </li>
          //     ))}
          //   </ul>
          // </div>

          <div key={index} className="cf-container">
            <h4 className='option'>Option {index + 1}</h4>
            <CounterfactualTable data={cf} />
            <ul className="cf-suggestion-list">
              {suggestions.map((s, i) => (
                <li key={i} className="cf-suggestion-item">
                  {s.message} &nbsp;
                  <strong style={{ color: getColorByDifficulty(s.level) }}>
                    [{s.level}]
                  </strong>
                </li>
              ))}
            </ul>
          </div>

        );
      })}
    </div>
  );
};

const getColorByDifficulty = (level) => {
  switch (level) {
    case 'too easy': return 'green';
    case 'easy': return 'limegreen';
    case 'normal': return 'orange';
    case 'hard': return 'orangered';
    case 'too hard': return 'red';
    default: return 'gray';
  }
};

export default PredictionResult;