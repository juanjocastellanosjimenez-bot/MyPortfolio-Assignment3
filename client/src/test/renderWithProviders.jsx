import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { AuthProvider } from "../auth.jsx";

// Renders a component inside the router and the login state, like the real app does.
// Pass `user` to start the test already signed in (the app keeps the user in localStorage).
export function renderWithProviders(ui, { user = null, route = "/" } = {}) {
  if (user) localStorage.setItem("user", JSON.stringify(user));
  return render(
    <MemoryRouter initialEntries={[route]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <AuthProvider>{ui}</AuthProvider>
    </MemoryRouter>
  );
}
