import { useCallback } from "react";
import {
  deleteUserLocal,
  useDeleteUserMutation,
} from "../../store/slices/users.slice";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { User } from "../../types/users.types";

type Props = {
  user: User | null;
  onClose: () => void;
};

export default function useDeleteUserVm({ user, onClose }: Props) {
  const dispatch = useAppDispatch();
  const users = useAppSelector((state) => state.users.items);

  const [deleteUser, { isLoading: isDeletingUser }] = useDeleteUserMutation();

  const onSubmit = useCallback(async () => {
    if (!user) return;

    try {
      await deleteUser(user.id).unwrap();

      dispatch(deleteUserLocal(user.id));
      onClose();
    } catch (error) {
      const existsLocally = users.some((item) => item.id === user.id);

      if (existsLocally) {
        console.warn(
          "Usuário não encontrado na API PUBLICA. Excluindo apenas localmente.",
        );
        dispatch(deleteUserLocal(user.id));
        onClose();
        return;
      }

      console.error("Erro ao excluir usuário:", error);
    }
  }, [deleteUser, dispatch, onClose, user, users]);

  return {
    onSubmit,
    isDeletingUser,
  };
}
