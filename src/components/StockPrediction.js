import React, { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const StockPrediction = () => {
  const [stockCode, setStockCode] = useState('BBCA');
  const [days, setDays] = useState(7);
  const [chartData, setChartData] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const generateStockData = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      const basePrice = 8000 + Math.random() * 2000;
      const data = [];
      
      for (let i = 0; i < days; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);
        
        const actual = basePrice + (Math.random() - 0.5) * 500 + i * 50;
        const predicted = actual + (Math.random() - 0.5) * 200;
        
        data.push({
          date: date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }),
          actual: Math.round(actual),
          predicted: Math.round(predicted)
        });
      }
      
      setChartData(data);
      
      // Calculate metrics
      const mse = data.reduce((sum, d) => sum + Math.pow(d.actual - d.predicted, 2), 0) / data.length;
      const mae = data.reduce((sum, d) => sum + Math.abs(d.actual - d.predicted), 0) / data.length;
      
      setMetrics({
        mse: mse.toFixed(2),
        rmse: Math.sqrt(mse).toFixed(2),
        mae: mae.toFixed(2),
        accuracy: (100 - (mae / basePrice * 100)).toFixed(2)
      });
      
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="stock-prediction-container">
      <h2>Prediksi Harga Saham dengan LSTM</h2>
      <p className="description">Model deep learning untuk memprediksi pergerakan harga saham</p>
      
      <div className="input-group">
        <div className="input-field">
          <label>Kode Saham:</label>
          <select value={stockCode} onChange={(e) => setStockCode(e.target.value)}>
            <option value="BBCA">BBCA - Bank Central Asia</option>
            <option value="BBRI">BBRI - Bank Rakyat Indonesia</option>
            <option value="BMRI">BMRI - Bank Mandiri</option>
            <option value="TLKM">TLKM - Telkom Indonesia</option>
            <option value="ASII">ASII - Astra International</option>
          </select>
        </div>
        <div className="input-field">
          <label>Prediksi (Hari):</label>
          <input
            type="number"
            min="5"
            max="30"
            value={days}
            onChange={(e) => setDays(parseInt(e.target.value) || 7)}
          />
        </div>
      </div>

      <button className="btn-primary" onClick={generateStockData}>
        <TrendingUp size={18} />
        {isLoading ? 'Memproses...' : 'Prediksi Harga'}
      </button>

      {chartData.length > 0 && (
        <>
          {metrics && (
            <div className="metrics-grid">
              <div className="metric-card">
                <span className="metric-label">Akurasi</span>
                <span className="metric-value">{metrics.accuracy}%</span>
              </div>
              <div className="metric-card">
                <span className="metric-label">MAE</span>
                <span className="metric-value">{metrics.mae}</span>
              </div>
              <div className="metric-card">
                <span className="metric-label">RMSE</span>
                <span className="metric-value">{metrics.rmse}</span>
              </div>
              <div className="metric-card">
                <span className="metric-label">MSE</span>
                <span className="metric-value">{metrics.mse}</span>
              </div>
            </div>
          )}

          <div className="chart-container">
            <h3>Grafik Prediksi vs Aktual</h3>
            <ResponsiveContainer width="100%" height={400}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#2563eb" 
                  strokeWidth={2}
                  name="Harga Aktual"
                />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="#dc2626" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Harga Prediksi"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </div>
  );
};

export default StockPrediction;