 import { useState } from "react";

function Complaints() {
  const [text, setText] = useState("");
  const [list, setList] = useState([]);

  const submitComplaint = () => {
    if (!text) return;

    setList([...list, text]);
    setText("");
  };

  return (
    <div className="page">
      <h2>Complaint Portal</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter complaint"
      />

      <button onClick={submitComplaint}>
        Submit
      </button>

      {list.map((item, index) => (
        <p key={index}>{item}</p>
      ))}
    </div>
  );
}

export default Complaints;