 import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    roomNo: "",
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.rollNo || !form.roomNo) {
      alert("Please fill all fields");
      return;
    }

    localStorage.setItem("student", JSON.stringify(form));
    localStorage.setItem("isLoggedIn", "true");

    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Student Login</h2>

        <input
          type="text"
          placeholder="Student Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Roll Number"
          value={form.rollNo}
          onChange={(e) =>
            setForm({ ...form, rollNo: e.target.value })
          }
        />

        <input
          type="text"
          placeholder="Room Number"
          value={form.roomNo}
          onChange={(e) =>
            setForm({ ...form, roomNo: e.target.value })
          }
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;