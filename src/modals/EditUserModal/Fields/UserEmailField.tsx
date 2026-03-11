import TextField from "@mui/material/TextField";
import { Controller, Control } from "react-hook-form";
import { EditUserModel } from "../EditUser.model";

type Props = {
  control: Control<EditUserModel>;
};

function UserEmailField({ control }: Props) {
  return (
    <Controller
      name="email"
      control={control}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          label="E-mail"
          placeholder="email@exemplo.com"
          size="small"
          fullWidth
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
        />
      )}
    />
  );
}

export default UserEmailField;
