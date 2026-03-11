import { ChangeEvent } from "react";

export type SearchInputProps = {
  placeholder?: string;
  maxWidth?: number;
  fontSize?: number;
  iconSize?: number;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};
