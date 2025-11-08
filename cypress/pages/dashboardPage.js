class DashboardPage {
  dashboardHeader = 'h6:contains("Dashboard")';
  directoryMenu = 'span:contains("Directory")';

  verifyDashboardVisible() {
    cy.contains("Dashboard").should("be.visible");
  }

  goToDirectory() {
    cy.contains("Directory").click();
  }
}
export default DashboardPage;
