import LoginPage from "../pages/loginPage";
import DashboardPage from "../pages/dashboardPage";

const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();

describe("Login Feature", () => {
  it("Valid login", () => {
    loginPage.visit();
    loginPage.login("Admin", "admin123");
    dashboardPage.verifyDashboardVisible();
  });

  it("Invalid login", () => {
    loginPage.visit();
    loginPage.login("Admin", "wrongpass");
    cy.contains("Invalid credentials").should("be.visible");
  });

  it("Forgot password link works", () => {
    loginPage.visit();
    loginPage.clickForgotPassword();
    cy.url().should("include", "requestPasswordResetCode");
  });
});
