import { Box, Typography } from "@mui/material";
import GroupIcon from "@mui/icons-material/Group";
import { NavLink } from "react-router-dom";
import "./Header.scss";

function Header() {
  return (
    <Box className="app-header">
      <Box className="app-header__container">
        <Box className="app-header__brand">
          <Box className="app-header__icon">
            <GroupIcon />
          </Box>

          <Typography variant="h6" className="app-header__title">
            Gestão de Usuários
          </Typography>
        </Box>

        <Box className="app-header__menu">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `app-header__menu-item ${
                isActive ? "app-header__menu-item--active" : ""
              }`
            }
          >
            <Typography>Gerenciar Usuários</Typography>
          </NavLink>
        </Box>
      </Box>
    </Box>
  );
}

export default Header;
