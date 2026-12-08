import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Signin from "./Signin.jsx";
import * as api from "../api.js";
import { renderWithProviders } from "../test/renderWithProviders.jsx";

vi.mock("../api.js"); // the real server is not used in unit tests

async function fillAndSubmit(email, password) {
  await userEvent.type(screen.getByLabelText("Email"), email);
  await userEvent.type(screen.getByLabelText("Password"), password);
  await userEvent.click(screen.getByRole("button", { name: "Sign in" }));
}

describe("Signin page", () => {
  beforeEach(() => vi.clearAllMocks());

  it("sends the email and password to the API and saves the session", async () => {
    api.signin.mockResolvedValue({ token: "abc123", user: { name: "Sam", role: "user" } });
    renderWithProviders(<Signin />);
    await fillAndSubmit("sam@test.com", "secret1");
    await waitFor(() => expect(api.signin).toHaveBeenCalledWith({ email: "sam@test.com", password: "secret1" }));
    expect(localStorage.getItem("token")).toBe("abc123");
  });

  it("shows the server error when the login fails", async () => {
    api.signin.mockRejectedValue(new Error("Email and password don't match."));
    renderWithProviders(<Signin />);
    await fillAndSubmit("sam@test.com", "wrong");
    expect(await screen.findByRole("alert")).toHaveTextContent("Email and password don't match.");
    expect(localStorage.getItem("token")).toBeNull();
  });
});
