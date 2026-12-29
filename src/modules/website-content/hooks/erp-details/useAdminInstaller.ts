
import { useQuery } from "@tanstack/react-query";

import { getAdminInstaller } from "../../api/erp-details/erp-details.api";
import { erpDetailsKeys } from "../../api/erp-details/erp-details.keys";

export const useAdminInstaller = () => {
  return useQuery({
    queryKey: erpDetailsKeys.adminInstaller(),
    queryFn: getAdminInstaller,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
  });
};
