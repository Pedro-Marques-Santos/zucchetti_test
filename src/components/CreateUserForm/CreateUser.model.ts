import { UserStatus } from "../../types/users.types";

export interface CreateUserModel {
  name: string;
  email: string;
  status: UserStatus;
}
