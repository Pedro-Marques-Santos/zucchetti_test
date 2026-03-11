import AppButton from "../../../components/AppButton/AppButton";
import "./EditUserActions.scss";

type Props = {
  onSubmit: () => void;
  onCancel: () => void;
  isSubmitting: boolean;
};

function EditUserActions({ onSubmit, onCancel, isSubmitting }: Props) {
  return (
    <div className="edit-user-actions">
      <AppButton label="Cancelar" variant="text" onClick={onCancel} />

      <AppButton
        label={isSubmitting ? "Salvando..." : "Salvar alterações"}
        variant="contained"
        onClick={onSubmit}
      />
    </div>
  );
}

export default EditUserActions;
