"use client";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register required chart.js modules
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function BloodPressureChart({ history }) {
  if (!history || !Array.isArray(history)) return null;

  
  const sortedHistory = [...history].sort((a, b) => new Date(a.date) - new Date(b.date));
  
  const labels = sortedHistory.map((h) => {
    const date = new Date(h.date);
    return `${date.getMonth() + 1}/${date.getFullYear()}`;
  });
  
  const systolic = sortedHistory.map((h) => h.blood_pressure?.systolic?.value ?? null);
  const diastolic = sortedHistory.map((h) => h.blood_pressure?.diastolic?.value ?? null);

  const data = {
    labels,
    datasets: [
      {
        label: "Systolic",
        data: systolic,
        borderColor: "red",
        backgroundColor: "rgba(255,0,0,0.2)",
      },
      {
        label: "Diastolic",
        data: diastolic,
        borderColor: "blue",
        backgroundColor: "rgba(0,0,255,0.2)",
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: 'bold'
          }
        }
      },
      title: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 12,
          },
          color: '#8E8E93'
        }
      },
      y: {
        grid: {
          color: '#F0F0F0',
          lineWidth: 1,
        },
        ticks: {
          font: {
            size: 12,
          },
          color: '#8E8E93',
          stepSize: 20,
        },
        min: 60,
        max: 180,
      },
    },
    elements: {
      line: {
        tension: 0.4,
        borderWidth: 3,
      },
      point: {
        radius: 6,
        hoverRadius: 8,
        borderWidth: 2,
        backgroundColor: '#FFFFFF',
      },
    },
  };

  return (
    <section className="card">
      <div className="chart-header">
        <h3>Blood Pressure</h3>
        <div className="chart-period">
          <span>Last 6 months</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 6L8 10L12 6" stroke="#8E8E93" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
      <div className="chart-container">
        <Line data={data} options={options} />
      </div>
    </section>
  );
}
