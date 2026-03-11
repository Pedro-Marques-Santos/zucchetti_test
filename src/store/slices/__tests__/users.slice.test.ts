import {
  addUser,
  setFilterName,
  setUsers,
  updateUserLocal,
  usersReducer,
} from "../users.slice";

describe("usersSlice", () => {
  const initialState = {
    items: [],
    selectedUser: null,
    filterName: "",
  };

  it("deve adicionar um novo usuário no estado global", () => {
    const newUser = {
      id: 1,
      name: "Maria",
      email: "maria@email.com",
      status: "active" as const,
    };

    const nextState = usersReducer(initialState, addUser(newUser));

    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0]).toEqual(newUser);
  });

  it("deve atualizar o filtro por nome", () => {
    const nextState = usersReducer(initialState, setFilterName("joão"));

    expect(nextState.filterName).toBe("joão");
  });

  it("deve atualizar um usuário já existente no estado global", () => {
    const stateWithUsers = {
      items: [
        {
          id: 1,
          name: "Maria",
          email: "maria@email.com",
          status: "active" as const,
        },
      ],
      selectedUser: null,
      filterName: "",
    };

    const updatedUser = {
      id: 1,
      name: "Maria Souza",
      email: "maria.souza@email.com",
      status: "inactive" as const,
    };

    const nextState = usersReducer(
      stateWithUsers,
      updateUserLocal(updatedUser),
    );

    expect(nextState.items).toHaveLength(1);
    expect(nextState.items[0]).toEqual(updatedUser);
  });

  it("deve preencher a lista com setUsers", () => {
    const users = [
      {
        id: 1,
        name: "Ana",
        email: "ana@email.com",
        status: "active" as const,
      },
      {
        id: 2,
        name: "Carlos",
        email: "carlos@email.com",
        status: "inactive" as const,
      },
    ];

    const nextState = usersReducer(initialState, setUsers(users));

    expect(nextState.items).toHaveLength(2);
    expect(nextState.items).toEqual(users);
  });
});
