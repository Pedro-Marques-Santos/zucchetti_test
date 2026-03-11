import { ReactNode } from "react";
import Button from "@mui/material/Button";

export interface AppButtonProps extends React.ComponentProps<typeof Button> {
  label: string;
  icon?: ReactNode;
  iconSize?: number;
  fontSize?: number;
}
