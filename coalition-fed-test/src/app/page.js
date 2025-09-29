"use client";
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Profile from "./components/profile";
import BloodPressureChart from "./components/BloodPressureChart";
import DiagnosisHistory from "./components/DiagnosisHistory";
import DiagnosticList from "./components/DiagnosticList";
import LabResults from "./components/LabResults";

export default function Home() {
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const username = "coalition";
      const password = "skills-test";
      const token = btoa(`${username}:${password}`);

      try {
        setLoading(true);
        const res = await fetch(
          "https://fedskillstest.coalitiontechnologies.workers.dev",
          {
            headers: {
              Authorization: `Basic ${token}`,
            },
          }
        );

        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }

        const data = await res.json();
        const jessica = data.find((p) => p.name === "Jessica Taylor");
        
        if (!jessica) {
          throw new Error("Jessica Taylor not found in patient data");
        }
        
        setPatient(jessica);
        setError(null);
      } catch (err) {
        console.error("Error fetching patient data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading patient data...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!patient) return <p>No patient data found</p>;

  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content">
        <header className="dashboard-header">
          <h1>Patients</h1>
          <div className="header-actions">
            <div className="search-bar">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M11.5 6.5C11.5 9.26 9.26 11.5 6.5 11.5C3.74 11.5 1.5 9.26 1.5 6.5C1.5 3.74 3.74 1.5 6.5 1.5C9.26 1.5 11.5 3.74 11.5 6.5Z" stroke="#8E8E93" strokeWidth="1.5"/>
                <path d="M14.5 14.5L10.5 10.5" stroke="#8E8E93" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <input type="text" placeholder="Search" />
            </div>
          </div>
        </header>
        
        <div className="dashboard-content">
          <div className="left-panel">
            <div className="patients-list">
              <div className="patient-card active">
                <Profile patient={patient} />
              </div>
            </div>
          </div>
          
          <div className="center-panel">
            <DiagnosisHistory diagnosisHistory={patient.diagnosis_history} />
            <BloodPressureChart history={patient.diagnosis_history} />
          </div>
          
          <div className="right-panel">
            <DiagnosticList diagnosticList={patient.diagnostic_list} />
            <LabResults labResults={patient.lab_results} />
          </div>
        </div>
      </div>
    </div>
  );
}
