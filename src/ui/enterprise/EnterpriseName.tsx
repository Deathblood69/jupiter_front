"use client";

import useGetEntityById from "@/hooks/useGetEntityById";
import { EnterpriseDTO } from "@/dto/EnterpriseDTO";

interface Props {
  id: string;
}

export default function EnterpriseName({ id }: Props) {
  const { data } = useGetEntityById<EnterpriseDTO>("enterprises", id);

  return data?.name;
}
