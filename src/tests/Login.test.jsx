import { render, screen } from "@testing-library/react";
import Login from "../pages/Login";

test("Login page renders", () => {
  render(<Login />);
  expect(screen.getByText(/Admin Login/i)).toBeInTheDocument();
});