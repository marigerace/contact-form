// QueryTypeField.tsx
import { FormControlLabel, FormHelperText, Radio } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import type { ContactFormValues } from "../schema";
import {
  QueryTypeFormControl,
  QueryTypeFormLabel,
  QueryTypeRadioGroup,
  RadioOptionPaper,
} from "../styles";

export function QueryTypeFormFields() {
  const {
    control,
    formState: { errors },
  } = useFormContext<ContactFormValues>();

  return (
    <QueryTypeFormControl error={!!errors.queryType}>
      <QueryTypeFormLabel>Query Type *</QueryTypeFormLabel>

      <Controller
        name="queryType"
        control={control}
        render={({ field }) => (
          <QueryTypeRadioGroup
            row
            value={field.value ?? ""}
            onChange={field.onChange}
            name={field.name}
            ref={field.ref}
          >
            <RadioOptionPaper variant="outlined">
              <FormControlLabel
                value="general"
                control={<Radio />}
                label="General Enquiry"
                sx={{ m: 0, width: "100%" }}
              />
            </RadioOptionPaper>

            <RadioOptionPaper variant="outlined">
              <FormControlLabel
                value="support"
                control={<Radio />}
                label="Support Request"
                sx={{ m: 0, width: "100%" }}
              />
            </RadioOptionPaper>
          </QueryTypeRadioGroup>
        )}
      />

      {errors.queryType && (
        <FormHelperText id="query-type-error">
          {errors.queryType.message}
        </FormHelperText>
      )}
    </QueryTypeFormControl>
  );
}
