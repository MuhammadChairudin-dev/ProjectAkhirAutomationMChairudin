import LoginPage from "../pages/loginPage";
import DashboardPage from "../pages/dashboardPage";

const loginPage = new LoginPage();
const dashboard = new DashboardPage();

describe("Dashboard", () => {
  it("Dashboard visible after login", () => {
    loginPage.visit();
    loginPage.login("Admin", "admin123");
    dashboard.verifyDashboardVisible();
  });
});
