export default function DiagnosisHistory({ diagnosisHistory }) {
  if (!diagnosisHistory || !Array.isArray(diagnosisHistory)) return null;

  const mostRecentData = diagnosisHistory[diagnosisHistory.length - 1];

  return (
    <div className="diagnosis-history">
      <h3>Diagnosis History</h3>
      
      <div className="vital-signs">
        <div className="vital-card">
          <div className="vital-icon respiratory">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C6.48 2 2 6.48 2 12S6.48 22 12 22 22 17.52 22 12 17.52 2 12 2ZM12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20Z" fill="#E0F2FE"/>
            </svg>
          </div>
          <div className="vital-info">
            <p className="vital-label">Respiratory Rate</p>
            <p className="vital-value">{mostRecentData?.respiratory_rate?.value || '--'} bpm</p>
            <p className="vital-status normal">Normal</p>
          </div>
        </div>

        <div className="vital-card">
          <div className="vital-icon temperature">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 13V5C15 3.34 13.66 2 12 2S9 3.34 9 5V13C7.79 14.66 7.79 16.34 9 18C10.66 19.66 13.34 19.66 15 18C16.21 16.34 16.21 14.66 15 13Z" fill="#FFE4E1"/>
            </svg>
          </div>
          <div className="vital-info">
            <p className="vital-label">Temperature</p>
            <p className="vital-value">{mostRecentData?.temperature?.value || '--'}°F</p>
            <p className="vital-status normal">Normal</p>
          </div>
        </div>

        <div className="vital-card">
          <div className="vital-icon heart-rate">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5 2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5 22 12.27 18.6 15.36 13.45 20.03L12 21.35Z" fill="#FFE4E1"/>
            </svg>
          </div>
          <div className="vital-info">
            <p className="vital-label">Heart Rate</p>
            <p className="vital-value">{mostRecentData?.heart_rate?.value || '--'} bpm</p>
            <p className="vital-status lower">Lower than Average</p>
          </div>
        </div>
      </div>
    </div>
  );
}