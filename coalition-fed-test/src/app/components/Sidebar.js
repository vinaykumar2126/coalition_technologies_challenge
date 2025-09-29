export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <img src="/logo.svg" alt="TechCare" className="logo-img" />
          <span className="logo-text">TechCare</span>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          <li className="nav-item">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 2L2 7V16C2 16.55 2.45 17 3 17H7V13H11V17H15C15.55 17 16 16.55 16 16V7L9 2Z" fill="currentColor"/>
            </svg>
            <span>Overview</span>
          </li>
          <li className="nav-item active">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L19 6V2C19 1.45 18.55 1 18 1S17 1.45 17 1V6L15 7V9C15 9.55 15.45 10 16 10S17 9.55 17 9V8L18 7.5L19 8V9C19 9.55 19.45 10 20 10S21 9.55 21 9Z" fill="currentColor"/>
            </svg>
            <span>Patients</span>
          </li>
          <li className="nav-item">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3ZM19 19H5V8H19V19ZM19 6H5V5H19V6Z" fill="currentColor"/>
            </svg>
            <span>Schedule</span>
          </li>
          <li className="nav-item">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M20 6H16L14 4H10L8 6H4C2.9 6 2 6.9 2 8V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6ZM12 17C9.24 17 7 14.76 7 12S9.24 7 12 7S17 9.24 17 12S14.76 17 12 17Z" fill="currentColor"/>
            </svg>
            <span>Message</span>
          </li>
          <li className="nav-item">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z" fill="currentColor"/>
            </svg>
            <span>Transactions</span>
          </li>
        </ul>
      </nav>
      
      <div className="sidebar-footer">
        <div className="user-profile">
          <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop&crop=face" alt="Dr. Jose Simmons" className="profile-img" />
          <div className="user-info">
            <p className="user-name">Dr. Jose Simmons</p>
            <p className="user-title">General Practitioner</p>
          </div>
          <div className="settings-icon">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M12 8C13.1 8 14 7.1 14 6S13.1 4 12 4 10 4.9 10 6 10.9 8 12 8ZM12 10C10.9 10 10 10.9 10 12S10.9 14 12 14 14 13.1 14 12 13.1 10 12 10ZM12 16C10.9 16 10 16.9 10 18S10.9 20 12 20 14 19.1 14 18 13.1 16 12 16Z" fill="currentColor"/>
            </svg>
          </div>
        </div>
      </div>
    </aside>
  );
}