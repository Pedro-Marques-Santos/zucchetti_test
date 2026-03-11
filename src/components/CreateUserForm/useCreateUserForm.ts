import { useForm, UseFormReturn } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { createUserSchema } from "./CreateUser.schema";
import { CreateUserModel } from "./CreateUser.model";

export default function useCreateUserForm(): UseFormReturn<CreateUserModel> {
  const form = useForm<CreateUserModel>({
    mode: "all",
    resolver: yupResolver(createUserSchema),
    defaultValues: {
      name: "",
      email: "",
      status: "active",
    },
  });

  return form;
}
