
export const erpDetailsKeys = {
    all: ["erp-details"] as const,
  
    admin: () => [...erpDetailsKeys.all, "admin"] as const,
  
    adminInstaller: () =>
      [...erpDetailsKeys.admin(), "installer"] as const,
  
    adminWebLink: () =>
      [...erpDetailsKeys.admin(), "web-link"] as const,
  
    public: () => [...erpDetailsKeys.all, "public"] as const,
  
    publicWebLink: () =>
      [...erpDetailsKeys.public(), "web-link"] as const,
  };
  