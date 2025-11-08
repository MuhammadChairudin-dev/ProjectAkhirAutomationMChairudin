class LoginPage {
  usernameField = 'input[name="username"]';
  passwordField = 'input[name="password"]';
  loginButton = 'button[type="submit"]';
  forgotPasswordLink = 'p.oxd-text.oxd-text--p.orangehrm-login-forgot-header';

  visit() {
    cy.visit("/");
  }

  login(username, password) {
    cy.get(this.usernameField).type(username);
    cy.get(this.passwordField).type(password);
    cy.get(this.loginButton).click();
  }

  clickForgotPassword() {
    cy.get(this.forgotPasswordLink).click();
  }
}
export default LoginPage;
