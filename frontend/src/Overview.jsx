import { useEffect, useState } from 'react';
import axios from 'axios';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  LogarithmicScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function Overview() {
  const [data, setData] = useState(null);
  const [selectedYear, setSelectedYear] = useState(2026);
  const [customStart, setCustomStart] = useState('2026-01-01');
  const [customEnd, setCustomEnd] = useState('2026-12-31');
  const [customWarnings, setCustomWarnings] = useState(null);
  const [customLoading, setCustomLoading] = useState(false);

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/yearly-projections?year=${selectedYear}`)
      .then(res => setData(res.data))
      .catch(err => console.error("Failed to fetch yearly projections", err));
  }, [selectedYear]);

  const fetchCustomWarnings = () => {
    setCustomLoading(true);
    axios.get(`http://127.0.0.1:8000/api/warnings?start_date=${customStart}&end_date=${customEnd}`)
      .then(res => setCustomWarnings(res.data.warnings || []))
      .catch(err => {
        console.error("Failed to fetch custom warnings", err);
        setCustomWarnings([]);
      })
      .finally(() => setCustomLoading(false));
  };

  const yearOptions = Array.from({ length: 2060 - 2015 + 1 }, (_, i) => 2015 + i);

  // Compute Yearly Warnings
  let yearlyWarnings = [];
  if (data && data.rainfall) {
    data.rainfall.forEach((r, i) => {
      if (r >= 50) {
        yearlyWarnings.push({
          date: data.dates[i],
          rainfall: r,
          level: r > 100 ? 'Critical' : (r > 70 ? 'Red Alert' : 'Yellow Alert')
        });
      }
    });
  }

  const getAlertColor = (level) => {
    if (level === 'Critical') return '#5c162e';
    if (level === 'Red Alert') return '#dc3545';
    return '#ffc107';
  };

  const getBarColor = (r) => {
    if (r > 100) return '#5c162e';
    if (r > 70) return '#dc3545';
    if (r > 50) return '#ffc107';
    return '#0d6efd';
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'top' },
      title: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => `Rainfall: ${context.parsed.y.toFixed(1)} mm`
        }
      }
    },
    scales: {
      y: { beginAtZero: true, title: { display: true, text: 'Rainfall (mm)' } },
      x: { title: { display: true, text: 'Date' } }
    }
  };

  return (
    <div className="content-wrapper">

      <div className="metric-grid" style={{ marginBottom: '30px' }}>
        <div className="metric-card">
          <div className="metric-label">Prediction Model</div>
          <div className="metric-value" style={{ fontSize: '1.2rem' }}>Random Forest</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>R² Score: 0.48</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Climate Scenario</div>
          <div className="metric-value" style={{ fontSize: '1.2rem' }}>SSP2-4.5</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>Medium Emissions Pathway</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Forecast Window</div>
          <div className="metric-value" style={{ fontSize: '1.2rem' }}>2015 – 2060</div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '8px' }}>Daily Resolution</div>
        </div>
      </div>

      {yearlyWarnings.length > 0 && (
        <div className="card" style={{ marginBottom: '30px', borderLeft: '4px solid #dc3545' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '15px', color: '#dc3545' }}>⚠️ Flood Risk Alerts — {selectedYear}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
            {yearlyWarnings.map((w, i) => (
              <div key={i} style={{ padding: '10px', background: '#f8f9fa', borderRadius: '8px', borderLeft: `4px solid ${getAlertColor(w.level)}` }}>
                <div style={{ fontWeight: 'bold' }}>{w.date}</div>
                <div style={{ color: 'var(--text-muted)' }}>{w.rainfall.toFixed(1)} mm</div>
                <div style={{ fontSize: '0.85rem', marginTop: '5px', fontWeight: 'bold', color: getAlertColor(w.level) }}>{w.level}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card" style={{ marginBottom: '30px' }}>
        <div className="card-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <span>Daily Rainfall Projections</span>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #ccc' }}
            >
              {yearOptions.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="chart-container" style={{ minHeight: '400px' }}>
          {data && data.dates && data.dates.length > 0 ? (
            <Bar
              data={{
                labels: data.dates,
                datasets: [
                  {
                    label: `Daily Rainfall in ${selectedYear} (mm)`,
                    data: data.rainfall,
                    backgroundColor: data.rainfall.map(r => getBarColor(r)),
                    borderRadius: 4
                  }
                ]
              }}
              options={chartOptions}
            />
          ) : (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
              {data ? "No data available for this year." : "Loading chart data..."}
            </div>
          )}
        </div>
      </div>

      {/* Peak Discharge Table */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '5px' }}>Peak Discharge vs Rainfall Intensity</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '15px' }}>
          Rational Method: <strong>Q = (C × I × A) / 3.6</strong> &nbsp;|&nbsp; C = 0.7 (urban) &nbsp;|&nbsp; A = 6.08 km²
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', textAlign: 'center' }}>
            <thead>
              <tr style={{ background: '#f1f3f5' }}>
                <th style={{ padding: '10px 12px', borderBottom: '2px solid #dee2e6', textAlign: 'left' }}>Rainfall Intensity (mm/hr)</th>
                <th style={{ padding: '10px 12px', borderBottom: '2px solid #dee2e6' }}>Peak Discharge Q (m³/s)</th>
                <th style={{ padding: '10px 12px', borderBottom: '2px solid #dee2e6' }}>Alert Level</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 21 }, (_, i) => {
                const intensity = i * 5;
                const q = (0.7 * intensity * 6.08) / 3.6;
                let alertLevel = '—';
                let rowBg = 'transparent';
                let alertColor = 'var(--text-muted)';
                if (intensity > 100) { alertLevel = 'Critical'; rowBg = '#f5e0e6'; alertColor = '#5c162e'; }
                else if (intensity > 70) { alertLevel = 'Critical'; rowBg = '#f5e0e6'; alertColor = '#5c162e'; }
                else if (intensity > 50) { alertLevel = 'Red Alert'; rowBg = '#fde8ea'; alertColor = '#dc3545'; }
                else if (intensity > 30) { alertLevel = 'Yellow Alert'; rowBg = '#fff9e6'; alertColor = '#e6a800'; }
                else { alertLevel = 'Normal'; }
                return (
                  <tr key={intensity} style={{ background: rowBg, transition: 'background 0.2s' }}>
                    <td style={{ padding: '8px 12px', borderBottom: '1px solid #eee', textAlign: 'left', fontWeight: intensity === 50 ? 'bold' : 'normal' }}>{intensity}</td>
                    <td style={{ padding: '8px 12px', borderBottom: '1px solid #eee', fontWeight: 'bold' }}>{q.toFixed(2)}</td>
                    <td style={{ padding: '8px 12px', borderBottom: '1px solid #eee', fontWeight: 'bold', color: alertColor }}>{alertLevel}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '1.2rem', marginBottom: '15px' }}>Custom Timeframe Warnings</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '15px' }}>
          Select a date range to search for all projected rainfall alerts (Yellow &gt; 50mm, Red &gt; 70mm, Critical &gt; 100mm).
        </p>
        <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-end', marginBottom: '20px', flexWrap: 'wrap' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '5px', fontWeight: 'bold' }}>Start Date</label>
            <input type="date" value={customStart} onChange={e => setCustomStart(e.target.value)} style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '0.95rem' }} />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '5px', fontWeight: 'bold' }}>End Date</label>
            <input type="date" value={customEnd} onChange={e => setCustomEnd(e.target.value)} style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '0.95rem' }} />
          </div>
          <div>
            <button
              onClick={fetchCustomWarnings}
              disabled={customLoading}
              style={{
                padding: '11px 28px',
                background: customLoading ? '#6c757d' : '#dc3545',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                cursor: customLoading ? 'not-allowed' : 'pointer',
                fontWeight: 'bold',
                fontSize: '0.95rem',
                boxShadow: '0 2px 8px rgba(220,53,69,0.3)',
                transition: 'all 0.2s'
              }}
            >
              {customLoading ? '⏳ Searching...' : '🔍 Find Warnings'}
            </button>
          </div>
        </div>

        {customWarnings && customWarnings.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
            {customWarnings.map((w, i) => (
              <div key={i} style={{ padding: '10px', background: '#f8f9fa', borderRadius: '8px', borderLeft: `4px solid ${getAlertColor(w.level)}` }}>
                <div style={{ fontWeight: 'bold' }}>{w.date}</div>
                <div style={{ color: 'var(--text-muted)' }}>{w.rainfall.toFixed(1)} mm</div>
                <div style={{ fontSize: '0.85rem', marginTop: '5px', fontWeight: 'bold', color: getAlertColor(w.level) }}>{w.level}</div>
              </div>
            ))}
          </div>
        ) : customWarnings && customWarnings.length === 0 ? (
          <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '8px', color: 'var(--text-muted)' }}>
            No severe rainfall warnings found in this timeframe.
          </div>
        ) : null}
      </div>
    </div>
  );
}
