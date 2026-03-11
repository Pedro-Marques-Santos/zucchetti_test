import { UserStatus } from "../../types/users.types";

export interface EditUserModel {
  name: string;
  email: string;
  status: UserStatus;
}
