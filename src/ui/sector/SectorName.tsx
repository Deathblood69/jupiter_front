"use client";

import useGetEntityById from "@/hooks/useGetEntityById";
import { SectorDTO } from "@/dto/SectorDTO";
import { ServiceDTO } from "@/dto/ServiceDTO";
import { EnterpriseDTO } from "@/dto/EnterpriseDTO";

interface Props {
  id: string;
}

export default function SectorName({ id }: Props) {
  const { data: sector } = useGetEntityById<SectorDTO>("sectors", id);
  const { data: service } = useGetEntityById<ServiceDTO>(
    "services",
    sector?.serviceId,
  );

  const { data: enterprise } = useGetEntityById<EnterpriseDTO>(
    "enterprises",
    service?.enterpriseId,
  );

  return `${enterprise?.name} / ${service?.name} / ${sector?.name}`;
}
