import { Box } from "@mui/material";

import { useNavigate } from "react-router-dom";
import AppButton from "../AppButton/AppButton";
import AddIcon from "@mui/icons-material/Add";
import SearchInput from "../SearchInput/SearchInput";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setFilterName } from "../../store/slices/users.slice";
import { useEffect, useState } from "react";
import { useDebounce } from "../../hooks/useDebounce";

function UsersToolbar() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const filterName = useAppSelector((state) => state.users.filterName);

  const [searchValue, setSearchValue] = useState(filterName);
  const debouncedSearchValue = useDebounce(searchValue, 400);

  useEffect(() => {
    dispatch(setFilterName(debouncedSearchValue));
  }, [debouncedSearchValue, dispatch]);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        justifyItems: "center",
        gap: 2,
        flexDirection: {
          xs: "column",
          sm: "row",
        },
        width: "100%",
      }}
    >
      <SearchInput
        placeholder="Filtrar por nome"
        value={searchValue}
        onChange={(e) => setSearchValue(e.target.value)}
      />
      <AppButton
        label="Novo Usuário"
        icon={<AddIcon />}
        iconSize={20}
        fontSize={12}
        variant="contained"
        onClick={() => navigate("/criar-usuario")}
      />
    </Box>
  );
}

export default UsersToolbar;
