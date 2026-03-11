import { screen } from "@testing-library/react";
import UsersTable from "../index";
import { renderWithProviders } from "../../../test/renderWithProviders";

describe("UsersTable", () => {
  it("deve renderizar a listagem de usuários", () => {
    const rows = [
      {
        id: 1,
        name: "João Silva",
        email: "joao@email.com",
        status: "active" as const,
      },
    ];

    renderWithProviders(
      <UsersTable
        rows={rows}
        handleOpenEditModal={jest.fn()}
        handleOpenDeleteModal={jest.fn()}
      />,
    );

    expect(screen.getByText("Nome")).toBeInTheDocument();
    expect(screen.getByText("E-mail")).toBeInTheDocument();
    expect(screen.getByText("Status")).toBeInTheDocument();

    expect(screen.getByText("João Silva")).toBeInTheDocument();
    expect(screen.getByText("joao@email.com")).toBeInTheDocument();
    expect(screen.getByText("Ativo")).toBeInTheDocument();
  });
});
