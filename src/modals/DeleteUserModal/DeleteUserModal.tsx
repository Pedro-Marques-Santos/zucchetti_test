import "./DeleteUserModal.scss";
import Modal from "@mui/material/Modal";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import DeleteUserActions from "./Fields/DeleteUserActions";
import useDeleteUserVm from "./useDeleteUserVm";
import { useAppSelector } from "../../store/hooks";

type Props = {
  open: boolean;
  onClose: () => void;
  userId: number | null;
};

function DeleteUserModal({ open, onClose, userId }: Props) {
  const user =
    useAppSelector((state) =>
      state.users.items.find((item) => item.id === userId),
    ) ?? null;

  const { onSubmit, isDeletingUser } = useDeleteUserVm({
    user,
    onClose,
  });

  if (!open || !user) return null;

  return (
    <Modal open={open} onClose={onClose}>
      <div className="delete-user-modal__content">
        <div className="delete-user-modal__form">
          <div className="delete-user-modal__header">
            <div className="delete-user-modal__title">Excluir usuário</div>

            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </div>

          <div className="delete-user-modal__description">
            Tem certeza que deseja excluir o usuário{" "}
            <span className="delete-user-modal__highlight">{user.name}</span>?
            Essa ação não poderá ser desfeita.
          </div>

          <DeleteUserActions
            onCancel={onClose}
            onSubmit={onSubmit}
            isSubmitting={isDeletingUser}
          />
        </div>
      </div>
    </Modal>
  );
}

export default DeleteUserModal;
