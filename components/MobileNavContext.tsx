"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

interface MobileNavContextValue {
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
}

const MobileNavContext = createContext<MobileNavContextValue>({
  isDrawerOpen: false,
  setIsDrawerOpen: () => {},
});

export function MobileNavProvider({ children }: { children: ReactNode }) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  return (
    <MobileNavContext.Provider value={{ isDrawerOpen, setIsDrawerOpen }}>
      {children}
    </MobileNavContext.Provider>
  );
}

export function useMobileNavState() {
  return useContext(MobileNavContext);
}
