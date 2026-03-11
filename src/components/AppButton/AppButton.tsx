import { AppButtonProps } from "./AppButton.model";
import "./AppButton.scss";
import Button from "@mui/material/Button";

function AppButton({
  label,
  icon,
  iconSize = 16,
  fontSize = 13,
  className,
  ...props
}: AppButtonProps) {
  return (
    <Button
      {...props}
      className={`app-button ${className ?? ""}`}
      sx={{
        fontSize,
        backgroundColor:
          props.variant === "text" ? undefined : "var(--primary-color)",
        textTransform: "none",
        borderRadius: "var(--border-radius)",
      }}
    >
      <span className="app-button__icon" style={{ fontSize: iconSize }}>
        {icon}
      </span>

      {label}
    </Button>
  );
}

export default AppButton;
