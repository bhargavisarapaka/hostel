 import { useState } from "react";

function Visitors() {
  const [visitor, setVisitor] = useState("");
  const [list, setList] = useState([]);

  const addVisitor = () => {
    setList([...list, visitor]);
    setVisitor("");
  };

  return (
    <div className="page">
      <h2>Visitor Register</h2>

      <input
        value={visitor}
        onChange={(e) => setVisitor(e.target.value)}
      />

      <button onClick={addVisitor}>
        Add Visitor
      </button>

      {list.map((v, i) => (
        <p key={i}>{v}</p>
      ))}
    </div>
  );
}

export default Visitors;