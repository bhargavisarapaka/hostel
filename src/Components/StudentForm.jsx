import { useState } from "react";
function StudentForm() {
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.length < 3) {
      alert("Name must contain at least 3 characters");
      return;
    }
    alert(`Student ${name} allocated to Room ${room}`);
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Room Number"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />

      <button type="submit">Allocate</button>
    </form>
  );
}

export default StudentForm;