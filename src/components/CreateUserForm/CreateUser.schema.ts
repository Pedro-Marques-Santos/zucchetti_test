import * as yup from "yup";

export const createUserSchema = yup.object().shape({
  name: yup.string().default("").required("Nome é obrigatório"),

  email: yup
    .string()
    .required("E-mail é obrigatório")
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Digite um e-mail válido"),

  status: yup.string().oneOf(["active", "inactive"]).required(),
});
