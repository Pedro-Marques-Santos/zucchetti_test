import AppButton from "../../../components/AppButton/AppButton";
import "./DeleteUserActions.scss";

type Props = {
  onSubmit: () => void;
  onCancel: () => void;
  isSubmitting: boolean;
};

function DeleteUserActions({ onSubmit, onCancel, isSubmitting }: Props) {
  return (
    <div className="delete-user-actions">
      <AppButton label="Cancelar" variant="text" onClick={onCancel} />

      <AppButton
        label={isSubmitting ? "Excluindo..." : "Excluir usuário"}
        variant="contained"
        onClick={onSubmit}
      />
    </div>
  );
}

export default DeleteUserActions;
