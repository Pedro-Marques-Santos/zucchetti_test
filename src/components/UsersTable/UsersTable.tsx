import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import { useUsersTable } from "./useUsersTable.hook";

export type UserTableRow = {
  id: number;
  name: string;
  email: string;
  status: "active" | "inactive";
};

type UsersTableProps = {
  rows: UserTableRow[];
  handleOpenEditModal: (id: number) => void;
  handleOpenDeleteModal: (id: number) => void;
  isLoading?: boolean;
};

function UsersTable({
  rows,
  handleOpenEditModal,
  handleOpenDeleteModal,
  isLoading = false,
}: UsersTableProps) {
  const columns = useUsersTable({ handleOpenEditModal, handleOpenDeleteModal });

  return (
    <Box
      sx={{
        width: "100%",
        height: 470,
        marginTop: "20px",
        paddingBottom: "20px",
      }}
    >
      <DataGrid
        rows={rows}
        columns={columns}
        disableRowSelectionOnClick
        disableColumnMenu
        pageSizeOptions={[5, 10, 25]}
        initialState={{
          pagination: {
            paginationModel: {
              page: 0,
              pageSize: 5,
            },
          },
        }}
        loading={isLoading}
        localeText={{
          paginationRowsPerPage: "Usuários por página:",
          noRowsLabel: "Nenhum dado encontrado",
        }}
        rowHeight={56}
        sx={{
          border: "1px solid var(--gray-250)",
          borderRadius: "12px",
          backgroundColor: "var(--white-500)",

          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: "var(--white-550)",
            borderBottom: "1px solid var(--gray-250)",
          },

          "& .MuiDataGrid-columnHeader": {
            padding: "0 12px",
            outline: "none !important",
          },

          "& .MuiDataGrid-columnHeader:hover": {
            backgroundColor: "var(--white-550)",
          },

          "& .MuiDataGrid-columnHeader:focus, & .MuiDataGrid-columnHeader:focus-within":
            {
              outline: "none",
            },

          "& .MuiDataGrid-columnHeaderTitle": {
            fontSize: 13,
            fontWeight: 600,
            color: "var(--dark-blue-300)",
          },

          "& .MuiDataGrid-sortIcon": {
            opacity: 1,
            color: "var(--dark-blue-200)",
            fontSize: 18,
          },

          "& .MuiDataGrid-menuIcon": {
            display: "none",
          },

          "& .MuiDataGrid-columnSeparator": {
            display: "none",
          },

          "& .MuiDataGrid-cell": {
            padding: "0 12px",
            borderBottom: "1px solid var(--white-600)",
            outline: "none !important",
            display: "flex",
            alignItems: "center",
            backgroundColor: "var(--white-500)",
          },

          "& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within": {
            outline: "none",
          },

          "& .MuiDataGrid-row:hover": {
            backgroundColor: "var(--white-500)",
          },

          "& .MuiDataGrid-footerContainer": {
            borderTop: "1px solid var(--gray-250)",
            backgroundColor: "var(--white-500)",
            minHeight: 52,
          },

          "& .MuiTablePagination-toolbar": {
            minHeight: 52,
            paddingLeft: 8,
            paddingRight: 8,
          },

          "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows":
            {
              margin: 0,
              fontSize: 12,
              color: "var(--dark-blue-300)",
            },

          "& .MuiTablePagination-actions button": {
            borderRadius: "8px",
          },

          "& .MuiDataGrid-selectedRowCount": {
            display: "none",
          },
        }}
      />
    </Box>
  );
}

export default UsersTable;
