// E2E tests for sign up, sign in and the role-based pages. These use the real backend and database.
describe("Authentication", () => {
  it("rejects a wrong login with an error message", () => {
    cy.visit("/signin");
    cy.contains("label", "Email").find("input").type("nobody@test.com");
    cy.contains("label", "Password").find("input").type("wrong-password");
    cy.get("form").contains("button", "Sign in").click();
    cy.get('[role="alert"]').should("be.visible");
    cy.location("pathname").should("eq", "/signin");
  });

  it("sends a signed-out visitor from Messages to the Sign in page", () => {
    cy.visit("/messages");
    cy.location("pathname").should("eq", "/signin");
  });

  it("signs up a new user, signs in, and shows a read-only Projects page", () => {
    const email = `e2e_${Date.now()}@test.com`; // a new address on every run
    cy.visit("/signup");
    cy.contains("label", "Name").find("input").type("E2E Tester");
    cy.contains("label", "Email").find("input").type(email);
    cy.contains("label", "Password").find("input").type("secret123");
    cy.contains("button", "Create account").click();

    cy.location("pathname").should("eq", "/signin");
    cy.contains("label", "Email").find("input").type(email);
    cy.contains("label", "Password").find("input").type("secret123");
    cy.get("form").contains("button", "Sign in").click();

    cy.contains("E2E Tester (user)").should("be.visible");
    cy.get("nav").contains("a", "Projects").click();
    cy.contains("h1", "Projects").should("be.visible");
    cy.contains("button", "Add").should("not.exist"); // normal users cannot add
    cy.contains("button", "Delete").should("not.exist");

    cy.contains("button", "Sign out").click();
    cy.contains("a", "Sign in").should("be.visible");
  });
});
