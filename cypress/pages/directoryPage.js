class DirectoryPage {
  directoryHeader = 'h6:contains("Directory")';

  verifyDirectoryVisible() {
    cy.contains("Directory").should("be.visible");
  }
}
export default DirectoryPage;
