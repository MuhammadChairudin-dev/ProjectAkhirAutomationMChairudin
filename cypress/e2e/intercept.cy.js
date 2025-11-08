import LoginPage from "../pages/loginPage";

const loginPage = new LoginPage();

describe("Intercept Network Requests", () => {
  it("Intercept Login Request", () => {
    cy.intercept("POST", "**/auth/validate*").as("loginRequest");
    loginPage.visit();
    loginPage.login("Admin", "admin123");
    cy.wait("@loginRequest").then((intercept) => {
      cy.log("Intercepted URL:", intercept.request.url);
      expect(intercept.response.statusCode).to.eq(200);
    });
  });

  it("Intercept Forgot Password Request", () => {
    cy.intercept("POST", "**/auth/requestPasswordResetCode*").as("resetRequest");
    loginPage.visit();
    loginPage.clickForgotPassword();
    cy.get('input[name="username"]').type("Admin");
    cy.get('button[type="submit"]').click();
    cy.wait("@resetRequest").then((intercept) => {
      cy.log("Intercepted Forgot Password Request:", intercept.request.url);
      expect(intercept.response.statusCode).to.be.oneOf([200, 201]);
    });
  });
});
