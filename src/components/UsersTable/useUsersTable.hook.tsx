import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";

export type UserTableRow = {
  id: number;
  name: string;
  email: string;
  status: "active" | "inactive";
};

type Props = {
  handleOpenEditModal: (id: number) => void;
  handleOpenDeleteModal: (id: number) => void;
};

export function useUsersTable({
  handleOpenEditModal,
  handleOpenDeleteModal,
}: Props) {
  const columns: GridColDef<UserTableRow>[] = [
    {
      field: "name",
      headerName: "Nome",
      flex: 1.3,
      minWidth: 220,
      sortable: true,
      renderCell: (params: GridRenderCellParams<UserTableRow, string>) => (
        <Box
          sx={{
            fontSize: 13,
            fontWeight: 500,
            color: "var(--gray-450)",
            lineHeight: 1.2,
          }}
        >
          {params.value}
        </Box>
      ),
    },
    {
      field: "email",
      headerName: "E-mail",
      flex: 1.4,
      minWidth: 240,
      sortable: true,
      renderCell: (params: GridRenderCellParams<UserTableRow, string>) => (
        <Box
          sx={{
            fontSize: 13,
            fontWeight: 400,
            color: "var(--dark-blue-350)",
            lineHeight: 1.2,
          }}
        >
          {params.value}
        </Box>
      ),
    },
    {
      field: "status",
      headerName: "Status",
      flex: 0.8,
      minWidth: 130,
      sortable: true,
      renderCell: (params: GridRenderCellParams<UserTableRow, string>) => {
        const isActive = params.value === "active";

        return (
          <Chip
            label={isActive ? "Ativo" : "Inativo"}
            size="small"
            sx={{
              height: 24,
              minWidth: 55,
              borderRadius: "999px",
              fontSize: 11,
              fontWeight: 600,
              backgroundColor: isActive
                ? "var(--green-400)"
                : "var(--gray-250)",
              color: isActive ? "var(--white-500)" : "var(--dark-blue-600)",
              "& .MuiChip-label": {
                px: 1.25,
              },
            }}
          />
        );
      },
    },
    {
      field: "actions",
      headerName: "Ações",
      sortable: false,
      filterable: false,
      minWidth: 110,
      flex: 0.6,
      align: "right",
      headerAlign: "right",
      renderCell: (params: GridRenderCellParams<UserTableRow>) => (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            gap: 0.25,
            width: "100%",
          }}
        >
          <Tooltip title="Editar">
            <IconButton
              size="small"
              aria-label="editar usuário"
              onClick={() => handleOpenEditModal(params.row.id)}
              sx={{
                color: "var(--dark-blue-300)",
                borderRadius: "8px",
                p: "5px",
                "&:hover": {
                  backgroundColor: "var(--white-600)",
                },
              }}
            >
              <EditOutlinedIcon sx={{ fontSize: 17 }} />
            </IconButton>
          </Tooltip>

          <Tooltip title="Excluir">
            <IconButton
              size="small"
              aria-label="excluir usuário"
              onClick={() => handleOpenDeleteModal(params.row.id)}
              sx={{
                color: "var(--dark-blue-300)",
                borderRadius: "8px",
                p: "5px",
                "&:hover": {
                  backgroundColor: "var(--white-600)",
                },
              }}
            >
              <DeleteOutlineIcon sx={{ fontSize: 17 }} />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  return columns;
}
