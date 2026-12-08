import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import Contact from "./Contact.jsx";
import * as api from "../api.js";
import { renderWithProviders } from "../test/renderWithProviders.jsx";

vi.mock("../api.js");

describe("Contact page", () => {
  it("shows the contact details and the form", () => {
    renderWithProviders(<Contact />);
    expect(screen.getByRole("heading", { name: "Contact me" })).toBeInTheDocument();
    expect(screen.getByLabelText("First name")).toBeRequired();
    expect(screen.getByLabelText("Email address")).toBeRequired();
    expect(screen.getByLabelText("Contact number")).not.toBeRequired();
  });

  it("saves the message through the API using the backend field names", async () => {
    api.create.mockResolvedValue({ message: "Successfully created!" });
    renderWithProviders(<Contact />);
    await userEvent.type(screen.getByLabelText("First name"), "Ana");
    await userEvent.type(screen.getByLabelText("Last name"), "Gomez");
    await userEvent.type(screen.getByLabelText("Contact number"), "4165550100");
    await userEvent.type(screen.getByLabelText("Email address"), "ana@test.com");
    await userEvent.type(screen.getByLabelText("Message"), "Hello Juan");
    await userEvent.click(screen.getByRole("button", { name: "Send message" }));
    await waitFor(() => expect(api.create).toHaveBeenCalledWith("contacts", {
      firstname: "Ana", lastname: "Gomez", phone: "4165550100", email: "ana@test.com", message: "Hello Juan",
    }));
  });

  it("shows an error message when the API rejects the message", async () => {
    api.create.mockRejectedValue(new Error("Request failed (400)"));
    renderWithProviders(<Contact />);
    await userEvent.type(screen.getByLabelText("First name"), "Ana");
    await userEvent.type(screen.getByLabelText("Last name"), "Gomez");
    await userEvent.type(screen.getByLabelText("Email address"), "ana@test.com");
    await userEvent.type(screen.getByLabelText("Message"), "Hi");
    await userEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(await screen.findByRole("alert")).toHaveTextContent("Request failed (400)");
  });
});
