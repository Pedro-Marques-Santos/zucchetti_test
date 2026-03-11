import { BrowserRouter, Routes, Route } from "react-router-dom";
import UserManagementPage from "../pages/UserManagementPage/UserManagementPage";
import CreateUserPage from "../pages/CreateUsersPage/CreateUserPage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UserManagementPage />} />
        <Route path="/criar-usuario" element={<CreateUserPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
