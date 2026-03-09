import {
  useContext,
  createContext,
  useMemo,
  useState,
  type SetStateAction,
  type Dispatch,
} from "react";
import { createTheme } from "@mui/material/styles";
import type { Theme } from "@emotion/react";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";

type AppContextType = {
  theme: Theme;
  mode: "dark" | "light";
  setMode: Dispatch<SetStateAction<"dark" | "light">>;
  sideBarOpen: boolean;
  setSideBarOpen: Dispatch<SetStateAction<boolean>>;
};

type InitModeType = "dark" | "light" | null;
const AppContext = createContext<AppContextType | undefined>(undefined);

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context)
    throw new Error("useAppContext must be used within AppProvider");
  return context;
}

export default function AppProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const initMode = localStorage.getItem("mode") as InitModeType;
  const [mode, setMode] = useState<"dark" | "light">(initMode ?? "dark");
  const [sideBarOpen, setSideBarOpen] = useState(false);
  const queryClient = new QueryClient();
  const theme = useMemo(() => {
    return createTheme({
      palette: {
        mode,
      },
    });
  }, [mode]);
  return (
    <AppContext.Provider
      value={{ theme, mode, setMode, sideBarOpen, setSideBarOpen }}
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </AppContext.Provider>
  );
}
