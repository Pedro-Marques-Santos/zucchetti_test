import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useCreateUserMutation, addUser } from "../../store/slices/users.slice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import useCreateUserForm from "./useCreateUserForm";
import { CreateUserModel } from "./CreateUser.model";

export default function useCreateUserVm() {
  const form = useCreateUserForm();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const users = useAppSelector((state) => state.users.items);

  const [createUser, { isLoading: isCreatingUser }] = useCreateUserMutation();

  const submit = useCallback(
    async (data: CreateUserModel) => {
      try {
        const nextId =
          users.length > 0 ? Math.max(...users.map((user) => user.id)) + 1 : 1;

        await createUser(data).unwrap();

        dispatch(
          addUser({
            id: nextId,
            ...data,
          }),
        );

        navigate("/");
      } catch (error) {
        console.error("Erro ao criar usuário:", error);
      }
    },
    [createUser, dispatch, navigate, users],
  );

  const onSubmit = useCallback(() => {
    form.handleSubmit(submit)();
  }, [form, submit]);

  return {
    form,
    onSubmit,
    isCreatingUser,
  };
}
