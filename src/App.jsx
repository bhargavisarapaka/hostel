 import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Rooms from "./pages/Rooms";
import Allocation from "./pages/Allocation";
import Complaints from "./pages/Complaints";
import Leave from "./pages/Leave";
import Visitors from "./pages/Visitors";
import Notice from "./pages/Notice";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import StudentDetails from "./pages/StudentDetails";
import StatsCard from "./components/StatsCard";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/allocation" element={<Allocation />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/leave" element={<Leave />} />
        <Route path="/visitors" element={<Visitors />} />
        <Route path="/notice" element={<Notice />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route path="/student/:id" element={<StudentDetails />} />
      </Routes>
    </>
  );
}

export default App;