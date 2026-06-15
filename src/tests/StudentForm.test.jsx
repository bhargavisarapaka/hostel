import { render, screen } from "@testing-library/react";
import StudentForm from "../components/StudentForm";

test("Student form renders", () => {
  render(<StudentForm />);
  expect(screen.getByPlaceholderText(/Student Name/i)).toBeInTheDocument();
});