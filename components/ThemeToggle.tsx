
import { useCallback, useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { Button } from "./ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

        export default function ThemeToggle() {
  const [theme, setTheme] = useState<string>(() => {
  const saved = typeof window !== "undefined" ? window.localStorage.getItem("theme") : null;
  return saved || (typeof window !== "undefined" && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? "dark" : "light");
  });

  useEffect(() => {
  const root = document.documentElement;
  if (theme === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
  window.localStorage.setItem("theme", theme);
  }, [theme]);

  const toggle = useCallback(() => {
  setTheme((t) => (t === "dark" ? "light" : "dark"));
  }, []);
        return (
            <TooltipProvider>
    <Tooltip>
    <TooltipTrigger asChild>
    <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
    {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
    </TooltipTrigger>
    <TooltipContent>Toggle theme</TooltipContent>
    </Tooltip>
    </TooltipProvider>
        );
        }