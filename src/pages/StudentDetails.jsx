 import { useParams } from "react-router-dom";

function StudentDetails() {
  const { id } = useParams();

  return (
    <div className="page">
      <h2>Student Profile</h2>
      <h3>ID : {id}</h3>
    </div>
  );
}

export default StudentDetails;