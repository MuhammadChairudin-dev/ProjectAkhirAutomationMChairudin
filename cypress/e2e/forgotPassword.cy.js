import LoginPage from "../pages/loginPage";
import ForgotPasswordPage from "../pages/forgotPasswordPage";

const loginPage = new LoginPage();
const forgotPage = new ForgotPasswordPage();

describe("Forgot Password", () => {
  it("Reset password with valid username", () => {
    loginPage.visit();
    loginPage.clickForgotPassword();
    forgotPage.resetPassword("Admin");
    cy.contains("Reset Password link sent successfully").should("be.visible");
  });
});
