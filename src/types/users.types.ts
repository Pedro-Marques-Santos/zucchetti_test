export type UserStatus = "active" | "inactive";

export interface User {
  id: number;
  name: string;
  email: string;
  status: UserStatus;
}

export interface ApiUser {
  id: number;
  name: string;
  email: string;
}

export interface ApiUserResponse {
  id: number;
  name: string;
  email: string;
}
