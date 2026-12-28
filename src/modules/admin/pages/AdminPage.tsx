import { useSearchParams } from "react-router";

import { AdminShell } from "@/modules/admin/layouts/AdminShell";
import { useLogout } from "@/modules/auth/hooks/useLogout";
import { ADMIN_TABS, type AdminTab } from "@/modules/admin/types/admin.types";

export function AdminPage() {
  const [searchParams] = useSearchParams();
  const logout = useLogout();

  const requestedTab = searchParams.get("tab");

  const tab: AdminTab = ADMIN_TABS.includes(requestedTab as AdminTab)
    ? (requestedTab as AdminTab)
    : "content";

  return (
    <>
      <title>Admin | THIJAR</title>
      <meta name="robots" content="noindex, nofollow" />

      <AdminShell
        tab={tab}
        onLogout={() => logout.mutate()}
      />
    </>
  );
}