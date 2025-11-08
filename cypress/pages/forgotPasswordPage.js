class ForgotPasswordPage {
  usernameInput = 'input[name="username"]';
  resetButton = 'button[type="submit"]';

  resetPassword(username) {
    cy.get(this.usernameInput).type(username);
    cy.get(this.resetButton).click();
  }
}
export default ForgotPasswordPage;
