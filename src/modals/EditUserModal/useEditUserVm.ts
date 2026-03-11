import { useCallback, useEffect } from "react";
import { EditUserModel } from "./EditUser.model";
import useEditUserForm from "./useEditUserForm";
import {
  useUpdateUserMutation,
  updateUserLocal,
} from "../../store/slices/users.slice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { User } from "../../types/users.types";

type Props = {
  user: User | null;
  onClose: () => void;
};

export default function useEditUserVm({ user, onClose }: Props) {
  const dispatch = useAppDispatch();
  const users = useAppSelector((state) => state.users.items);

  const form = useEditUserForm({
    name: user?.name ?? "",
    email: user?.email ?? "",
    status: user?.status ?? "active",
  });

  const [editUser, { isLoading: isUpdatingUser }] = useUpdateUserMutation();

  useEffect(() => {
    if (!user) return;

    form.reset({
      name: user.name,
      email: user.email,
      status: user.status,
    });
  }, [form, user]);

  const submit = useCallback(
    async (data: EditUserModel) => {
      if (!user) return;

      try {
        await editUser({
          id: user.id,
          ...data,
        }).unwrap();

        dispatch(
          updateUserLocal({
            id: user.id,
            ...data,
          }),
        );

        onClose();
      } catch (error) {
        const existsLocally = users.some((item) => item.id === user.id);

        if (existsLocally) {
          console.warn(
            "Usuário não encontrado na API PUBLICA. Atualizando Apenas localmente.",
          );
          dispatch(
            updateUserLocal({
              id: user.id,
              ...data,
            }),
          );
          onClose();
          return;
        }

        console.error("Erro ao editar usuário:", error);
      }
    },
    [dispatch, editUser, onClose, user, users],
  );

  const onSubmit = useCallback(() => {
    form.handleSubmit(submit)();
  }, [form, submit]);

  return {
    form,
    onSubmit,
    isUpdatingUser,
  };
}
