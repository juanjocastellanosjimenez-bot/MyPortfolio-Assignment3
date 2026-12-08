// E2E tests for the public part of the portfolio (no login needed).
describe("Portfolio - navigation", () => {
  it("opens every page from the navbar", () => {
    cy.visit("/");
    cy.contains("h1", "I build web apps and AI tools").should("be.visible");

    const pages = [
      ["About", "Juan Castellanos"],
      ["Projects", "Projects"],
      ["Education", "Education"],
      ["Services", "Services"],
      ["Contact", "Contact me"],
    ];
    pages.forEach(([link, heading]) => {
      cy.get("nav").contains("a", link).click();
      cy.contains("h1", heading).should("be.visible");
    });
  });

  it("goes to Projects from the Home button", () => {
    cy.visit("/");
    cy.contains("a", "See my projects").click();
    cy.location("pathname").should("eq", "/projects");
  });

  it("opens a page directly from its address (deep link)", () => {
    cy.visit("/education");
    cy.contains("h1", "Education").should("be.visible");
  });
});

describe("Portfolio - contact form", () => {
  it("sends the message and shows the thank-you notice on Home", () => {
    // The API call is intercepted so the test does not fill the real database.
    cy.intercept("POST", "/api/contacts", { statusCode: 201, body: { message: "Successfully created!" } }).as("sendContact");

    cy.visit("/contact");
    cy.contains("label", "First name").find("input").type("Ana");
    cy.contains("label", "Last name").find("input").type("Gomez");
    cy.contains("label", "Contact number").find("input").type("4165550100");
    cy.contains("label", "Email address").find("input").type("ana@test.com");
    cy.contains("label", "Message").find("textarea").type("Hello Juan, I like your portfolio.");
    cy.contains("button", "Send message").click();

    cy.wait("@sendContact").its("request.body").should("include", { firstname: "Ana", lastname: "Gomez", email: "ana@test.com" });
    cy.location("pathname").should("eq", "/");
    cy.contains("Thanks Ana, your message was captured.").should("be.visible");
  });

  it("does not send the form when a required field is empty", () => {
    cy.intercept("POST", "/api/contacts").as("sendContact");
    cy.visit("/contact");
    cy.contains("button", "Send message").click();
    cy.location("pathname").should("eq", "/contact");
    cy.get("@sendContact.all").should("have.length", 0);
  });
});
