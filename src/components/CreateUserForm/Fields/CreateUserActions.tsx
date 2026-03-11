import "./CreateUserActions.scss";
import AppButton from "../../AppButton/AppButton";

type Props = {
  onSubmit: () => void;
  onCancel: () => void;
  isSubmitting: boolean;
};

function CreateUserActions({ onSubmit, onCancel, isSubmitting }: Props) {
  return (
    <div className="create-user-actions">
      <AppButton label="Cancelar" variant="text" onClick={onCancel} />

      <AppButton
        label={isSubmitting ? "Criando..." : "Criar Usuário"}
        variant="contained"
        onClick={onSubmit}
      />
    </div>
  );
}

export default CreateUserActions;
