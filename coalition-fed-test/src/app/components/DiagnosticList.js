export default function DiagnosticList({ diagnosticList }) {
  if (!diagnosticList || !Array.isArray(diagnosticList)) return null;

  return (
    <div className="diagnostic-list">
      <h3>Diagnostic List</h3>
      <div className="diagnostic-items">
        {diagnosticList.map((diagnosis, index) => (
          <div key={index} className="diagnostic-item">
            <div className="diagnostic-info">
              <p className="diagnostic-name">{diagnosis.name}</p>
              <p className="diagnostic-description">{diagnosis.description}</p>
            </div>
            <p className="diagnostic-status">{diagnosis.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}