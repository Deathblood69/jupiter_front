import { ComponentType, Fragment, useState } from "react";
import { Grid } from "@mui/material";
import { ZodSchema } from "zod";

interface FieldProps<T> {
  id: keyof T;
  label: string;
  component: ComponentType<{
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: boolean;
    helperText?: string;
  }>;
}

interface GenericFilterProps<T> {
  value?: T;
  defaultValue: T;
  schema: ZodSchema<T>;
  fields: FieldProps<T>[];
}

export function GenericFilter<T extends Record<string, any>>({
  value,
  defaultValue,
  schema,
  fields,
}: GenericFilterProps<T>) {
  const [state, setState] = useState<T>({ ...defaultValue, ...value });

  const [errors, setErrors] = useState<Record<keyof T, string>>(
    Object.keys(defaultValue).reduce(
      (acc, key) => {
        acc[key as keyof T] = "";
        return acc;
      },
      {} as Record<keyof T, string>,
    ),
  );

  const handleChange = (key: keyof T, value: string) => {
    setState((prev) => ({ ...prev, [key]: value }));

    const newState = { ...state, [key]: value };
    const result = schema.safeParse(newState);

    if (result.success) {
      setErrors(
        Object.keys(defaultValue).reduce(
          (acc, key) => {
            acc[key as keyof T] = "";
            return acc;
          },
          {} as Record<keyof T, string>,
        ),
      );
    } else {
      const newErrors: Record<keyof T, string> = Object.keys(
        defaultValue,
      ).reduce(
        (acc, key) => {
          acc[key as keyof T] = "";
          return acc;
        },
        {} as Record<keyof T, string>,
      );

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof T;
        if (field in newErrors && !newErrors[field]) {
          newErrors[field] = issue.message;
        }
      });

      setErrors(newErrors);
    }
  };

  return (
    <Fragment>
      {fields.map((field) => (
        <Grid key={String(field.id)} size={6}>
          <field.component
            id={String(field.id)}
            label={field.label}
            value={state[field.id] || ""}
            onChange={(value: string) => handleChange(field.id, value)}
            error={!!errors[field.id]}
            helperText={errors[field.id]}
          />
        </Grid>
      ))}
    </Fragment>
  );
}
