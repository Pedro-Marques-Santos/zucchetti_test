import { useForm, UseFormReturn } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { editUserSchema } from "./EditUser.schema";
import { EditUserModel } from "./EditUser.model";

export default function useEditUserForm(
  defaultValues: EditUserModel,
): UseFormReturn<EditUserModel> {
  const form = useForm<EditUserModel>({
    mode: "all",
    resolver: yupResolver(editUserSchema),
    defaultValues,
  });

  return form;
}
