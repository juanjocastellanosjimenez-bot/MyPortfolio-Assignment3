import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// Clean the page and the saved login between tests so they do not affect each other.
afterEach(() => {
  cleanup();
  localStorage.clear();
});
