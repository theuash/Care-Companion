import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Chat.css';

const Chat = () => {
  const { user } = useAuth();
  const [selectedPrimary, setSelectedPrimary] = useState('');
  const [selectedSecondary, setSelectedSecondary] = useState([]);
  const [duration, setDuration] = useState('');
  const [durationUnit, setDurationUnit] = useState('days');

  // Sample symptom data - you can expand this
  const primarySymptoms = [
    'Headache',
    'Fever',
    'Cough',
    'Stomach Pain',
    'Sore Throat',
    'Chest Pain',
    'Joint Pain',
    'Skin Rash'
  ];

  const secondarySymptoms = [
    'Nausea',
    'Dizziness',
    'Fatigue',
    'Muscle Aches',
    'Runny Nose',
    'Sneezing',
    'Shortness of Breath',
    'Loss of Appetite',
    'Swelling',
    'Itching'
  ];

  const handleSecondarySymptomToggle = (symptom) => {
    if (selectedSecondary.includes(symptom)) {
      setSelectedSecondary(selectedSecondary.filter(s => s !== symptom));
    } else {
      setSelectedSecondary([...selectedSecondary, symptom]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send this data to your backend
    console.log({
      primarySymptom: selectedPrimary,
      secondarySymptoms: selectedSecondary,
      duration: `${duration} ${durationUnit}`
    });
    
    // Reset form or show results
    alert(`Symptoms submitted!\nPrimary: ${selectedPrimary}\nSecondary: ${selectedSecondary.join(', ')}\nDuration: ${duration} ${durationUnit}`);
  };

  const handleReset = () => {
    setSelectedPrimary('');
    setSelectedSecondary([]);
    setDuration('');
    setDurationUnit('days');
  };

  if (!user) {
    return (
      <div className="auth-required">
        <div className="auth-message">
          <h2>Authentication Required</h2>
          <p>Please log in to access the symptom checker and get personalized medication recommendations.</p>
          <div className="auth-actions">
            <a href="/login" className="cta-button primary">Login</a>
            <a href="/register" className="cta-button secondary">Sign Up</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="symptom-checker-page">
      <div className="symptom-checker-container">
        <h1>Symptom Checker</h1>
        <p className="subtitle">Select your symptoms to get personalized medication recommendations</p>
        
        <form onSubmit={handleSubmit} className="symptom-form">
          {/* Primary Symptom Selection */}
          <div className="symptom-section">
            <h2>Primary Symptom</h2>
            <p className="section-description">Select your main concern</p>
            <div className="symptoms-grid">
              {primarySymptoms.map(symptom => (
                <div 
                  key={symptom}
                  className={`symptom-card ${selectedPrimary === symptom ? 'selected' : ''}`}
                  onClick={() => setSelectedPrimary(symptom)}
                >
                  {symptom}
                </div>
              ))}
            </div>
          </div>

          {/* Secondary Symptoms Selection */}
          <div className="symptom-section">
            <h2>Additional Symptoms</h2>
            <p className="section-description">Select any other symptoms you're experiencing</p>
            <div className="symptoms-grid">
              {secondarySymptoms.map(symptom => (
                <div 
                  key={symptom}
                  className={`symptom-card ${selectedSecondary.includes(symptom) ? 'selected' : ''}`}
                  onClick={() => handleSecondarySymptomToggle(symptom)}
                >
                  {symptom}
                </div>
              ))}
            </div>
          </div>

          {/* Duration Selection */}
          <div className="symptom-section">
            <h2>Duration</h2>
            <p className="section-description">How long have you been experiencing these symptoms?</p>
            <div className="duration-input">
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="Enter duration"
                min="1"
                className="duration-field"
              />
              <select 
                value={durationUnit} 
                onChange={(e) => setDurationUnit(e.target.value)}
                className="duration-unit"
              >
                <option value="hours">Hours</option>
                <option value="days">Days</option>
                <option value="weeks">Weeks</option>
                <option value="months">Months</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button 
              type="button" 
              onClick={handleReset}
              className="cta-button secondary"
            >
              Reset
            </button>
            <button 
              type="submit" 
              disabled={!selectedPrimary || !duration}
              className="cta-button primary"
            >
              Get Recommendations
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Chat;