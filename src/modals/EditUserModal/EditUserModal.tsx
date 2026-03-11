import "./EditUserModal.scss";
import Modal from "@mui/material/Modal";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

import UserNameField from "./Fields/UserNameField";
import UserEmailField from "./Fields/UserEmailField";
import UserStatusSelect from "./Fields/UserStatusSelect";
import EditUserActions from "./Fields/EditUserActions";
import useEditUserVm from "./useEditUserVm";
import { useAppSelector } from "../../store/hooks";

type Props = {
  open: boolean;
  onClose: () => void;
  userId: number | null;
};

function EditUserModal({ open, onClose, userId }: Props) {
  const user =
    useAppSelector((state) =>
      state.users.items.find((item) => item.id === userId),
    ) ?? null;

  const { form, onSubmit, isUpdatingUser } = useEditUserVm({
    user,
    onClose,
  });

  if (!open || !user) return null;

  return (
    <Modal open={open} onClose={onClose}>
      <div className="edit-user-modal__content">
        <div className="edit-user-modal__form">
          <div className="edit-user-modal__header">
            <div className="edit-user-modal__title">Editar usuário</div>

            <IconButton onClick={onClose}>
              <CloseIcon />
            </IconButton>
          </div>

          <UserNameField control={form.control} />
          <UserEmailField control={form.control} />
          <UserStatusSelect control={form.control} />

          <EditUserActions
            onCancel={onClose}
            onSubmit={onSubmit}
            isSubmitting={isUpdatingUser}
          />
        </div>
      </div>
    </Modal>
  );
}

export default EditUserModal;
