import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi, beforeEach } from "vitest";
import Records from "./Records.jsx";
import * as api from "../api.js";
import { renderWithProviders } from "../test/renderWithProviders.jsx";

vi.mock("../api.js");

const fields = [
  { name: "title", label: "Title", required: true },
  { name: "description", label: "Description", type: "textarea" },
];
const item = { _id: "1", title: "Sabor Colombiano", description: "Restaurant site" };
const renderItem = (p) => <><h2>{p.title}</h2><p>{p.description}</p></>;
const ui = <Records title="Projects" resource="projects" fields={fields} renderItem={renderItem} />;

describe("Records (CRUD screen)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    api.list.mockResolvedValue([item]);
  });

  it("lists the records for a normal user without any edit controls", async () => {
    renderWithProviders(ui, { user: { name: "Luz", role: "user" } });
    expect(await screen.findByText("Sabor Colombiano")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Add" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Edit" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Delete" })).not.toBeInTheDocument();
  });

  it("shows the add form and Edit / Delete buttons to the admin", async () => {
    renderWithProviders(ui, { user: { name: "Juan", role: "admin" } });
    expect(await screen.findByText("Sabor Colombiano")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Edit" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
  });

  it("lets the admin create a record and reloads the list", async () => {
    api.create.mockResolvedValue({});
    renderWithProviders(ui, { user: { name: "Juan", role: "admin" } });
    await screen.findByText("Sabor Colombiano");
    await userEvent.type(screen.getByLabelText("Title"), "New project");
    await userEvent.click(screen.getByRole("button", { name: "Add" }));
    await waitFor(() => expect(api.create).toHaveBeenCalledWith("projects", { title: "New project", description: "" }));
    expect(api.list).toHaveBeenCalledTimes(2);
  });

  it("deletes a record after the admin confirms", async () => {
    api.remove.mockResolvedValue({});
    vi.spyOn(window, "confirm").mockReturnValue(true);
    renderWithProviders(ui, { user: { name: "Juan", role: "admin" } });
    await userEvent.click(await screen.findByRole("button", { name: "Delete" }));
    await waitFor(() => expect(api.remove).toHaveBeenCalledWith("projects", "1"));
  });
});
