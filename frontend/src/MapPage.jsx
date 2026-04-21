import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, ImageOverlay } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapPage() {
  // GeoJSON data kept but not actively rendered for streams
  const [streamData, setStreamData] = useState(null);
  const [catchmentData, setCatchmentData] = useState(null);

  // Checkbox toggles
  const [showStreams, setShowStreams] = useState(true);
  const [showCatchment, setShowCatchment] = useState(true);

  useEffect(() => {
    // Still loading the GeoJSON stream data in background (kept as fallback)
    fetch('/streams.json').then(res => res.json()).then(json => setStreamData(json)).catch(() => {});
    fetch('/catchment_boundary.json').then(res => res.json()).then(json => setCatchmentData(json));
  }, []);

  // Styles
  const catchmentStyle = { color: '#ffc107', weight: 2, fillOpacity: 0.15, fillColor: '#ffc107' };

  // Bounds for the flowpath image overlay — matches delineated catchment boundary exactly
  const flowpathBounds = [
    [17.4756, 78.3804], // SW corner
    [17.4993, 78.4137], // NE corner
  ];

  return (
    <div className="content-wrapper">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '10px' }}>
        <h2 className="page-title" style={{ margin: 0 }}>Interactive Catchment Map</h2>
        
        <div className="card" style={{ margin: 0, padding: '10px 20px', display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
          <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 500 }}>
            <input 
              type="checkbox" 
              checked={showStreams} 
              onChange={() => setShowStreams(!showStreams)} 
              style={{ accentColor: '#0dcaf0', width: '16px', height: '16px' }}
            /> 
            Stream Network
          </label>
          <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 500 }}>
            <input 
              type="checkbox" 
              checked={showCatchment} 
              onChange={() => setShowCatchment(!showCatchment)} 
              style={{ accentColor: '#ffc107', width: '16px', height: '16px' }}
            /> 
            Delineated Catchment
          </label>
        </div>
      </div>

      <div className="grid-2">
        <div className="card" style={{ padding: 0, overflow: 'hidden', height: '600px' }}>
          <MapContainer 
            center={[17.487, 78.397]} 
            zoom={14} 
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer 
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            
            {/* Delineated Catchment Boundary */}
            {showCatchment && catchmentData && (
              <GeoJSON key="catchment" data={catchmentData} style={catchmentStyle} />
            )}

            {/* Stream Network — flowpath.png image overlay */}
            {showStreams && (
              <ImageOverlay
                url="/flowpath.png"
                bounds={flowpathBounds}
                opacity={0.85}
                zIndex={500}
              />
            )}

            {/* GeoJSON stream data loaded but not rendered (kept as data fallback) */}
            {/* {streamData && <GeoJSON data={streamData} style={streamStyle} />} */}
            
          </MapContainer>
        </div>

        <div className="card">
          <div className="card-title">Map Legend & Details</div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            <div style={{ padding: '15px', borderRadius: '10px', background: showStreams ? '#e8f8fb' : '#f8f9fa', border: `2px solid ${showStreams ? '#0dcaf0' : '#e9ecef'}`, transition: 'all 0.2s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ width: '14px', height: '14px', borderRadius: '3px', background: '#0dcaf0' }}></span>
                <h4 style={{ margin: 0, color: '#0dcaf0' }}>Drainage Network</h4>
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Flow path overlay showing the complete stream network draining into IDL Lake. Derived from DEM-based flow accumulation analysis in QGIS.
              </p>
              <div style={{ display: 'flex', gap: '20px', marginTop: '10px', fontSize: '0.85rem' }}>
                <span><strong>Stream Order:</strong> 4</span>
                <span><strong>Count:</strong> 40</span>
              </div>
            </div>

            <div style={{ padding: '15px', borderRadius: '10px', background: showCatchment ? '#fff8e1' : '#f8f9fa', border: `2px solid ${showCatchment ? '#ffc107' : '#e9ecef'}`, transition: 'all 0.2s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <span style={{ width: '14px', height: '14px', borderRadius: '3px', background: '#ffc107' }}></span>
                <h4 style={{ margin: 0, color: '#e6a800' }}>Delineated Watershed Boundary</h4>
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Total hydrological catchment area. Any rainfall within this boundary eventually contributes to the lake's water level. The zone is &gt;75% urbanized.
              </p>
              <div style={{ display: 'flex', gap: '15px', marginTop: '10px', fontSize: '0.85rem', flexWrap: 'wrap' }}>
                <span><strong>Area:</strong> 6.8 km²</span>
                <span><strong>Perimeter:</strong> 22,490 m</span>
                <span><strong>Slope:</strong> 0.4</span>
              </div>
            </div>

            <div style={{ padding: '15px', background: '#f8f9fa', borderRadius: '8px', border: '1px solid #dee2e6' }}>
              <p style={{ fontSize: '0.85rem', color: '#6c757d', marginBottom: 0 }}>
                <strong>GIS Source:</strong> Data derived from QGIS using DEM (Digital Elevation Model) analysis and historical toposheets. Stream overlay generated from flow accumulation raster.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
