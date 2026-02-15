"use client";

import useGetEntityById from "@/hooks/useGetEntityById";
import { ServiceDTO } from "@/dto/ServiceDTO";
import { EnterpriseDTO } from "@/dto/EnterpriseDTO";

interface Props {
  id: string;
}

export default function ServiceName({ id }: Props) {
  const { data: service } = useGetEntityById<ServiceDTO>("services", id);

  const { data: enterprise } = useGetEntityById<EnterpriseDTO>(
    "enterprises",
    service?.enterpriseId,
  );

  return `${enterprise?.name} / ${service?.name}`;
}
