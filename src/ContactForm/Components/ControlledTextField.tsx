// ControlledTextField.tsx
import { TextField, type TextFieldProps } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import type { ContactFormValues } from "../schema";

type ControlledTextFieldProps = {
  name: keyof Pick<
    ContactFormValues,
    "firstName" | "lastName" | "email" | "message"
  >;
  label: string;
} & TextFieldProps;

export function ControlledTextField({
  name,
  label,
  ...textFieldProps
}: ControlledTextFieldProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext<ContactFormValues>();

  const error = errors[name];

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <TextField
          {...field}
          label={label}
          error={!!error}
          helperText={error?.message}
          fullWidth
          {...textFieldProps}
        />
      )}
    />
  );
}
