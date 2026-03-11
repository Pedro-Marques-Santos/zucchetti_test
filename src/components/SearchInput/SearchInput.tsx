import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import SearchIcon from "@mui/icons-material/Search";
import "./SearchInput.scss";
import { SearchInputProps } from "./SearchInput.model";

function SearchInput({
  placeholder,
  maxWidth = 240,
  fontSize = 13,
  iconSize = 16,
  value,
  onChange,
}: SearchInputProps) {
  return (
    <TextField
      size="small"
      placeholder={placeholder}
      className="app-search-input"
      style={{ width: "100%", maxWidth }}
      value={value}
      onChange={onChange}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon
                className="app-search-input__icon"
                style={{ fontSize: iconSize }}
              />
            </InputAdornment>
          ),
        },
      }}
      sx={{
        "& .MuiOutlinedInput-root": {
          fontSize: `${fontSize}px`,
          background: "var(--white-500)",
        },
      }}
    />
  );
}

export default SearchInput;
