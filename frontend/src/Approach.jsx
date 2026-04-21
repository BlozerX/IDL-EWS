import React from 'react';

const stepBadge = { width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #0d6efd, #0dcaf0)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 };

export default function Approach() {
  return (
    <div className="content-wrapper approach-page">
      <h2 className="page-title" style={{ marginBottom: '10px' }}>Approach & Methodology</h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '30px' }}>
        End-to-end pipeline: from data acquisition to flood early warning for IDL Lake, Kukatpally.
      </p>

      {/* Study Area */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--primary-color)' }}>Study Area — IDL Lake (Rangadhamuni Kunta)</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <p style={{ lineHeight: '1.7', marginBottom: '15px' }}>
              <strong>Location:</strong> Kukatpally, Medchal-Malkajgiri District, Hyderabad (17.484°N, 78.412°E). Part of the Musi River Sub-basin, connected to the Tank Cascade System — Yellamma Kunta Cheruvu (North) and Hussain Sagar Lake (South).
            </p>
            <p style={{ lineHeight: '1.7' }}>
              <strong>Why this site?</strong> History of rapid water rise during short-duration, high-intensity rainfall — especially the infamous floods in 2000. Proximity to residential colonies (IDL Colony) and critical road infrastructure.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Catchment Area</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>6.08 km²</div>
            </div>
            <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Lake Area (2023)</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>39.6 Acres</div>
            </div>
            <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Full Tank Level</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>+100.0 m</div>
            </div>
            <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '10px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Urbanization</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>&gt;75%</div>
            </div>
          </div>
        </div>
      </div>

      {/* DAS Architecture */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--primary-color)' }}>Data Acquisition System (DAS)</h3>
        <p style={{ lineHeight: '1.7', marginBottom: '15px' }}>
          The DAS provides an automated, end-to-end workflow that enables users to retrieve geospatial data directly from the web by entering a latitude and longitude — querying open sources such as <strong>USGS, IRIS/FDSN, Copernicus, and NOAA</strong> to download raw data files instantly.
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '20px' }}>
          <div style={{ padding: '20px', background: '#e8f4fd', borderRadius: '12px', border: '1px solid #bee5eb' }}>
            <h4 style={{ color: '#0d6efd', marginBottom: '10px' }}>Dynamic Hydrological Inputs</h4>
            <ul style={{ paddingLeft: '20px', margin: 0, color: '#495057' }}>
              <li style={{ marginBottom: '8px' }}><strong>Nature:</strong> Time-variant, Real-time</li>
              <li style={{ marginBottom: '8px' }}><strong>Source:</strong> Rain gauges, flow measurement points</li>
              <li><strong>Variables:</strong> Rainfall intensity (Rₜ), water quality (DO, TDS)</li>
            </ul>
          </div>
          <div style={{ padding: '20px', background: '#e8f5e9', borderRadius: '12px', border: '1px solid #c8e6c9' }}>
            <h4 style={{ color: '#198754', marginBottom: '10px' }}>Static Non-Hydrological Inputs</h4>
            <ul style={{ paddingLeft: '20px', margin: 0, color: '#495057' }}>
              <li style={{ marginBottom: '8px' }}><strong>Nature:</strong> Time-invariant, Spatial</li>
              <li style={{ marginBottom: '8px' }}><strong>Source:</strong> GHMC Records, Satellite GIS</li>
              <li><strong>Variables:</strong> DEM (30m), Drainage network, FTL boundary, LULC</li>
            </ul>
          </div>
        </div>

        {/* Variables & Data Sources Table */}
        <h4 style={{ marginTop: '25px', marginBottom: '12px' }}>Variables & Data Sources</h4>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ background: '#f8f9fa', textAlign: 'left' }}>
                <th style={{ padding: '10px 15px', borderBottom: '2px solid #dee2e6' }}>Domain</th>
                <th style={{ padding: '10px 15px', borderBottom: '2px solid #dee2e6' }}>Data Source</th>
                <th style={{ padding: '10px 15px', borderBottom: '2px solid #dee2e6' }}>Key Variables</th>
                <th style={{ padding: '10px 15px', borderBottom: '2px solid #dee2e6' }}>Application</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>Atmospheric</td><td style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>ERA5</td><td style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>hurs, tas, psds</td><td style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>ML Feature Input</td></tr>
              <tr><td style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>Hydrological</td><td style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>IMD / Formulated</td><td style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>Rainfall, Discharge (Q)</td><td style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>Model Training / Flow Calc</td></tr>
              <tr><td style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>Topographic</td><td style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>USGS / QGIS</td><td style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>DEM, Flow Channels</td><td style={{ padding: '10px 15px', borderBottom: '1px solid #eee' }}>Catchment Delineation</td></tr>
              <tr><td style={{ padding: '10px 15px' }}>Institutional</td><td style={{ padding: '10px 15px' }}>GHMC / News</td><td style={{ padding: '10px 15px' }}>FTL, Proxy Flood Data</td><td style={{ padding: '10px 15px' }}>Alert Threshold Calibration</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Watershed Delineation */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--primary-color)' }}>Watershed Delineation & DEM Processing</h3>
        <div className="grid-2" style={{ gap: '25px' }}>
          <div>
            <h4 style={{ marginBottom: '12px' }}>DEM Processing Pipeline</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {['Imported DEM into QGIS', 'Filled sinks (depression removal)', 'Generated flow direction (D8 algorithm)', 'Generated flow accumulation raster', 'Defined outlet point at IDL Lake', 'Delineated watershed using accumulation threshold'].map((step, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ ...stepBadge, width: '30px', height: '30px', fontSize: '0.8rem' }}>{i + 1}</div>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{step}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 style={{ marginBottom: '12px' }}>Catchment Characteristics</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {[
                ['Watershed Area', '6.8 km²'],
                ['Watershed Length', '423 m'],
                ['Perimeter', '22,490 m'],
                ['Stream Order', '4'],
                ['Stream Count', '40'],
                ['Slope', '0.4'],
              ].map(([label, value], i) => (
                <div key={i} style={{ padding: '12px', background: '#f8f9fa', borderRadius: '8px' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{label}</div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Discharge Calculation */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--primary-color)' }}>Discharge Rate Estimation</h3>
        <div className="grid-2" style={{ gap: '25px' }}>
          <div>
            <p style={{ lineHeight: '1.7', marginBottom: '15px' }}>
              Peak discharge estimated using the <strong>Rational Method</strong>:
            </p>
            <div style={{ padding: '20px', background: '#f8f9fa', borderRadius: '12px', textAlign: 'center', fontFamily: 'serif', fontSize: '1.3rem', marginBottom: '15px' }}>
              Q = (C × I × A) / 3.6
            </div>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)' }}>
              <li><strong>Q</strong> = Peak discharge (m³/s)</li>
              <li><strong>C</strong> = Runoff coefficient</li>
              <li><strong>I</strong> = Rainfall intensity (mm/hr)</li>
              <li><strong>A</strong> = Catchment area (km²)</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '12px' }}>Parameters Used</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[
                ['Runoff Coefficient (C)', '0.7', 'Urban catchment'],
                ['Rainfall Intensity (I)', '50 mm/hr', 'Design storm'],
                ['Catchment Area (A)', '6.08 km²', 'Delineated'],
                ['DEM Resolution', '30 m', 'USGS SRTM'],
              ].map(([label, value, note], i) => (
                <div key={i} style={{ padding: '12px', background: '#f8f9fa', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>{label}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{note}</div>
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#0d6efd' }}>{value}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '15px', padding: '15px', background: '#e8f4fd', borderRadius: '10px', textAlign: 'center', border: '2px solid #0d6efd' }}>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Estimated Peak Discharge</div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#0d6efd' }}>Q ≈ 59 m³/s</div>
            </div>
          </div>
        </div>
      </div>

      {/* Lake Area Change */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--primary-color)' }}>Lake Area Change Quantification</h3>
        <div style={{ display: 'flex', gap: '30px', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
          <div style={{ padding: '25px', background: '#f8f9fa', borderRadius: '12px', textAlign: 'center', minWidth: '180px' }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '5px' }}>2013</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>40.6 Acres</div>
          </div>
          <div style={{ fontSize: '2rem', color: '#dc3545' }}>→</div>
          <div style={{ padding: '25px', background: '#f8d7da', borderRadius: '12px', textAlign: 'center', minWidth: '180px', border: '2px solid #dc3545' }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '5px' }}>2023</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#dc3545' }}>39.6 Acres</div>
          </div>
          <div style={{ padding: '25px', background: '#fff3cd', borderRadius: '12px', textAlign: 'center', minWidth: '180px' }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '5px' }}>Reduction</div>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#e6a800' }}>-1.0 Acre</div>
          </div>
        </div>
      </div>

      {/* Step-by-Step Methodology */}
      <div className="card" style={{ marginBottom: '30px' }}>
        <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', color: 'var(--primary-color)' }}>Research Methodology</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {[
            ['Spatial Baseline Preparation', 'IDL Lake and its catchment delineated using toposheets and GIS-based DEM (30m). Lake morphology, drainage network (existing and disappeared channels), and FTL boundary are mapped to identify flood-prone zones.'],
            ['Hydrological Input Integration', 'Real-time rainfall data and water level acquired from records. Runoff generation estimated using rainfall intensity and catchment characteristics (high built-up, low infiltration, C = 0.7).'],
            ['Lake Response Assessment', 'Estimated inflow (stormwater + sewage) combined with current lake storage condition. Lake water level response evaluated under near-FTL conditions.'],
            ['Threshold Analysis & Alert Logic', 'Available storage capacity (FTL − current water level) compared with predicted inflow. If predicted level exceeds FTL, the system identifies inundation risk and triggers graduated flood warnings.'],
          ].map(([title, desc], i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '15px' }}>
              <div style={stepBadge}>{i + 1}</div>
              <div>
                <h4 style={{ margin: '0 0 5px 0', fontSize: '1.1rem' }}>{title}</h4>
                <p style={{ margin: 0, color: 'var(--text-muted)' }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ML & DSS side-by-side */}
      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize: '1.3rem', marginBottom: '15px', color: 'var(--primary-color)' }}>ML Prediction Engine</h3>
          <p style={{ marginBottom: '10px' }}>
            The <strong>Random Forest</strong> model was trained on historical ERA-5 climate variables under the <strong>SSP2-4.5</strong> (Medium Emissions) scenario to project daily rainfall from 2015–2060.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '15px' }}>
            <div style={{ padding: '12px', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Model</div>
              <div style={{ fontWeight: 'bold' }}>Random Forest</div>
            </div>
            <div style={{ padding: '12px', background: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>R² Score</div>
              <div style={{ fontWeight: 'bold' }}>0.48</div>
            </div>
          </div>
          <ul style={{ paddingLeft: '20px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <li><strong>Increasing Trend:</strong> Long-term escalating trend in rainfall expected through 2060.</li>
            <li><strong>Monsoon Intensification:</strong> Significant intensity spikes during core monsoon months (June–Sept).</li>
            <li><strong>Dominant Predictor:</strong> Relative humidity (hurs) contributes &gt;60% to the model's decisions.</li>
            <li><strong>Decadal Escalation:</strong> Step-wise increase across 2015–2030, 2031–2045, and 2046–2060.</li>
          </ul>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.3rem', marginBottom: '15px', color: 'var(--primary-color)' }}>Decision Support System (DSS)</h3>
          <p style={{ marginBottom: '10px' }}>
            An integrated computer-based system that combines hydrological models, real-time data, and user-friendly interfaces to assist authorities during complex flood events.
          </p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '15px' }}>
            Utilizes "Water Cover Area" analysis to correlate rainfall volume with spatial expansion of the lake body.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ padding: '15px', background: '#fff3cd', borderRadius: '8px', borderLeft: '4px solid #ffc107' }}>
              <strong>Level 1: Yellow Alert (Warning)</strong><br/>
              Trigger: Rainfall &gt; 50mm. Action: Stakeholder notification; increased monitoring frequency.
            </div>
            <div style={{ padding: '15px', background: '#f8d7da', borderRadius: '8px', borderLeft: '4px solid #dc3545' }}>
              <strong>Level 2: Red Alert (Emergency)</strong><br/>
              Trigger: Rainfall &gt; 70mm. Action: Emergency response trigger; evacuation protocols for IDL Colony.
            </div>
            <div style={{ padding: '15px', background: '#5c162e', borderRadius: '8px', borderLeft: '4px solid #3b0e1d', color: '#fff' }}>
              <strong>Level 3: Critical Alert</strong><br/>
              Trigger: Rainfall &gt; 100mm. Severe inundation risk. Immediate evacuation protocol.
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
