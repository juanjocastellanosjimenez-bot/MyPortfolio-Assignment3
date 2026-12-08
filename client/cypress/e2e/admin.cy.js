// Admin CRUD on the real site. Needs the admin login (Cypress 16 reads it with cy.env):
//   PowerShell:  $env:CYPRESS_ADMIN_EMAIL="..."; $env:CYPRESS_ADMIN_PASSWORD="..."; npm run cy:run
describe("Admin - projects CRUD", () => {
  it("signs in, adds, edits and deletes a project", () => {
    const title = `E2E project ${Date.now()}`;

    cy.env(["ADMIN_EMAIL", "ADMIN_PASSWORD"]).then(({ ADMIN_EMAIL, ADMIN_PASSWORD }) => {
      cy.visit("/signin");
      cy.contains("label", "Email").find("input").type(ADMIN_EMAIL);
      cy.contains("label", "Password").find("input").type(ADMIN_PASSWORD, { log: false });
      cy.get("form").contains("button", "Sign in").click();
      cy.contains("(admin)").should("be.visible");

      cy.get("nav").contains("a", "Projects").click();

      // Create
      cy.contains("label", "Title").find("input").type(title);
      cy.contains("label", "First name").find("input").type("Cypress");
      cy.contains("label", "Last name").find("input").type("Tester");
      cy.contains("label", "Email").find("input").type("e2e@test.com");
      cy.contains("label", "Completion date").find("input").type("2026-11-30");
      cy.contains("label", "Description").find("textarea").type("Created by Cypress");
      cy.contains("button", "Add").click();
      cy.contains("article", title).should("contain", "Created by Cypress");

      // Update
      cy.contains("article", title).contains("button", "Edit").click();
      cy.contains("label", "Description").find("textarea").clear().type("Updated by Cypress");
      cy.contains("button", "Save changes").click();
      cy.contains("article", title).should("contain", "Updated by Cypress");

      // Delete (accept the confirmation dialog)
      cy.on("window:confirm", () => true);
      cy.contains("article", title).contains("button", "Delete").click();
      cy.contains("article", title).should("not.exist");
    });
  });
});
