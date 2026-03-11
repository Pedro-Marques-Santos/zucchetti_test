import CreateUserForm from "../../components/CreateUserForm/CreateUserForm";
import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/Header";
import "./CreateUserPage.scss";

function UserManagementPage() {
  return (
    <div className="createUserPage__container">
      <Header />
      <div className="createUserPage__page-container">
        <CreateUserForm />
      </div>
      <Footer />
    </div>
  );
}

export default UserManagementPage;
