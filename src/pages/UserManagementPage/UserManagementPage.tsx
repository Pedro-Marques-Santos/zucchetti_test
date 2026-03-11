import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/Header";
import UsersTable from "../../components/UsersTable";
import UsersToolbar from "../../components/UsersToolbar/UsersToolbar";
import "./UserManagementPage.scss";
import { useAppSelector } from "../../store/hooks";
import EditUserModal from "../../modals/EditUserModal/EditUserModal";
import { useMemo, useState } from "react";
import DeleteUserModal from "../../modals/DeleteUserModal/DeleteUserModal";
import { useGetUsersQuery } from "../../store/slices/users.slice";

function UserManagementPage() {
  const [selectedIdUser, setSelectedIdUser] = useState<number | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const { isLoading } = useGetUsersQuery();

  const users = useAppSelector((state) => state.users.items);
  const filterName = useAppSelector((state) => state.users.filterName);

  const filteredUsers = useMemo(() => {
    const normalizedFilter = filterName.trim().toLowerCase();

    if (!normalizedFilter) return users;

    return users.filter((user) =>
      user.name.toLowerCase().includes(normalizedFilter),
    );
  }, [users, filterName]);

  const handleOpenEditModal = (id: number) => {
    setSelectedIdUser(id);
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
    setSelectedIdUser(null);
  };

  const handleOpenDeleteModal = (id: number) => {
    setSelectedIdUser(id);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setSelectedIdUser(null);
  };

  return (
    <div className="userManagementPage__container">
      <Header />
      <div className="userManagementPage__page-container">
        <UsersToolbar />
        <UsersTable
          rows={filteredUsers}
          handleOpenEditModal={handleOpenEditModal}
          handleOpenDeleteModal={handleOpenDeleteModal}
          isLoading={isLoading}
        />
      </div>
      <Footer />
      <EditUserModal
        open={isEditModalOpen}
        userId={selectedIdUser}
        onClose={handleCloseEditModal}
      />
      <DeleteUserModal
        open={isDeleteModalOpen}
        userId={selectedIdUser}
        onClose={handleCloseDeleteModal}
      />
    </div>
  );
}

export default UserManagementPage;
