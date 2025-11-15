import React from 'react';
import { Search, Filter, Pill } from 'lucide-react';
import './Medications.css';

const Medications = () => {
  return (
    <div className="medications-page">
      <div className="container">
        <div className="page-header">
          <h1>OTC Medications Database</h1>
          <p>Browse and search for over-the-counter medications</p>
        </div>

        <div className="search-section">
          <div className="search-bar">
            <Search size={20} />
            <input 
              type="text" 
              placeholder="Search medications by name, symptom, or condition..."
            />
            <button className="search-btn">
              Search
            </button>
          </div>
          
          <div className="filters">
            <button className="filter-btn">
              <Filter size={16} />
              Filters
            </button>
          </div>
        </div>

        <div className="coming-soon">
          <Pill size={64} className="coming-soon-icon" />
          <h2>Medication Database Coming Soon</h2>
          <p>We're building a comprehensive database of OTC medications with detailed information about uses, dosages, and safety considerations.</p>
          <div className="features-list">
            <div className="feature">
              <span>🔍</span>
              <span>Search by symptoms or conditions</span>
            </div>
            <div className="feature">
              <span>💊</span>
              <span>Detailed medication information</span>
            </div>
            <div className="feature">
              <span>⚠️</span>
              <span>Safety warnings and interactions</span>
            </div>
            <div className="feature">
              <span>📋</span>
              <span>Dosage guidelines</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Medications;