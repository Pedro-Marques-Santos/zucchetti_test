import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CreateUserForm from "../CreateUserForm";
import { renderWithProviders } from "../../../test/renderWithProviders";

const mockNavigate = jest.fn();
const mockCreateUser = jest.fn();

jest.mock("react-router-dom", () => {
  const actual = jest.requireActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

jest.mock("../../../store/slices/users.slice", () => {
  const actual = jest.requireActual("../../../store/slices/users.slice");

  return {
    ...actual,
    useCreateUserMutation: () => [mockCreateUser, { isLoading: false }],
  };
});

describe("CreateUserForm integration", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    mockCreateUser.mockReturnValue({
      unwrap: jest.fn().mockResolvedValue({
        id: 101,
        name: "Maria",
        email: "maria@email.com",
        status: "active",
      }),
    });
  });

  it("deve criar um novo usuário ao preencher o formulário e clicar em criar usuário", async () => {
    const user = userEvent.setup();

    const { store } = renderWithProviders(<CreateUserForm />, {
      preloadedState: {
        users: {
          items: [],
          selectedUser: null,
          filterName: "",
        },
      },
    });

    const nameInput = screen.getByRole("textbox", { name: /nome/i });
    const emailInput = screen.getByRole("textbox", { name: /e-mail/i });
    const submitButton = screen.getByRole("button", {
      name: /criar usuário/i,
    });

    await user.type(nameInput, "Maria");
    await user.type(emailInput, "maria@email.com");
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockCreateUser).toHaveBeenCalledWith({
        name: "Maria",
        email: "maria@email.com",
        status: "active",
      });
    });

    await waitFor(() => {
      expect(store.getState().users.items).toEqual([
        {
          id: 1,
          name: "Maria",
          email: "maria@email.com",
          status: "active",
        },
      ]);
    });

    expect(mockNavigate).toHaveBeenCalledWith("/");
  });
});
