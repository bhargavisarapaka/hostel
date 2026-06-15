 function RoomCard({ room }) {
  return (
    <div className="room-card">
      <h3>Room {room.id}</h3>

      <p>
        Status:
        <span className={`status ${room.status.toLowerCase()}`}>
          {" "}
          {room.status}
        </span>
      </p>
    </div>
  );
}

export default RoomCard;