import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  LabelList
} from 'recharts';
import './LocalExplanation.css';

const LocalExplanation = ({ explanation, predicted_class }) => {
  const [topN, setTopN] = useState(10);

  const handleChange = (e) => {
    setTopN(parseInt(e.target.value));
  };

  // Take top-N explanations (assumes sorted by importance)
  const topExplanations = explanation.slice(0, topN);

  // Total absolute SHAP impact for percentage calculation
  const totalImpact = topExplanations.reduce(
    (sum, item) => sum + Math.abs(item.shap_value),
    0
  );

  // Prepare data for the bar chart
  const data = topExplanations.map((item) => ({
    feature: item.feature,
    shap_value: item.shap_value,
    percent: ((Math.abs(item.shap_value) / totalImpact) * 100).toFixed(2),
    direction: item.shap_value >= 0 ? 'Increases Approval' : 'Decreases Approval'
  }));

  return (
    <div className="shap-box">
      <h4>🔍 Local Explanation (Top Contributing Features)</h4>
      <p>Predicted Class: {predicted_class === 1 ? "Approved ✅" : "Rejected ❌"}</p>

      <div className='sel-button' style={{ marginBottom: '1rem' }}>
        <label htmlFor="topNSelect">Show Top Features: </label>
        <select id="topNSelect" value={topN} onChange={handleChange}>
          {Array.from({ length: 13 }, (_, i) => i + 3).map(n => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
      </div>

      <ResponsiveContainer width="100%" height={40 * topN}>
        <BarChart
          layout="vertical"
          data={data}
          margin={{ top: 20, right: 40, left: 120, bottom: 20 }}
        >
          <XAxis
            type="number"
            domain={['auto', 'auto']}
            tickFormatter={(val) => val.toFixed(2)}
          />
          <YAxis
            dataKey="feature"
            type="category"
            width={150}
          />
          <Tooltip
            formatter={(value, name, props) => {
              const { payload } = props;
              return [
                `${payload.shap_value.toFixed(3)} (${payload.percent}%)`,
                payload.direction
              ];
            }}
          />
          <Bar dataKey="shap_value">
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.shap_value >= 0 ? '#008000' : '#DC143C'}
              />
            ))}
            <LabelList
              dataKey="percent"
              position="right"
              formatter={(val) => `${val}%`}
              style={{ fontSize: 12 }}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LocalExplanation;

