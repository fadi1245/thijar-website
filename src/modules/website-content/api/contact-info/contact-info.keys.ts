export const contactInfoKeys = {
    all: ["website-content", "contact-info"] as const,
  
    lists: () => [...contactInfoKeys.all, "list"] as const,
  
    publicList: () => [...contactInfoKeys.lists(), "public"] as const,
  
    adminList: () => [...contactInfoKeys.lists(), "admin"] as const,
  };