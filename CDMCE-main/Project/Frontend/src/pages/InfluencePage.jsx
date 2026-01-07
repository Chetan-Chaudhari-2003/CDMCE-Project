import { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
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

import './InfluencePage.css';

function InfluencePage() {


  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <strong>{payload[0].payload.feature}</strong>: {payload[0].value.toFixed(2)}%
        </div>
      );
    }
    return null;
  };








  const [shapData, setShapData] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:5000/shap/global')
      .then(res => {
        const data = res.data;

        // Normalize to percentage of total mean_abs_shap
        const total = data.reduce((sum, item) => sum + Math.abs(item.mean_abs_shap), 0);

        const percentageData = data
          .map(item => ({
            feature: item.feature,
            influence: ((Math.abs(item.mean_abs_shap) / total) * 100),
          }))
          .sort((a, b) => b.influence - a.influence); // Sort descending

        setShapData(percentageData);
      })
      .catch(err => console.error('Failed to load SHAP data', err));
  }, []);

  return (
    <div className="influence-page">
      <Navbar />
      <div className="shap-container">
        <h2>Global Feature Influence (%)</h2>
        <ResponsiveContainer width="100%" height={500}>
          <BarChart
            layout="vertical"
            data={shapData}
            margin={{ top: 20, right: 50, left: 100, bottom: 20 }}
          >
            <XAxis type="number" unit="%" />
            <YAxis type="category" dataKey="feature" width={150} />
            {/* <Tooltip formatter={(value) => `${value.toFixed(2)}%`} /> */}

            <Tooltip content={<CustomTooltip />} />

            <Bar dataKey="influence" fill="#8884d8">
              <LabelList dataKey="influence" position="right" formatter={(v) => `${v.toFixed(1)}%`} />
              {shapData.map((_, index) => (
                <Cell key={`cell-${index}`} fill="#333333" />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default InfluencePage;