import { Fragment, useState } from "react";
import { Grid } from "@mui/material";
import { defaultUserDTOFilter, UserDTOFilter, UserDTOFilterSchema } from "@/dto/UserDTOFilter";
import AppPhoneField from "@/components/Fields/AppPhoneField";
import AppEmailField from "@/components/Fields/AppEmailField";
import AppNameField from "@/components/Fields/AppNameField";

interface Props {
  value?: UserDTOFilter;
}

export default function UserFilter({ value }: Props) {
  const [state, setState] = useState<UserDTOFilter>({
    ...defaultUserDTOFilter,
    ...value,
  });

  const [errors, setErrors] = useState<Record<keyof UserDTOFilter, string>>({
    name: "",
    email: "",
    phone: "",
    officeId: "",
  });

  function handleChange(key: keyof UserDTOFilter, value: string) {
    // Mettre à jour l'état immédiatement pour que le champ reste éditable
    setState((prev) => ({ ...prev, [key]: value }));

    // Validation Zod
    const newState = { ...state, [key]: value };
    const result = UserDTOFilterSchema.safeParse(newState);

    if (result.success) {
      // Réinitialiser toutes les erreurs
      setErrors({
        name: "",
        email: "",
        phone: "",
        officeId: "",
      });
    } else {
      // Construire l'objet errors pour tous les champs
      const newErrors: Record<keyof UserDTOFilter, string> = {
        name: "",
        email: "",
        phone: "",
        officeId: "",
      };

      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof UserDTOFilter;
        if (field in newErrors && !newErrors[field]) {
          newErrors[field] = issue.message;
        }
      });

      setErrors(newErrors);
    }
  }

  return (
    <Fragment>
      <Grid size={6}>
        <AppNameField
          id="name"
          label="Name"
          value={state.name}
          onChange={(value) => handleChange("name", value)}
          error={!!errors.name}
          helperText={errors.name}
        />
      </Grid>
      <Grid size={6}>
        <AppEmailField
          id="email"
          label="Email"
          value={state.email}
          onChange={(value) => handleChange("email", value)}
          error={!!errors.email}
          helperText={errors.email}
        />
      </Grid>
      <Grid size={6}>
        <AppPhoneField
          id="phone"
          label="Phone"
          value={state.phone}
          onChange={(value) => handleChange("phone", value)}
          error={!!errors.phone}
          helperText={errors.phone}
        />
      </Grid>
    </Fragment>
  );
}
