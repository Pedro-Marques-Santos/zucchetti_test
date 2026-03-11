import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setUsers, useGetUsersQuery } from "../store/slices/users.slice";

function AppInitializer() {
  const dispatch = useAppDispatch();
  const users = useAppSelector((state) => state.users.items);
  const { data } = useGetUsersQuery();

  useEffect(() => {
    if (data && users.length === 0) {
      dispatch(setUsers(data));
    }
  }, [data, users.length, dispatch]);

  return null;
}

export default AppInitializer;
