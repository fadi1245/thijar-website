
import { useQuery } from "@tanstack/react-query";

import { getPublicWebLink } from "../../api/erp-details/erp-details.api";
import { erpDetailsKeys } from "../../api/erp-details/erp-details.keys";

export const usePublicWebLink = () => {
  return useQuery({
    queryKey: erpDetailsKeys.publicWebLink(),
    queryFn: getPublicWebLink,
    staleTime: 60 * 1000,
    refetchOnWindowFocus: true,
  });
};
