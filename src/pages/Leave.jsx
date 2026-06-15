 import { useState } from "react";

function Leave() {
  const [reason, setReason] = useState("");

  const submitLeave = () => {
    alert("Leave Request Submitted");
    setReason("");
  };

  return (
    <div className="page">
      <h2>Leave Application</h2>

      <textarea
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />

      <button onClick={submitLeave}>
        Submit
      </button>
    </div>
  );
}

export default Leave;