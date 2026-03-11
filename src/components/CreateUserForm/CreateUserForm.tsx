import "./CreateUserForm.scss";
import CreateUserActions from "./Fields/CreateUserActions";
import UserEmailField from "./Fields/UserEmailField";
import UserNameField from "./Fields/UserNameField";
import UserStatusSelect from "./Fields/UserStatusSelect";
import useCreateUserVm from "./useCreateUserVm";
import { useNavigate } from "react-router-dom";

function CreateUserForm() {
  const navigate = useNavigate();

  const { form, onSubmit, isCreatingUser } = useCreateUserVm();

  return (
    <div className="create-user-form">
      <div>Crie o usuário</div>

      <UserNameField control={form.control} />

      <UserEmailField control={form.control} />

      <UserStatusSelect control={form.control} />

      <CreateUserActions
        onCancel={() => navigate("/")}
        onSubmit={onSubmit}
        isSubmitting={isCreatingUser}
      />
    </div>
  );
}

export default CreateUserForm;
