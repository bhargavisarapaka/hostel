 import StatsCard from "../components/StatsCard";

function Dashboard() {
  const student =
    JSON.parse(localStorage.getItem("student")) || {};

  return (
    <div className="page">
      <h1>Hostel Dashboard</h1>

      <div className="card">
        <h3>Student Information</h3>
        <p>Name: {student.name}</p>
        <p>Roll No: {student.rollNo}</p>
        <p>Room No: {student.roomNo}</p>
      </div>

      <div className="dashboard-grid">
        <StatsCard title="Total Rooms" value="120" />
        <StatsCard title="Occupied" value="85" />
        <StatsCard title="Visitors Today" value="12" />
        <StatsCard title="Complaints" value="7" />
      </div>
    </div>
  );
}

export default Dashboard;