import TextField from "@mui/material/TextField";
import { Controller, Control } from "react-hook-form";
import { EditUserModel } from "../EditUser.model";

type Props = {
  control: Control<EditUserModel>;
};

function UserNameField({ control }: Props) {
  return (
    <Controller
      name="name"
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          label="Nome"
          placeholder="Nome completo"
          size="small"
          fullWidth
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
        />
      )}
    />
  );
}

export default UserNameField;
