import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { FieldTagInput } from "./field-tag-input";
import { SubmitButton } from "./submit-button";

const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts();

const { useAppForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    FieldTagInput,
  },
  formComponents: {
    SubmitButton,
  },
});

export { useAppForm, useFieldContext, useFormContext };
