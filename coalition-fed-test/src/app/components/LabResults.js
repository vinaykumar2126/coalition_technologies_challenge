export default function LabResults({ labResults }) {
  if (!labResults || !Array.isArray(labResults)) return null;

  return (
    <div className="lab-results">
      <h3>Lab Results</h3>
      <div className="lab-items">
        {labResults.map((result, index) => (
          <div key={index} className="lab-item">
            <p className="lab-name">{result}</p>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="download-icon">
              <path d="M8 12L4 8H7V4H9V8H12L8 12ZM2 14H14V16H2V14Z" fill="#007BFF"/>
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}