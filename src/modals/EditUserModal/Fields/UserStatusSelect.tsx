import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { Controller, Control } from "react-hook-form";
import { EditUserModel } from "../EditUser.model";

type Props = {
  control: Control<EditUserModel>;
};

function UserStatusSelect({ control }: Props) {
  return (
    <Controller
      name="status"
      control={control}
      render={({ field }) => (
        <TextField {...field} select label="Status" size="small" fullWidth>
          <MenuItem value="active">Ativo</MenuItem>
          <MenuItem value="inactive">Inativo</MenuItem>
        </TextField>
      )}
    />
  );
}

export default UserStatusSelect;
