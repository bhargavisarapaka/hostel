 import roomImg from "../assets/hostel-room.jpg";
import messImg from "../assets/hostel-mess.jpg";
import washroomImg from "../assets/hostel-washroom.jpg";
import buildingImg from "../assets/hostel-building.jpg";

function Home() {
  return (
    <div className="home-page">
      <div className="hero">
        <h1>Hostel Management System</h1>
        <p>
          Manage rooms, students, complaints, visitors and hostel facilities
          efficiently.
        </p>
      </div>

      <h2 className="section-title">Hostel Facilities</h2>

      <div className="facility-grid">
        <div className="facility-card">
          <img src={buildingImg} alt="Hostel Building" />
          <h3>Hostel Building</h3>
          <p>Modern and secure hostel infrastructure.</p>
        </div>

        <div className="facility-card">
          <img src={roomImg} alt="Room" />
          <h3>Rooms</h3>
          <p>Comfortable and spacious student rooms.</p>
        </div>

        <div className="facility-card">
          <img src={messImg} alt="Mess" />
          <h3>Mess Facility</h3>
          <p>Healthy and hygienic food for students.</p>
        </div>

        <div className="facility-card">
          <img src={washroomImg} alt="Washroom" />
          <h3>Washrooms</h3>
          <p>Clean and well-maintained washroom facilities.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;