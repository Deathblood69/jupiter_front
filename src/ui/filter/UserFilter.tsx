import { defaultUserDTOFilter, UserDTOFilter, UserDTOFilterSchema } from "@/dto/UserDTOFilter";
import AppPhoneField from "@/components/Fields/AppPhoneField";
import AppEmailField from "@/components/Fields/AppEmailField";
import AppNameField from "@/components/Fields/AppNameField";
import { GenericFilter } from "@/components/Filter/GenericFilter";

export default function UserFilter({ value }: { value?: UserDTOFilter }) {
  return (
    <GenericFilter<UserDTOFilter>
      value={value}
      defaultValue={defaultUserDTOFilter}
      schema={UserDTOFilterSchema}
      fields={[
        { id: "name", label: "Name", component: AppNameField },
        { id: "email", label: "Email", component: AppEmailField },
        { id: "phone", label: "Phone", component: AppPhoneField },
      ]}
    />
  );
}
