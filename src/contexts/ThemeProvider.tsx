import { useEffect, type PropsWithChildren } from "react";
import { useCommerceStore } from "../store/commerceStore";

export function ThemeProvider({ children }: PropsWithChildren) {
  const theme = useCommerceStore((state) => state.theme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  return children;
}
