export default function Profile({ patient }) {
  return (
    <div className="patient-profile">
      <div className="profile-header">
        <img
          src={patient.profile_picture}
          alt={`Profile photo of ${patient.name}`}
          className="patient-avatar"
          width="200"
          height="200"
        />
        <h2 className="patient-name">{patient.name}</h2>
      </div>
      
      <div className="profile-details">
        <div className="detail-item">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 2C6.9 2 6 2.9 6 4V6H5C4.45 6 4 6.45 4 7V13C4 13.55 4.45 14 5 14H11C11.55 14 12 13.55 12 13V7C12 6.45 11.55 6 11 6H10V4C10 2.9 9.1 2 8 2ZM8 3C8.55 3 9 3.45 9 4V6H7V4C7 3.45 7.45 3 8 3Z" fill="#8E8E93"/>
          </svg>
          <div>
            <p className="detail-label">Date Of Birth</p>
            <p className="detail-value">{patient.date_of_birth}</p>
          </div>
        </div>
        
        <div className="detail-item">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 2C4.7 2 2 4.7 2 8S4.7 14 8 14 14 11.3 14 8 11.3 2 8 2ZM8 4C9.1 4 10 4.9 10 6S9.1 8 8 8 6 7.1 6 6 6.9 4 8 4ZM8 12.2C6.5 12.2 5.2 11.2 4.6 9.8C4.7 8.9 6.8 8.4 8 8.4S11.3 8.9 11.4 9.8C10.8 11.2 9.5 12.2 8 12.2Z" fill="#8E8E93"/>
          </svg>
          <div>
            <p className="detail-label">Gender</p>
            <p className="detail-value">{patient.gender}</p>
          </div>
        </div>
        
        <div className="detail-item">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3.5 2C2.7 2 2 2.7 2 3.5V12.5C2 13.3 2.7 14 3.5 14H12.5C13.3 14 14 13.3 14 12.5V5L11 2H3.5ZM3.5 3H10V6H13V12.5C13 12.8 12.8 13 12.5 13H3.5C3.2 13 3 12.8 3 12.5V3.5C3 3.2 3.2 3 3.5 3Z" fill="#8E8E93"/>
          </svg>
          <div>
            <p className="detail-label">Contact Info</p>
            <p className="detail-value">{patient.phone_number}</p>
          </div>
        </div>
        
        <div className="detail-item">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 2C4.7 2 2 4.7 2 8S4.7 14 8 14 14 11.3 14 8 11.3 2 8 2ZM8 4C9.1 4 10 4.9 10 6S9.1 8 8 8 6 7.1 6 6 6.9 4 8 4ZM8 12.2C6.5 12.2 5.2 11.2 4.6 9.8C4.7 8.9 6.8 8.4 8 8.4S11.3 8.9 11.4 9.8C10.8 11.2 9.5 12.2 8 12.2Z" fill="#8E8E93"/>
          </svg>
          <div>
            <p className="detail-label">Emergency Contacts</p>
            <p className="detail-value">{patient.emergency_contact}</p>
          </div>
        </div>
        
        <div className="detail-item">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 2C4.7 2 2 4.7 2 8S4.7 14 8 14 14 11.3 14 8 11.3 2 8 2ZM8 4C9.1 4 10 4.9 10 6S9.1 8 8 8 6 7.1 6 6 6.9 4 8 4ZM8 12.2C6.5 12.2 5.2 11.2 4.6 9.8C4.7 8.9 6.8 8.4 8 8.4S11.3 8.9 11.4 9.8C10.8 11.2 9.5 12.2 8 12.2Z" fill="#8E8E93"/>
          </svg>
          <div>
            <p className="detail-label">Insurance Provider</p>
            <p className="detail-value">{patient.insurance_type}</p>
          </div>
        </div>
      </div>
      
      <button className="show-info-btn">Show All Information</button>
    </div>
  );
}
