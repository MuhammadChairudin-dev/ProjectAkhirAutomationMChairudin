import LoginPage from "../pages/loginPage";
import DashboardPage from "../pages/dashboardPage";
import DirectoryPage from "../pages/directoryPage";

const loginPage = new LoginPage();
const dashboard = new DashboardPage();
const directory = new DirectoryPage();

describe("Directory Page", () => {
  it("Navigate to Directory", () => {
    loginPage.visit();
    loginPage.login("Admin", "admin123");
    dashboard.goToDirectory();
    directory.verifyDirectoryVisible();
  });
});
