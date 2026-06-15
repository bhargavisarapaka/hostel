 import RoomCard from "../components/RoomCard";

function Rooms() {
  const rooms = [
    { id: 101, status: "Available" },
    { id: 102, status: "Occupied" },
    { id: 103, status: "Available" },
    { id: 104, status: "Occupied" },
    { id: 105, status: "Available" },
    { id: 106, status: "Occupied" },
    { id: 107, status: "Maintenance" },
    { id: 108, status: "Available" },
    { id: 109, status: "Occupied" },
    { id: 110, status: "Available" }
  ];

  return (
    <div className="page">
      <h1>Hostel Rooms</h1>

      <div className="rooms-grid">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </div>
  );
}

export default Rooms;