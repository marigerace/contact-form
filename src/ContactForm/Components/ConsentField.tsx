import { Checkbox, FormControlLabel, Typography } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import type { ContactFormValues } from "../schema";
import { ConsentBox } from "../styles";

type ConsentFieldProps = {
  label?: string;
};

export function ConsentField({
  label = "I consent to being contacted *",
}: ConsentFieldProps) {
  const {
    control,
    formState: { errors },
  } = useFormContext<ContactFormValues>();

  return (
    <ConsentBox>
      <Controller
        name="consent"
        control={control}
        render={({ field }) => (
          <FormControlLabel
            control={
              <Checkbox
                checked={field.value}
                onChange={(e) => field.onChange(e.target.checked)}
              />
            }
            label={label}
          />
        )}
      />

      {errors.consent && (
        <Typography
          variant="body2"
          color="error"
          sx={{ mt: 1 }}
          aria-live="polite"
        >
          {errors.consent.message}
        </Typography>
      )}
    </ConsentBox>
  );
}
