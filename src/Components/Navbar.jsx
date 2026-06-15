import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>HostelHub</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/rooms">Rooms</Link>
        <Link to="/allocation">Allocation</Link>
        <Link to="/complaints">Complaints</Link>
        <Link to="/leave">Leave</Link>
        <Link to="/visitors">Visitors</Link>
        <Link to="/notice">Notice</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;