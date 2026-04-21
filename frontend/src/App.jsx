import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Overview from './Overview';
import MapPage from './MapPage';
import Approach from './Approach';
import './App.css';

export default function App() {
  return (
    <Router>
      <div className="dashboard-layout">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            IDL EWS
          </div>
          <nav className="sidebar-nav">
            <NavLink 
              to="/" 
              className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
              end
            >
              Early Warning
            </NavLink>
            <NavLink 
              to="/map" 
              className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
            >
              Catchment Map
            </NavLink>
            <NavLink 
              to="/approach" 
              className={({ isActive }) => (isActive ? "nav-item active" : "nav-item")}
            >
              Approach & Methodology
            </NavLink>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <header className="topbar">
            <h1 className="page-title">IDL Lake — Early Warning System</h1>
          </header>
          
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/approach" element={<Approach />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}