
import { useQuery } from "@tanstack/react-query";

import { getAdminWebLink } from "../../api/erp-details/erp-details.api";
import { erpDetailsKeys } from "../../api/erp-details/erp-details.keys";

export const useAdminWebLink = () => {
  return useQuery({
    queryKey: erpDetailsKeys.adminWebLink(),
    queryFn: getAdminWebLink,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};
