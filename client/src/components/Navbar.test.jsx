import { screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Navbar from "./Navbar.jsx";
import { renderWithProviders } from "../test/renderWithProviders.jsx";

describe("Navbar", () => {
  it("shows the six portfolio pages", () => {
    renderWithProviders(<Navbar />);
    for (const name of ["Home", "About", "Projects", "Education", "Services", "Contact"]) {
      expect(screen.getByRole("link", { name })).toBeInTheDocument();
    }
  });

  it("offers Sign in and Sign up when nobody is signed in", () => {
    renderWithProviders(<Navbar />);
    expect(screen.getByRole("link", { name: "Sign in" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sign up" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Sign out" })).not.toBeInTheDocument();
  });

  it("shows the name, the role and Sign out for a signed-in admin", () => {
    renderWithProviders(<Navbar />, { user: { name: "Juan Castellanos", role: "admin" } });
    expect(screen.getByText("Juan Castellanos (admin)")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign out" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Messages" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Sign in" })).not.toBeInTheDocument();
  });
});
