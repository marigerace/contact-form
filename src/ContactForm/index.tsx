import { FormProvider, useForm } from "react-hook-form";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactFormSchema,
  type ContactFormValues,
  defaultValues,
} from "./schema";
import {
  FormContainer,
  FormPaper,
  ContactTitle,
  FormGrid,
  SubmitButton,
} from "./styles";
import { SuccessSnackbar } from "./Components/SuccessSnackbar";
import { ConsentField } from "./Components/ConsentField";
import { QueryTypeFormFields } from "./Components/QueryTypeFormFields";
import { ControlledTextField } from "./Components/ControlledTextField";

export default function ContactForm() {
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const methods = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues,
  });

  const { handleSubmit } = methods;

  const onSubmit = (data: ContactFormValues) => {
    console.log(data);
    setSnackbarOpen(true);
  };

  return (
    <FormProvider {...methods}>
      <FormContainer>
        <FormPaper elevation={0}>
          <ContactTitle variant="h4">Contact Us</ContactTitle>

          <FormGrid onSubmit={handleSubmit(onSubmit)}>
            <ControlledTextField name="firstName" label="First Name *" />

            <ControlledTextField name="lastName" label="Last Name *" />

            <ControlledTextField
              name="email"
              label="Email Address *"
              sx={{ gridColumn: { sm: "span 2" } }}
            />

            <QueryTypeFormFields />

            <ControlledTextField
              name="message"
              label="Message *"
              multiline
              minRows={5}
              sx={{ gridColumn: { sm: "span 2" } }}
            />

            <ConsentField />

            <SubmitButton type="submit" variant="contained" fullWidth>
              Submit
            </SubmitButton>
          </FormGrid>
        </FormPaper>

        <SuccessSnackbar
          open={snackbarOpen}
          onClose={() => setSnackbarOpen(false)}
        />
      </FormContainer>
    </FormProvider>
  );
}
